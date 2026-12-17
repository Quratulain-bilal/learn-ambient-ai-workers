# Step 06 notes

Triggers, once per event: schedules and events into one queue intake,
deduplicated before any model call.

## Decisions

| Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- |
| Schedule or event for each duty, and what counts as the same event (design call) | (a) one fixed identity rule per source (mail = Message-ID, bank = row ID, calendar/documents = their own ID); (b) one unified ID rule for everything; (c) duty-wise triggers (which duties run on schedule, which on events, which on both) with per-source identity | Me | (a) and (c) together. **Event identity and task attachment are separate.** Dedupe key = tenant + duty + source event ID: mail Message-ID, bank row ID, calendar and documents their own IDs. Two bank rows with the same amount, payee and day stay **different** events (row IDs differ); merging content-based could hide a real payment. The 08:01 duplicate has the same Message-ID, so the key matches and nothing happens. Crescent Sweets' identical-looking email is a different tenant, so a different key. If an ID is missing (mail or bank), fail closed: no task and no notification from that row, recorded as an "unverifiable row" and reported to Nadia the same day - never guess identity from content, and silence must not read as "all fine". **Task attachment:** one invoice arriving in two emails is two events but one task; the second email matches supplier + invoice number and becomes a new revision of the same task, not a new task (one task, two notifications, as at 08:30). If the invoice number can't be extracted, no merge: flag as a possible duplicate. **Duty-wise triggers:** morning brief = schedule with event ID tenant + duty + local date (one brief per working day, including after an outage catch-up); watch bills = events only; chase missing = schedule (a missing thing has no event to trigger on); keep close moving = both - schedule for the deadline, events for changes. A unified ID-only rule (b) fails the invoice case (every email a new task, or everything merged); per-source only (a) cannot trigger the brief or chase missing | If a forwarded email with a new Message-ID or a bank feed re-sync that re-issues a row under a new ID is seen in real use doing harm, or if owners need per-person delegation or a time-bound grant (v1 unsupported, goes to the note) |

## Results

| Check | Result |
| --- | --- |
| Baseline after copying step 05 | typecheck pass; 878 tests pass, 3 skipped; GATE PASSED; arch PASS |
| Neon branch | `ambient-step-06` = `br-quiet-cell-bew8ido8`, child of `ambient-step-05` (`br-hidden-mouse-be7p7vh5`): 29 tables inherited, endpoint `ep-noisy-truth-bepq4mxm` (pooled), connection in `.dev.vars` |
