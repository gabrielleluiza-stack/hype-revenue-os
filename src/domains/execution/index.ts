import "server-only";

import type { AuthzContext } from "@/core/authorization";
import { run } from "@/core/commands";

import { activateCycle, closeCycle } from "./commands/cycles";
import { addMilestone, closePriority, createPriority, reopenPriority, toggleMilestone, updatePriorityStatus } from "./commands/priorities";
import { getExecutionStore } from "./infra";
import { cycleOverview, planningOverview, priorityDetail, priorityFormOptions } from "./queries/priorities";
import type { ExecutionTables } from "./types";

export * from "./types";
export { EXECUTION_EVENTS } from "./events";

/** Leituras da Execução (E2). */
export const executionQueries = {
  cycleOverview: (ctx: AuthzContext, opts?: Parameters<typeof cycleOverview>[2]) => cycleOverview(getExecutionStore().read(), ctx, opts),
  priority: (ctx: AuthzContext, id: string) => priorityDetail(getExecutionStore().read(), ctx, id),
  priorityFormOptions: (ctx: AuthzContext) => priorityFormOptions(getExecutionStore().read(), ctx),
  planning: (ctx: AuthzContext) => planningOverview(getExecutionStore().read(), ctx),
};

const bind =
  <R extends object>(command: (tx: ExecutionTables, ctx: AuthzContext, input: unknown) => R) =>
  (ctx: AuthzContext, input: unknown) =>
    run(() => getExecutionStore().transaction((tx) => command(tx, ctx, input)));

/** Comandos da Execução: validam, autorizam, aplicam a máquina de estados e gravam com auditoria e evento. */
export const executionCommands = {
  createPriority: bind(createPriority),
  updatePriorityStatus: bind(updatePriorityStatus),
  closePriority: bind(closePriority),
  reopenPriority: bind(reopenPriority),
  addMilestone: bind(addMilestone),
  toggleMilestone: bind(toggleMilestone),
  activateCycle: bind(activateCycle),
  closeCycle: bind(closeCycle),
};
