import "server-only";

import type { AuthzContext } from "@/core/authorization";
import { run } from "@/core/commands";

import { activateCycle, closeCycle } from "./commands/cycles";
import { addMilestone, closePriority, createPriority, reopenPriority, toggleMilestone, updatePriorityStatus } from "./commands/priorities";
import { createIssue, dropIssue, moveIssue, reopenIssue, resolveIssue, setIssueRank } from "./commands/issues";
import { addAnnouncement, cancelMeeting, carryOverIssue, convertAnnouncement, endMeeting, rateMeeting, saveSeries, setAttendance, setMeetingBlock, startMeeting } from "./commands/meetings";
import { addDependency, cancelTask, changeTaskStatus, createTask, removeDependency, reopenTask } from "./commands/tasks";
import { activateGoal, closeGoal, linkPriority, reopenGoal, saveGoal } from "./commands/goals";
import { publishPlan, savePlanDraft } from "./commands/plan";
import { getExecutionStore } from "./infra";
import { issueDetail, issueFormOptions, issuesBoard, myTasks, oldWeeklyIssues, taskDetail, taskFormOptions } from "./queries/work";
import { meetingDetail, meetingsHome, seriesForm } from "./queries/meetings";
import { commandCenter } from "./queries/command-center";
import { goalDetail, goalFormOptions, goalsTree } from "./queries/goals";
import { planCompare, planEditor, planView } from "./queries/plan";
import { cycleOverview, planningOverview, priorityDetail, priorityFormOptions } from "./queries/priorities";
import type { ExecutionTables } from "./types";

export * from "./types";
export { EXECUTION_EVENTS } from "./events";
export type { GoalNode } from "./queries/goals";

/** Leituras da Execução (E2). */
export const executionQueries = {
  cycleOverview: (ctx: AuthzContext, opts?: Parameters<typeof cycleOverview>[2]) => cycleOverview(getExecutionStore(ctx).read(), ctx, opts),
  priority: (ctx: AuthzContext, id: string) => priorityDetail(getExecutionStore(ctx).read(), ctx, id),
  priorityFormOptions: (ctx: AuthzContext) => priorityFormOptions(getExecutionStore(ctx).read(), ctx),
  planning: (ctx: AuthzContext) => planningOverview(getExecutionStore(ctx).read(), ctx),
  issuesBoard: (ctx: AuthzContext, opts?: { teamId?: string }) => issuesBoard(getExecutionStore(ctx).read(), ctx, opts),
  issue: (ctx: AuthzContext, id: string) => issueDetail(getExecutionStore(ctx).read(), ctx, id),
  issueFormOptions: (ctx: AuthzContext, opts?: { teamId?: string; priorityId?: string }) => issueFormOptions(getExecutionStore(ctx).read(), ctx, opts),
  oldWeeklyIssues: (ctx: AuthzContext) => oldWeeklyIssues(getExecutionStore(ctx).read(), ctx),
  myTasks: (ctx: AuthzContext, opts?: Parameters<typeof myTasks>[2]) => myTasks(getExecutionStore(ctx).read(), ctx, opts),
  task: (ctx: AuthzContext, id: string) => taskDetail(getExecutionStore(ctx).read(), ctx, id),
  taskFormOptions: (ctx: AuthzContext, opts?: { issueId?: string; priorityId?: string }) => taskFormOptions(getExecutionStore(ctx).read(), ctx, opts),
  meetingsHome: (ctx: AuthzContext, opts?: { teamId?: string }) => meetingsHome(getExecutionStore(ctx).read(), ctx, opts),
  seriesForm: (ctx: AuthzContext, opts?: { seriesId?: string; teamId?: string }) => seriesForm(getExecutionStore(ctx).read(), ctx, opts),
  meeting: (ctx: AuthzContext, id: string) => meetingDetail(getExecutionStore(ctx).read(), ctx, id),
  goalsTree: (ctx: AuthzContext) => goalsTree(getExecutionStore(ctx).read(), ctx),
  goal: (ctx: AuthzContext, id: string) => goalDetail(getExecutionStore(ctx).read(), ctx, id),
  goalFormOptions: (ctx: AuthzContext, opts?: { goalId?: string; parentId?: string }) => goalFormOptions(getExecutionStore(ctx).read(), ctx, opts),
  plan: (ctx: AuthzContext, opts?: { version?: number }) => planView(getExecutionStore(ctx).read(), ctx, opts),
  planEditor: (ctx: AuthzContext) => planEditor(getExecutionStore(ctx).read(), ctx),
  planCompare: (ctx: AuthzContext, from: number, to: number | "draft") => planCompare(getExecutionStore(ctx).read(), ctx, from, to),
  commandCenter: (ctx: AuthzContext) => commandCenter(getExecutionStore(ctx).read(), ctx),
};

const bind =
  <R extends object>(command: (tx: ExecutionTables, ctx: AuthzContext, input: unknown) => R) =>
  (ctx: AuthzContext, input: unknown) =>
    run(() => getExecutionStore(ctx).transaction((tx) => command(tx, ctx, input)));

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
  createIssue: bind(createIssue),
  setIssueRank: bind(setIssueRank),
  resolveIssue: bind(resolveIssue),
  dropIssue: bind(dropIssue),
  reopenIssue: bind(reopenIssue),
  moveIssue: bind(moveIssue),
  createTask: bind(createTask),
  changeTaskStatus: bind(changeTaskStatus),
  cancelTask: bind(cancelTask),
  reopenTask: bind(reopenTask),
  addDependency: bind(addDependency),
  removeDependency: bind(removeDependency),
  saveSeries: bind(saveSeries),
  startMeeting: bind(startMeeting),
  setMeetingBlock: bind(setMeetingBlock),
  setAttendance: bind(setAttendance),
  addAnnouncement: bind(addAnnouncement),
  convertAnnouncement: bind(convertAnnouncement),
  carryOverIssue: bind(carryOverIssue),
  rateMeeting: bind(rateMeeting),
  endMeeting: bind(endMeeting),
  cancelMeeting: bind(cancelMeeting),
  saveGoal: bind(saveGoal),
  activateGoal: bind(activateGoal),
  closeGoal: bind(closeGoal),
  reopenGoal: bind(reopenGoal),
  linkPriority: bind(linkPriority),
  savePlanDraft: bind(savePlanDraft),
  publishPlan: bind(publishPlan),
};
