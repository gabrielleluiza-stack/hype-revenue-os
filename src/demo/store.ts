import "server-only";

import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { config } from "@/core/config/env";

import type { DemoDatabase } from "./schema";
import { SEED_VERSION, buildSeed } from "./seed";

/**
 * Armazenamento do modo demonstração (D-12): um arquivo JSON em .demo-data/, fora do Git.
 * Na demonstração hospedada (DEMO_STORAGE=memory, D-19), nada vai para o disco: cada visitante
 * tem uma cópia própria na memória do servidor, que some ao reiniciar ou depois de 2 horas parada.
 * NÃO é banco de dados: sem concorrência entre processos, sem RLS, sem backup.
 * Serve para a demonstração local lembrar o que foi alterado. `npm run demo:reset` volta ao início.
 *
 * Uma escrita é síncrona do começo ao fim (ler, aplicar, gravar), então dentro de um processo Node
 * ela se comporta como uma transação: mudança, auditoria e evento entram juntos ou nada entra.
 */
type SavedFile = { seedVersion: number; savedAt: string; db: DemoDatabase };

function dataDir(): string {
  // turbopackIgnore: o caminho é de dados locais, não de código; evita rastrear o projeto inteiro no build.
  return resolve(/* turbopackIgnore: true */ process.env.DEMO_DATA_DIR ?? join(/* turbopackIgnore: true */ process.cwd(), ".demo-data"));
}
function dataFile(): string {
  return join(dataDir(), "db.json");
}

let cache: { mtimeMs: number | null; db: DemoDatabase } | null = null;

function load(): DemoDatabase {
  const file = dataFile();
  const mtimeMs = existsSync(file) ? statSync(file).mtimeMs : null;
  if (cache && cache.mtimeMs === mtimeMs) return cache.db;

  let db: DemoDatabase | null = null;
  if (mtimeMs !== null) {
    try {
      const saved = JSON.parse(readFileSync(file, "utf8")) as SavedFile;
      if (saved.seedVersion === SEED_VERSION) db = saved.db;
    } catch {
      db = null; // arquivo corrompido: volta aos dados iniciais
    }
  }
  cache = { mtimeMs, db: db ?? buildSeed() };
  return cache.db;
}

/* ---------- Demonstração hospedada (D-19): uma cópia dos dados por visitante, na memória ---------- */

/** Cópia de dados de um visitante. null: ninguém entrou ainda (só leitura dos dados iniciais). */
export type Sandbox = string | null;

type Slot = { db: DemoDatabase; savedAt: string | null; touched: number };

/** Limites da memória: cópias demais ou paradas há muito tempo são descartadas (voltam aos dados iniciais). */
export const MEMORY_LIMITS = { maxSandboxes: 40, idleMs: 2 * 60 * 60 * 1000 };

export function createMemoryStore(limits = MEMORY_LIMITS, seed: () => DemoDatabase = () => buildSeed()) {
  const slots = new Map<string, Slot>();
  let pristine: DemoDatabase | null = null;
  const initial = () => (pristine ??= seed());

  const prune = (now: number) => {
    for (const [id, slot] of slots) if (now - slot.touched > limits.idleMs) slots.delete(id);
    while (slots.size > limits.maxSandboxes) {
      const oldest = [...slots.entries()].sort((a, b) => a[1].touched - b[1].touched)[0];
      slots.delete(oldest[0]);
    }
  };

  return {
    read(sandbox: Sandbox): Readonly<DemoDatabase> {
      const slot = sandbox ? slots.get(sandbox) : undefined;
      if (slot) slot.touched = Date.now();
      return slot?.db ?? initial();
    },
    write<T>(sandbox: Sandbox, apply: (db: DemoDatabase) => T): T {
      if (!sandbox) throw new Error("Entre na demonstração para alterar os dados.");
      const now = Date.now();
      const draft = structuredClone(slots.get(sandbox)?.db ?? initial());
      const result = apply(draft);
      slots.delete(sandbox); // reinsere no fim: a ordem do Map vira a ordem de uso
      slots.set(sandbox, { db: draft, savedAt: new Date(now).toISOString(), touched: now });
      prune(now);
      return result;
    },
    reset(sandbox: Sandbox) {
      if (sandbox) slots.delete(sandbox);
    },
    info(sandbox: Sandbox) {
      return { savedAt: (sandbox && slots.get(sandbox)?.savedAt) || null };
    },
    size: () => slots.size,
  };
}

let memory: ReturnType<typeof createMemoryStore> | null = null;
const hosted = () => (config.demoStorage === "memory" ? (memory ??= createMemoryStore()) : null);

/* ---------- Vínculo entre o contexto de autorização de uma requisição e a cópia do visitante ---------- */

const sandboxByContext = new WeakMap<object, string>();

/** Liga o contexto da requisição (AuthzContext) à cópia de dados do visitante. */
export function bindSandbox(ctx: object, sandbox: Sandbox) {
  if (sandbox) sandboxByContext.set(ctx, sandbox);
}

export function sandboxOf(ctx: object): Sandbox {
  return sandboxByContext.get(ctx) ?? null;
}

/* ---------- API usada pelos adaptadores ---------- */

/** Leitura. O objeto devolvido é compartilhado: não altere, use writeDemoDb. No modo arquivo, `sandbox` é ignorado. */
export function readDemoDb(sandbox: Sandbox = null): Readonly<DemoDatabase> {
  const mem = hosted();
  return mem ? mem.read(sandbox) : load();
}

/** Escrita atômica: aplica a função numa cópia e só grava se ela terminar sem erro. */
export function writeDemoDb<T>(apply: (db: DemoDatabase) => T, sandbox: Sandbox = null): T {
  const mem = hosted();
  if (mem) return mem.write(sandbox, apply);
  const draft = structuredClone(load());
  const result = apply(draft);
  const dir = dataDir();
  mkdirSync(dir, { recursive: true });
  const saved: SavedFile = { seedVersion: SEED_VERSION, savedAt: new Date().toISOString(), db: draft };
  const tmp = join(dir, `db.${process.pid}.tmp`);
  writeFileSync(tmp, JSON.stringify(saved));
  renameSync(tmp, dataFile());
  cache = { mtimeMs: statSync(dataFile()).mtimeMs, db: draft };
  return result;
}

/** Volta aos dados fictícios iniciais, como `npm run demo:reset`. Na demonstração hospedada, só a cópia do visitante. */
export function resetDemoDb(sandbox: Sandbox = null): void {
  const mem = hosted();
  if (mem) return mem.reset(sandbox);
  rmSync(dataDir(), { recursive: true, force: true });
  cache = null;
}

/** Informação para a tela "Dados de demonstração". `path` é null na demonstração hospedada. */
export function demoStoreInfo(sandbox: Sandbox = null): { path: string | null; savedAt: string | null } {
  const mem = hosted();
  if (mem) return { path: null, ...mem.info(sandbox) };
  const file = dataFile();
  if (!existsSync(file)) return { path: file, savedAt: null };
  try {
    return { path: file, savedAt: (JSON.parse(readFileSync(file, "utf8")) as SavedFile).savedAt };
  } catch {
    return { path: file, savedAt: null };
  }
}
