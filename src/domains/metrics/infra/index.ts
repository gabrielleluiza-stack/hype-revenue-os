import "server-only";

import { config } from "@/core/config/env";
import type { AuthzContext } from "@/core/authorization";
import { readDemoDb, sandboxOf, writeDemoDb } from "@/demo/store";

import type { MetricsTables } from "../types";

/** Porta de dados do motor de métricas. Etapa 6: adaptador Supabase (ADR-003). */
export type MetricsStore = {
  read(): Readonly<MetricsTables>;
  transaction<T>(fn: (tx: MetricsTables) => T): T;
};

/** No modo demonstração, a cópia de dados é a do visitante ligado ao contexto (D-19). */
const demoStore = (ctx: AuthzContext): MetricsStore => ({
  read: () => readDemoDb(sandboxOf(ctx)),
  transaction: (fn) => writeDemoDb(fn, sandboxOf(ctx)),
});

export function getMetricsStore(ctx: AuthzContext): MetricsStore {
  if (config.dataSource === "demo") return demoStore(ctx);
  throw new Error(
    "DATA_SOURCE=supabase ainda não tem adaptador: ele chega na Etapa 6.",
  );
}
