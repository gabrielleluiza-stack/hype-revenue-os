import { mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const dir = mkdtempSync(join(tmpdir(), "hype-demo-"));

describe("armazenamento de demonstração", () => {
  beforeAll(() => {
    process.env.DEMO_DATA_DIR = dir;
  });
  afterAll(() => {
    delete process.env.DEMO_DATA_DIR;
    rmSync(dir, { recursive: true, force: true });
  });

  it("começa nos dados iniciais, grava em arquivo e reinicia", async () => {
    const { readDemoDb, writeDemoDb, resetDemoDb, demoStoreInfo } = await import("@/demo/store");
    const initial = readDemoDb().org_people.length;
    expect(demoStoreInfo().savedAt).toBeNull();

    writeDemoDb((db) => db.org_people.pop());
    expect(readDemoDb().org_people).toHaveLength(initial - 1);
    expect(existsSync(join(dir, "db.json"))).toBe(true);

    resetDemoDb();
    expect(readDemoDb().org_people).toHaveLength(initial);
  });

  it("uma escrita que falha não grava nada", async () => {
    const { readDemoDb, writeDemoDb } = await import("@/demo/store");
    const before = readDemoDb().org_people.length;
    expect(() =>
      writeDemoDb((db) => {
        db.org_people.length = 0;
        throw new Error("falhou no meio");
      }),
    ).toThrow("falhou no meio");
    expect(readDemoDb().org_people).toHaveLength(before);
  });
});

describe("demonstração hospedada (D-19)", () => {
  const tinySeed = () => ({ org_people: [{ id: "p1" }, { id: "p2" }] }) as never;

  it("D-19: cada visitante tem a própria cópia; o que um muda o outro não vê", async () => {
    const { createMemoryStore } = await import("@/demo/store");
    const mem = createMemoryStore({ maxSandboxes: 10, idleMs: 60_000 }, tinySeed);
    mem.write("a", (db) => db.org_people.pop());
    expect(mem.read("a").org_people).toHaveLength(1);
    expect(mem.read("b").org_people).toHaveLength(2);
    expect(mem.read(null).org_people).toHaveLength(2);
    expect(mem.info("a").savedAt).not.toBeNull();
    expect(mem.info("b").savedAt).toBeNull();
    mem.reset("a");
    expect(mem.read("a").org_people).toHaveLength(2);
  });

  it("D-19: sem cópia de visitante não se grava nada, e uma escrita que falha não muda a cópia", async () => {
    const { createMemoryStore } = await import("@/demo/store");
    const mem = createMemoryStore({ maxSandboxes: 10, idleMs: 60_000 }, tinySeed);
    expect(() => mem.write(null, (db) => db.org_people.pop())).toThrow(/Entre na demonstração/);
    expect(() =>
      mem.write("a", (db) => {
        db.org_people.pop();
        throw new Error("falhou");
      }),
    ).toThrow("falhou");
    expect(mem.read("a").org_people).toHaveLength(2);
  });

  it("D-19: a memória tem limite: as cópias mais antigas são descartadas", async () => {
    const { createMemoryStore } = await import("@/demo/store");
    const mem = createMemoryStore({ maxSandboxes: 2, idleMs: 60_000 }, tinySeed);
    for (const id of ["a", "b", "c"]) mem.write(id, (db) => db.org_people.pop());
    expect(mem.size()).toBe(2);
    expect(mem.read("a").org_people).toHaveLength(2);
    expect(mem.read("c").org_people).toHaveLength(1);
  });
});
