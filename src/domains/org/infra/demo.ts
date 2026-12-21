import "server-only";

import type { AuthzContext } from "@/core/authorization";
import { readDemoDb, sandboxOf, writeDemoDb } from "@/demo/store";

import type { OrgTables } from "../types";

/** Adaptador do modo demonstração: arquivo local em .demo-data/ (D-12). Sem segurança de produção. */
export const demoOrgStore = (ctx: AuthzContext) => ({
  read: (): Readonly<OrgTables> => readDemoDb(sandboxOf(ctx)),
  transaction: <T>(fn: (tx: OrgTables) => T): T => writeDemoDb(fn, sandboxOf(ctx)),
});
