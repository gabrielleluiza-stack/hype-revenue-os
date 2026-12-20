/** Eventos da E2 (spec, seção 6). Formato dominio.entidade.verbo_passado. */
export const EXECUTION_EVENTS = {
  cycleActivated: "execution.cycle.activated",
  cycleClosed: "execution.cycle.closed",
  priorityCreated: "execution.priority.created",
  priorityStatusChanged: "execution.priority.status_changed",
  priorityClosed: "execution.priority.closed",
} as const;
