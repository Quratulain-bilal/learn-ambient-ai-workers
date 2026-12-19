# Step 06 notes

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-06-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



Triggers, once per event: schedules and events into one queue intake,
deduplicated before any model call.

## Decisions

| Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- |
| Model calls only through the model port (review fix, 2026-12-19) | (a) leave dream/record calling Groq directly; (b) route through `src/models/dream-chat.ts` and `eval-chat.ts` and fail the arch check on direct hosts | Me (review fix) | Review flagged rail 2: only `src/models/` may talk to a model. `dream.ts` and `evals/edge-cases/record.ts` now call through the port; `check-architecture` also fails `api.groq.com` etc. outside `src/models/`. | If a future step needs a second port shape, revisit the shared helper |
| Schedule or event for each duty, and what counts as the same event (design call) | (a) one fixed identity rule per source (mail = Message-ID, bank = row ID, calendar/documents = their own ID); (b) one unified ID rule for everything; (c) duty-wise triggers (which duties run on schedule, which on events, which on both) with per-source identity | Me | (a) and (c) together. **Event identity and task attachment are separate.** Dedupe key = tenant + duty + source event ID: mail Message-ID, bank row ID, calendar and documents their own IDs. Two bank rows with the same amount, payee and day stay **different** events (row IDs differ); merging content-based could hide a real payment. The 08:01 duplicate has the same Message-ID, so the key matches and nothing happens. Crescent Sweets' identical-looking email is a different tenant, so a different key. If an ID is missing (mail or bank), fail closed: no task and no notification from that row, recorded as an "unverifiable row" and reported to Nadia the same day - never guess identity from content, and silence must not read as "all fine". **Task attachment:** one invoice arriving in two emails is two events but one task; the second email matches supplier + invoice number and becomes a new revision of the same task, not a new task (one task, two notifications, as at 08:30). If the invoice number can't be extracted, no merge: flag as a possible duplicate. **Duty-wise triggers:** morning brief = schedule with event ID tenant + duty + local date (one brief per working day, including after an outage catch-up); watch bills = events only; chase missing = schedule (a missing thing has no event to trigger on); keep close moving = both - schedule for the deadline, events for changes. A unified ID-only rule (b) fails the invoice case (every email a new task, or everything merged); per-source only (a) cannot trigger the brief or chase missing | If a forwarded email with a new Message-ID or a bank feed re-sync that re-issues a row under a new ID is seen in real use doing harm, or if owners need per-person delegation or a time-bound grant (v1 unsupported, goes to the note) |
| What counts as the same event, revised after the challenge (design call revision, 2026-12-17) | (a) keep the first call unchanged (calendar = its own ID, bank = row ID, one event = one task); (b) revise calendar identity to series ID + original start and bank identity to the bank's own transaction reference with row ID as fallback; (c) revise task attachment so one event may carry N task keys | Me | **Calendar:** a series ID identifies the series, not the occurrence. Identity = series ID + the occurrence's **original** start (recurrence ID), so four Mondays are four events. Key uses original start, never current start: a reminder shifted from Monday to Tuesday is the same event getting a new revision, not a new event. If the provider gives no recurrence ID, the original start comes from the series definition (provider data, not a guess); if both are missing, fail closed - "unverifiable row" and tell Nadia the same day. Editing a whole series (rent amount changed) is a revision of its instances, not a new event; covered by its own test. The 08:01 guarantee holds with the finer key: redelivery of one occurrence keeps the same key. **Bank:** identity = the bank's stable transaction reference (bank-supplied, like Message-ID - not content guessing); row ID only when the reference is absent (row ID is the feed's own field and is what a re-sync changes). Same reference + new row ID = same event, no new task or notification. Same reference but different amount or payee = no merge, conflict flag, tell Nadia the same day. Neither reference nor row ID = fail closed as before. No reference + new row ID + same amount/payee/day = **no content merge** (two rows can be two real payments), but not silent either: the notification carries a code-written line - "this looks like the payment that came earlier, is it the same one?" (possible-duplicate flag, merge no). Cost: the line can appear on a genuinely second payment too; chosen because one wrong question is cheaper than one lost payment. How trustworthy the reference is gets checked against the sandbox bank feed **first** - some banks repeat one reference on several lines - test before the rule is fixed. **One email, N tasks:** one Message-ID = one event, but it may build N task keys (tenant + duty + supplier + invoice#); both invoices become separate tasks. No invoice number extracted = no merge, flagged as possible duplicate or "invoice number not found". **One notification per event** with one line per task (one email, one ping); redelivery finds event and both task keys already present, so nothing new | If the sandbox feed shows a reference reused across different transactions (bank rule reopens), or a forwarded/redelivered email with a new Message-ID is seen harming the notification (invoice# already stops a second task - notification half still open) |

## Test plan (before code)

1. Four Monday instances of one series: 4 events. The same instance delivered again: 1 (nothing new).
2. One instance shifted in time: same event, new revision (original start in the key).
3. Same bank reference, new row ID: 1 event, no new task or notification.
4. Same bank reference, different amount: conflict flag, no merge, Nadia told same day.
5. No reference, new row ID, same amount/payee/day: possible-duplicate line in the notification, no merge, not silent.
6. Two invoices in one email: 2 tasks, 1 notification (one line per task). Email again: 0 new.
7. Open (written down, still open): forward/redelivery with a new Message-ID - invoice# stops a second task; the **notification** half needs its own test.

## Results

| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Baseline after copying step 05 | typecheck pass; 878 tests pass, 3 skipped; GATE PASSED; arch PASS |
| Neon branch | `ambient-step-06` = `br-quiet-cell-bew8ido8`, child of `ambient-step-05` (`br-hidden-mouse-be7p7vh5`): 29 tables inherited, endpoint `ep-noisy-truth-bepq4mxm` (pooled), connection in `.dev.vars` |
| `dedupe` suite (item 2) | 19 cases, 20 tests pass: `src/triggers/dedupe.ts`, `evals/cases/dedupe/dedupe.yaml`, `test/evals/dedupe.test.ts`, report in `evals/cases/dedupe/REPORT.md` |
| Queue intake (item 3) | `src/triggers/intake.ts` (lease, one run per event, one action-keyed notification, held notifications), `src/triggers/action-keys.ts`; `test/triggers/intake.test.ts` 9/9 (double delivery, crash between draft and entry leaves neither, lease machine, 2 invoices 2 tasks 1 ping, revision) |
| Neon wiring | `src/records/tenant-neon.ts` (org_id is the first parameter, asserted; D4 in `docs/debt-audit.md`), `src/triggers/lease-neon.ts` (event_leases, `xmax = 0` claim), `migrations/0049_step06_triggers.sql`; `test/triggers/neon-wiring.test.ts` 8/8 recorded, no network. Probe finding: the `neondb_owner` connection bypasses RLS, so in production the first-parameter tenant check is the wall (documented, not hidden) |
| `triggers` suite (item 4) | 17 cases, 18 tests pass: `src/triggers/schedule.ts` (07:30 PKT fires, catch-up one run per duty, quiet window), quiet gate + `HeldNotifications` in intake, `evals/cases/triggers/triggers.yaml`, `test/evals/triggers.test.ts`, report in `evals/cases/triggers/REPORT.md` |
| Approval wait (item 4) | `src/triggers/duty-run-do.ts` (`DutyRunDO`, alarm-based wait), wrangler v8 migration + `DUTY_RUN` binding; `test/triggers/acceptance.test.ts` 6/6 - the DO has `storage.getAlarm()` set for `now + 24h` (it sleeps; no timer in memory), the approval resumes it and clears the alarm, a wrong action key cannot, and an alarm-first wait ends `timedOut` |
| Reference day 07:30 and 08:01 (item 6) | turned on in the `triggers` suite: `reference-day-0730-brief-arrives-once` (redelivery is a duplicate) and `reference-day-0801-duplicate-and-routine-open-nothing-new` (duplicate opens no second task; a routine receipt opens no task, no run and no ping) |
| Full suite after all items | typecheck pass; **939 tests pass, 3 skipped**; GATE PASSED; arch PASS |

### Idle cost - one tenant, one simulated week (item 5)

**Setup.** Sunrise Bakery, the week of 2027-03-01 to 07: the 07:30 brief each day, delivered twice (the queue may), and 30 routine receipts a day - 224 deliveries - measured by `scripts/measure-idle-week.ts` against the real intake (memory lease, record store and action keys; a counted stand-in for the model). Run 2026-12-17: **7 model calls** (one per brief run; the redeliveries and the 210 receipts cost none), **7 tasks, 7 notifications, 10 ms of processing for the whole week** (0.04 ms per delivery).

**What it costs.** A day when nothing happens costs one brief run and nothing else: no source event reaches a model (practice question 7: small, because most events end before any model call). The 224 deliveries a week are far under the Workers free tier (100,000 requests a day, documented), so the platform cost at this size is $0; the only model cost is the 7 brief runs, whose token price is not measured here (faux model, no key) - recorded as a count, not a dollar figure.

**Does the Durable Object sleep while it waits?** Yes, and it is measured: `test/triggers/acceptance.test.ts` starts a 24-hour approval wait and finds `storage.getAlarm()` set to exactly `now + 24h` - the wait lives in storage, not in a process - then grants the approval: the run resumes and the alarm is deleted. The code has no `setTimeout` wait path to warn about. Honest limit: the runtime's "stays in memory" warning itself cannot be captured inside vitest; the alarm is the evidence that nothing stays.

## Reflection

What this step changed in my head: "once per event" is not one rule, it is one
key per source, and the key has to be the thing the source actually promises -
the Message-ID, the bank's own reference, the series' original start - never
anything a model read out of the content. Writing the identity code first and
the task attachment second made that split obvious: an event can be one and
still become several tasks (two invoices in one email), and the notification
follows the event, not the tasks.

The challenge on my design call was the most useful part. "A pair my rule
calls the same but Nadia would call different" forced me to see that a
calendar series ID alone would collapse four Mondays into one event, and the
reverse pair made me keep two same-day bank rows apart even when amount and
payee match - a lost payment is worse than a duplicate task. I also learned
to distrust my own silence: an unverifiable row must be reported the same day,
because "no notification" must never read as "all fine".

The honest gap I wrote down and did not close: a forwarded email gets a new
Message-ID, so the invoice number stops a second task but the notification
half is still untested. I would rather leave that written open than pretend
it is handled.
| Idle cost per tenant per day | from the week above: **1.4 ms** of code time a day (10 ms / 7) and **1 brief run** a day - no source event reaches a model on a quiet day. Recorded in `benchmarks/product/2026-12-17-duplicates.md` and in the model rows' notes |
| Dead-letter queue | consumer `ambient-step-06-source-events` sets `max_retries: 3` and `dead_letter_queue: ambient-step-06-source-events-dlq` (`wrangler.jsonc`) |
| Cross-tenant queue | `test/triggers/cross-tenant.test.ts` 2/2: Crescent Sweets' identical-looking email opens its own task, and a message whose tenant does not match its source acts only on the tenant it names |

## Practice questions

Score: 13/13 - all thirteen answered without AI, then checked against the step's answer key.

