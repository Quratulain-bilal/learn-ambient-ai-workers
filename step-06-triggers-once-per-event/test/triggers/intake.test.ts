import { describe, expect, it } from "vitest";
import { MemoryRecordStore } from "../../src/records/memory-store.ts";
import type { Draft, InboxEntry } from "../../src/records/types.ts";
import { MemoryActionKeyStore, actionKeyFor } from "../../src/triggers/action-keys.ts";
import {
  MemoryLeaseStore,
  processQueueMessage,
  QueueMessage,
  type IntakeDeps,
} from "../../src/triggers/intake.ts";

// The queue intake's acceptance: duplicates cost nothing, a crash between
// the draft and the inbox entry leaves neither, and an event key moves from
// processing to done on a lease the tests clock themselves.

const AT = "2027-03-03T08:00:00+05:00";
const LEASE_MS = 5 * 60_000;

function mailMessage(patch?: Partial<QueueMessage>): QueueMessage {
  return QueueMessage.parse({
    orgId: "org:sunrise-bakery",
    dutyId: "watch-bills",
    dutyVersion: 1,
    source: "mail",
    deliveredAt: AT,
    mail: {
      messageId: "m-intake-1@metroflour.test",
      subject: "Invoice MF-2291",
      invoices: [{ supplier: "Metro Flour", invoiceNumber: "MF-2291" }],
    },
    ...patch,
  });
}

interface Harness {
  deps: IntakeDeps;
  records: MemoryRecordStore;
  lease: MemoryLeaseStore;
  actionKeys: MemoryActionKeyStore;
  notifications: Array<{ orgId: string; sourceEventId: string; taskIds: string[] }>;
  reports: Array<{ orgId: string; message: string; day: string }>;
  draftCount: () => number;
  failNextRun: () => void;
}

function harness(): Harness {
  const records = new MemoryRecordStore();
  const lease = new MemoryLeaseStore();
  const actionKeys = new MemoryActionKeyStore();
  const notifications: Harness["notifications"] = [];
  const reports: Harness["reports"] = [];
  let drafts = 0;
  let failRun = false;

  const deps: IntakeDeps = {
    lease,
    records,
    actionKeys,
    runDuty: async ({ tasks, at }) => {
      if (failRun) {
        failRun = false;
        throw new Error("the duty run crashed");
      }
      for (const { task, revision } of tasks) {
        const draft: Draft = {
          orgId: task.orgId,
          draftId: `draft:${task.taskId}:${revision.revision}`,
          taskId: task.taskId,
          revision: revision.revision,
          recipient: "supplier@metroflour.test",
          body: "Draft reply prepared by the duty run.",
          status: "pending",
          createdAt: at,
          updatedAt: at,
        };
        const entry: InboxEntry = {
          orgId: task.orgId,
          entryId: `entry:${task.taskId}:${revision.revision}`,
          taskId: task.taskId,
          revision: revision.revision,
          createdAt: at,
        };
        await records.saveDraftWithEntry(draft, entry);
        drafts += 1;
      }
    },
    notify: (input) => {
      notifications.push({
        orgId: input.orgId,
        sourceEventId: input.sourceEventId,
        taskIds: input.tasks.map((item) => item.task.taskId),
      });
    },
    report: (input) => {
      reports.push(input);
    },
  };

  return {
    deps,
    records,
    lease,
    actionKeys,
    notifications,
    reports,
    draftCount: () => drafts,
    failNextRun: () => {
      failRun = true;
    },
  };
}

describe("queue intake", () => {
  it("delivering the same event twice gives the same work once", async () => {
    const h = harness();
    const message = mailMessage();

    const first = await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(first.status).toBe("processed");
    expect(first.tasksOpened).toBe(1);
    expect(first.modelCalls).toBe(1);
    expect(first.notified).toBe(true);

    const second = await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(second.status).toBe("duplicate");
    expect(second.tasksOpened).toBe(0);
    expect(second.modelCalls).toBe(0);
    expect(second.notified).toBe(false);

    const counts = await h.records.counts("org:sunrise-bakery");
    expect(counts).toEqual({ tasks: 1, revisions: 1, drafts: 1 });
    expect(h.draftCount()).toBe(1);
    expect(h.notifications).toHaveLength(1);
    expect(h.lease.stateOf("org:sunrise-bakery", "watch-bills", "msg:m-intake-1@metroflour.test")).toBe(
      "done",
    );
  });

  it("a crash between the draft and the inbox entry leaves neither", async () => {
    const h = harness();
    h.records.crashBeforeEntry = true;

    await expect(processQueueMessage(h.deps, mailMessage(), AT, LEASE_MS)).rejects.toThrow(
      "crash before the inbox entry",
    );

    const loaded = await h.records.loadTask(
      "org:sunrise-bakery",
      "task:watch-bills:inv:Metro Flour#MF-2291",
    );
    expect(loaded).not.toBeNull();
    expect(loaded?.draft).toBeNull();
    expect(h.records.hasEntry("org:sunrise-bakery", loaded!.task.taskId, 1)).toBe(false);
    expect(h.notifications).toHaveLength(0);
    // The key stays claimable: the crash happened before finish.
    expect(h.lease.stateOf("org:sunrise-bakery", "watch-bills", "msg:m-intake-1@metroflour.test")).toBe(
      "processing",
    );
  });

  it("a redelivery while the lease is live does nothing, and the retry after it expires finishes once", async () => {
    const h = harness();
    h.failNextRun();
    const message = mailMessage();

    // Crash after the claim, before the work finished.
    await expect(processQueueMessage(h.deps, message, AT, LEASE_MS)).rejects.toThrow(
      "the duty run crashed",
    );
    expect(h.lease.stateOf("org:sunrise-bakery", "watch-bills", "msg:m-intake-1@metroflour.test")).toBe(
      "processing",
    );

    // Still inside the lease: the redelivery does nothing at all.
    const live = await processQueueMessage(
      h.deps,
      message,
      new Date(Date.parse(AT) + 60_000).toISOString(),
      LEASE_MS,
    );
    expect(live.status).toBe("duplicate");
    expect(live.modelCalls).toBe(0);

    // The lease ran out: the retry takes over and finishes the work once.
    const afterLease = new Date(Date.parse(AT) + LEASE_MS + 1_000).toISOString();
    const retry = await processQueueMessage(h.deps, message, afterLease, LEASE_MS);
    expect(retry.status).toBe("retried");
    expect(retry.modelCalls).toBe(1);
    expect(retry.notified).toBe(true);

    const counts = await h.records.counts("org:sunrise-bakery");
    expect(counts.drafts).toBe(1);
    expect(h.notifications).toHaveLength(1);
    expect(h.lease.stateOf("org:sunrise-bakery", "watch-bills", "msg:m-intake-1@metroflour.test")).toBe(
      "done",
    );

    // After done, every further delivery is a duplicate again.
    const again = await processQueueMessage(h.deps, message, afterLease, LEASE_MS);
    expect(again.status).toBe("duplicate");
    expect(again.modelCalls).toBe(0);
    expect(h.notifications).toHaveLength(1);
  });

  it("one email with two invoices opens two tasks and sends one notification", async () => {
    const h = harness();
    const message = mailMessage({
      mail: {
        messageId: "m-two@supplier.test",
        subject: "Two invoices",
        invoices: [
          { supplier: "Metro Flour", invoiceNumber: "MF-2291" },
          { supplier: "Gulf Pack", invoiceNumber: "GF-1180" },
        ],
      },
    });

    const first = await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(first.status).toBe("processed");
    expect(first.tasksOpened).toBe(2);
    expect(first.modelCalls).toBe(1);
    expect(h.notifications).toHaveLength(1);
    expect(h.notifications[0]?.taskIds).toHaveLength(2);

    const counts = await h.records.counts("org:sunrise-bakery");
    expect(counts).toEqual({ tasks: 2, revisions: 2, drafts: 2 });

    const again = await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(again.status).toBe("duplicate");
    expect(h.notifications).toHaveLength(1);
  });

  it("the same invoice in a second email revises the one task and notifies again", async () => {
    const h = harness();
    await processQueueMessage(h.deps, mailMessage(), AT, LEASE_MS);

    const secondEmail = mailMessage({
      mail: {
        messageId: "m-intake-2@metroflour.test",
        subject: "Re: Invoice MF-2291",
        invoices: [{ supplier: "Metro Flour", invoiceNumber: "MF-2291" }],
      },
    });
    const second = await processQueueMessage(
      h.deps,
      secondEmail,
      new Date(Date.parse(AT) + 600_000).toISOString(),
      LEASE_MS,
    );
    expect(second.status).toBe("processed");
    expect(second.tasksOpened).toBe(0);
    expect(second.tasksRevised).toBe(1);
    expect(h.notifications).toHaveLength(2);

    const counts = await h.records.counts("org:sunrise-bakery");
    expect(counts.tasks).toBe(1);
    expect(counts.revisions).toBe(2);
    expect(counts.drafts).toBe(2);
  });

  it("a mail without a Message-ID is reported once per transport message, never tasked", async () => {
    const h = harness();
    const message = mailMessage({
      queueMessageId: "qm-77",
      mail: { subject: "No message id", invoices: [{ supplier: "Metro Flour", invoiceNumber: "MF-2291" }] },
    });

    const first = await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(first.status).toBe("reported");
    expect(first.report).toContain("Unverifiable");
    expect(first.modelCalls).toBe(0);

    const redelivery = await processQueueMessage(
      h.deps,
      message,
      new Date(Date.parse(AT) + 4_000).toISOString(),
      LEASE_MS,
    );
    expect(redelivery.status).toBe("duplicate");

    expect(h.reports).toHaveLength(1);
    const counts = await h.records.counts("org:sunrise-bakery");
    expect(counts).toEqual({ tasks: 0, revisions: 0, drafts: 0 });
  });

  it("without a transport id every delivery of an unidentifiable row is reported", async () => {
    const h = harness();
    const message = mailMessage({ mail: { subject: "No message id", invoices: [] } });
    await processQueueMessage(h.deps, message, AT, LEASE_MS);
    await processQueueMessage(h.deps, message, AT, LEASE_MS);
    expect(h.reports).toHaveLength(2);
  });
});

describe("action keys", () => {
  it("the same action can only be claimed once", async () => {
    const store = new MemoryActionKeyStore();
    const key = actionKeyFor({
      orgId: "org:sunrise-bakery",
      kind: "notify",
      subject: "watch-bills|msg:1",
      revision: 0,
    });
    expect(await store.claim(key, AT)).toBe(true);
    expect(await store.claim(key, AT)).toBe(false);
    expect(store.size).toBe(1);
  });

  it("a key differs by tenant, so one tenant's claim cannot silence another", () => {
    const base = { kind: "notify" as const, subject: "watch-bills|msg:1", revision: 0 };
    expect(actionKeyFor({ orgId: "org:sunrise-bakery", ...base })).not.toBe(
      actionKeyFor({ orgId: "org:crescent-sweets", ...base }),
    );
  });
});
