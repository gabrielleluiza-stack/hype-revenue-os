import "server-only";

import { config } from "@/core/config/env";
import type { AuthzContext } from "@/core/authorization";
import { readDemoDb, sandboxOf, writeDemoDb } from "@/demo/store";

import type { ExecutionTables } from "../types";

/** Porta de dados da execução. Etapa 6: adaptador Supabase (ADR-003). */
export type ExecutionStore = {
  read(): Readonly<ExecutionTables>;
  transaction<T>(fn: (tx: ExecutionTables) => T): T;
};

/** No modo demonstração, a cópia de dados é a do visitante ligado ao contexto (D-19). */
const demoStore = (ctx: AuthzContext): ExecutionStore => ({
  read: () => readDemoDb(sandboxOf(ctx)),
  transaction: (fn) => writeDemoDb(fn, sandboxOf(ctx)),
});

export function getExecutionStore(ctx: AuthzContext): ExecutionStore {
  if (config.dataSource === "demo") return demoStore(ctx);
  throw new Error("DATA_SOURCE=supabase ainda não tem adaptador: ele chega na Etapa 6.");
}
