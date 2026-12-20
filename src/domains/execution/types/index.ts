import type { DemoDatabase, PriorityLevel, PriorityStatus } from "@/demo/schema";

export type { CommandResult } from "@/core/commands";
export type { CycleStatus, PriorityLevel, PriorityStatus } from "@/demo/schema";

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
