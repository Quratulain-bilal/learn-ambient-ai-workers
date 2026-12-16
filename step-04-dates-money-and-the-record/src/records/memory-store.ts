import {
  assertOrg,
  type AmbientTask,
  type Draft,
  type Duty,
  type EventKey,
  type LoadedTask,
  type OpenTaskInput,
  type OpenTaskResult,
  type RecordStore,
  type TaskRevision,
} from "./types.ts";

/**
 * The record in memory, for tests and local. Every key starts with the org,
 * so one tenant's ID can never find another tenant's row - the same wall the
 * Neon tables get from org_id and row-level security.
 */
export class MemoryRecordStore implements RecordStore {
  private readonly duties = new Map<string, Duty>();
  private readonly events = new Map<string, EventKey>();
  private readonly tasks = new Map<string, AmbientTask>();
  private readonly revisions = new Map<string, TaskRevision>();
  private readonly drafts = new Map<string, Draft>();

  private key(orgId: string, id: string): string {
    return `${orgId}\u0000${id}`;
  }

  async saveDuty(duty: Duty): Promise<Duty> {
    assertOrg(duty.orgId);
    this.duties.set(this.key(duty.orgId, `${duty.dutyId}@${duty.version}`), structuredClone(duty));
    return structuredClone(duty);
  }

  async listDuties(orgId: string): Promise<Duty[]> {
    assertOrg(orgId);
    return [...this.duties.values()]
      .filter((duty) => duty.orgId === orgId)
      .map((duty) => structuredClone(duty));
  }

  private latest(orgId: string, taskId: string): TaskRevision | null {
    let found: TaskRevision | null = null;
    for (const revision of this.revisions.values()) {
      if (revision.orgId !== orgId || revision.taskId !== taskId) continue;
      if (!found || revision.revision > found.revision) found = revision;
    }
    return found ? structuredClone(found) : null;
  }

  private draftFor(orgId: string, taskId: string, revision: number): Draft | null {
    for (const draft of this.drafts.values()) {
      if (draft.orgId === orgId && draft.taskId === taskId && draft.revision === revision) {
        return structuredClone(draft);
      }
    }
    return null;
  }

  async openTaskFromEvent(input: OpenTaskInput): Promise<OpenTaskResult> {
    assertOrg(input.orgId);
    const eventKey = `${input.dutyId}|${input.sourceEventId}`;
    const existing = this.events.get(this.key(input.orgId, eventKey));
    if (existing) {
      const task = this.tasks.get(this.key(input.orgId, existing.taskId));
      const revision = this.latest(input.orgId, existing.taskId);
      if (!task || !revision) throw new Error("the event key points at a missing task");
      return { created: false, task: structuredClone(task), revision };
    }
    const task: AmbientTask = {
      orgId: input.orgId,
      taskId: input.taskId,
      dutyId: input.dutyId,
      dutyVersion: input.dutyVersion,
      eventKey,
      status: "awaiting_decision",
      summary: input.summary,
      openedAt: input.at,
      updatedAt: input.at,
      restarts: 0,
    };
    const revision: TaskRevision = {
      orgId: input.orgId,
      taskId: input.taskId,
      revision: 1,
      options: input.options,
      rejected: input.rejected,
      reason: input.reason,
      createdAt: input.at,
    };
    this.events.set(this.key(input.orgId, eventKey), {
      orgId: input.orgId,
      dutyId: input.dutyId,
      sourceEventId: input.sourceEventId,
      taskId: input.taskId,
      claimedAt: input.at,
    });
    this.tasks.set(this.key(input.orgId, input.taskId), task);
    this.revisions.set(this.key(input.orgId, `${input.taskId}|1`), revision);
    return {
      created: true,
      task: structuredClone(task),
      revision: structuredClone(revision),
    };
  }

  async appendRevision(input: {
    orgId: string;
    taskId: string;
    options: readonly TaskRevision["options"][number][];
    rejected: TaskRevision["rejected"];
    reason: string;
    draftId?: string;
    at: string;
  }): Promise<TaskRevision> {
    assertOrg(input.orgId);
    const task = this.tasks.get(this.key(input.orgId, input.taskId));
    if (!task) throw new Error("no task with that ID for this tenant");
    const latest = this.latest(input.orgId, input.taskId);
    const revision: TaskRevision = {
      orgId: input.orgId,
      taskId: input.taskId,
      revision: (latest?.revision ?? 0) + 1,
      options: input.options,
      rejected: input.rejected,
      ...(input.draftId ? { draftId: input.draftId } : {}),
      reason: input.reason,
      createdAt: input.at,
    };
    this.revisions.set(this.key(input.orgId, `${input.taskId}|${revision.revision}`), revision);
    this.tasks.set(this.key(input.orgId, input.taskId), {
      ...task,
      status: "awaiting_decision",
      updatedAt: input.at,
    });
    return structuredClone(revision);
  }

  async saveDraft(draft: Draft): Promise<Draft> {
    assertOrg(draft.orgId);
    if (!this.tasks.has(this.key(draft.orgId, draft.taskId))) {
      throw new Error("no task with that ID for this tenant");
    }
    const prior = this.draftFor(draft.orgId, draft.taskId, draft.revision);
    if (prior) return prior;
    this.drafts.set(this.key(draft.orgId, draft.draftId), structuredClone(draft));
    return structuredClone(draft);
  }

  async markRevisionNotified(input: {
    orgId: string;
    taskId: string;
    revision: number;
    at: string;
  }): Promise<void> {
    assertOrg(input.orgId);
    const key = this.key(input.orgId, `${input.taskId}|${input.revision}`);
    const revision = this.revisions.get(key);
    if (!revision || revision.notifiedAt) return;
    this.revisions.set(key, { ...revision, notifiedAt: input.at });
  }

  async markTaskRestarted(input: { orgId: string; taskId: string; at: string }): Promise<void> {
    assertOrg(input.orgId);
    const key = this.key(input.orgId, input.taskId);
    const task = this.tasks.get(key);
    if (!task) return;
    this.tasks.set(key, { ...task, restarts: task.restarts + 1, updatedAt: input.at });
  }

  async markTaskStale(input: {
    orgId: string;
    taskId: string;
    at: string;
  }): Promise<{ staleRevisions: number; voidedDrafts: number }> {
    assertOrg(input.orgId);
    let staleRevisions = 0;
    for (const [key, revision] of this.revisions) {
      if (revision.orgId !== input.orgId || revision.taskId !== input.taskId) continue;
      if (revision.staleAt) continue;
      this.revisions.set(key, { ...revision, staleAt: input.at });
      staleRevisions += 1;
    }
    let voidedDrafts = 0;
    for (const [key, draft] of this.drafts) {
      if (draft.orgId !== input.orgId || draft.taskId !== input.taskId) continue;
      if (draft.status !== "pending" && draft.status !== "approved") continue;
      this.drafts.set(key, { ...draft, status: "discarded", updatedAt: input.at });
      voidedDrafts += 1;
    }
    return { staleRevisions, voidedDrafts };
  }

  async loadTask(orgId: string, taskId: string): Promise<LoadedTask | null> {
    assertOrg(orgId);
    const task = this.tasks.get(this.key(orgId, taskId));
    if (!task) return null;
    const revision = this.latest(orgId, taskId);
    const draft = revision ? this.draftFor(orgId, taskId, revision.revision) : null;
    return { task: structuredClone(task), revision, draft };
  }

  async listTasks(orgId: string): Promise<AmbientTask[]> {
    assertOrg(orgId);
    return [...this.tasks.values()]
      .filter((task) => task.orgId === orgId)
      .sort((a, b) => a.openedAt.localeCompare(b.openedAt))
      .map((task) => structuredClone(task));
  }

  async counts(orgId: string): Promise<{ tasks: number; revisions: number; drafts: number }> {
    assertOrg(orgId);
    const ofOrg = <T extends { orgId: string }>(rows: Iterable<T>): number =>
      [...rows].filter((row) => row.orgId === orgId).length;
    return {
      tasks: ofOrg(this.tasks.values()),
      revisions: ofOrg(this.revisions.values()),
      drafts: ofOrg(this.drafts.values()),
    };
  }
}
