import type { DemoDatabase, IssueHorizon, IssueStatus, PriorityLevel, PriorityStatus, TaskOrigin, TaskPriority, TaskStatus } from "@/demo/schema";

export type { CommandResult } from "@/core/commands";
export type { CycleStatus, IssueHorizon, IssueStatus, PriorityLevel, PriorityStatus, TaskOrigin, TaskPriority, TaskStatus } from "@/demo/schema";

/** Tabelas que o domínio de execução lê e escreve (dicionário E2 e as da Fundação que ele consulta). */
export type ExecutionTables = Pick<
  DemoDatabase,
  | "organizations"
  | "profiles"
  | "organization_members"
  | "departments"
  | "teams"
  | "org_people"
  | "team_memberships"
  | "org_periods"
  | "execution_cycles"
  | "priorities"
  | "priority_milestones"
  | "priority_updates"
  | "issues"
  | "tasks"
  | "task_dependencies"
  | "notifications"
  | "audit_log"
  | "outbox_events"
>;

export const PRIORITY_STATUS_LABEL: Record<PriorityStatus, string> = {
  on_track: "No rumo",
  off_track: "Fora do rumo",
  done: "Concluída",
  not_done: "Não concluída",
  canceled: "Cancelada",
};

export const PRIORITY_LEVEL_LABEL: Record<PriorityLevel, string> = {
  company: "Empresa",
  department: "Departamento",
  team: "Equipe",
  individual: "Individual",
};

export const OPEN_PRIORITY: readonly PriorityStatus[] = ["on_track", "off_track"];
export const CLOSED_PRIORITY: readonly PriorityStatus[] = ["done", "not_done", "canceled"];

/** RN-EXE-022: dias sem atualização a partir dos quais a prioridade fica destacada. */
export const STALE_AFTER_DAYS = 8;
/** RN-EXE-021: limite de foco padrão (configurável em organizations.settings). */
export const DEFAULT_FOCUS_LIMIT = 7;

export type CycleView = {
  id: string;
  name: string;
  startsOn: string;
  endsOn: string;
  status: "planned" | "active" | "closed";
};

export type PriorityListItem = {
  id: string;
  title: string;
  level: PriorityLevel;
  status: PriorityStatus;
  ownerUserId: string;
  ownerName: string;
  unitName: string | null;
  teamId: string | null;
  departmentId: string | null;
  dueOn: string;
  daysSinceUpdate: number | null;
  stale: boolean;
  milestones: { done: number; total: number };
  copiedFromId: string | null;
};

export type PriorityDetail = PriorityListItem & {
  description: string | null;
  successCriteria: string;
  closeNote: string | null;
  closedAt: string | null;
  cycle: CycleView;
  milestoneList: { id: string; title: string; dueOn: string; done: boolean }[];
  updates: { id: string; authorName: string; status: PriorityStatus; note: string | null; createdAt: string }[];
  can: { update: boolean; close: boolean; reopen: boolean };
};

export const ISSUE_STATUS_LABEL: Record<IssueStatus, string> = { open: "Aberta", resolved: "Resolvida", dropped: "Descartada" };
export const ISSUE_HORIZON_LABEL: Record<IssueHorizon, string> = { weekly: "Semanal", quarterly: "Trimestral" };
/** RN-EXE-031: posições do top 3 por equipe. */
export const ISSUE_RANKS = [1, 2, 3] as const;
/** RN-EXE-033: dias a partir dos quais uma issue semanal aberta é sinalizada no planejamento. */
export const OLD_ISSUE_DAYS = 30;

export const TASK_STATUS_LABEL: Record<TaskStatus, string> = {
  open: "Aberta",
  in_progress: "Em andamento",
  blocked: "Bloqueada",
  done: "Concluída",
  canceled: "Cancelada",
};
export const TASK_PRIORITY_LABEL: Record<TaskPriority, string> = { low: "Baixa", normal: "Normal", high: "Alta", urgent: "Urgente" };
export const TASK_ORIGIN_LABEL: Record<TaskOrigin, string> = {
  manual: "Avulsa",
  meeting: "Reunião",
  priority: "Prioridade",
  issue: "Issue",
  development_plan: "Plano de desenvolvimento",
  crm: "CRM",
  automation: "Automação",
  agent: "Agente de IA",
};
export const OPEN_TASK: readonly TaskStatus[] = ["open", "in_progress", "blocked"];
/** Máquina de estados da tarefa (spec E2, seção 5), sem `done` e `canceled`, que têm regras próprias. */
export const TASK_MOVES: Record<TaskStatus, TaskStatus[]> = {
  open: ["in_progress", "blocked", "done"],
  in_progress: ["open", "blocked", "done"],
  blocked: ["open", "in_progress"],
  done: [],
  canceled: [],
};
/** Até quantas tarefas a resolução de uma issue cria de uma vez (tela 6). */
export const RESOLUTION_TASK_SLOTS = 3;
