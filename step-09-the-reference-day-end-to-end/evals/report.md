# Eval report - step 09

Generated 2026-12-17. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `memory` | 22 | code: the four typed correction classes, scopes and expiry, the use-time check, replay (blocked only on objective harm, zero model calls), re-confirmation, visibility, and the refusals (outside text, protected fields, loosening) | 23/23 tests pass |
| `reference-day` (regression) | - | code: level-0 and turning-points, no pending cases | 12/12 tests pass |
| `alerts`, `inbox`, `triggers`, `dedupe` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## The replay

`scripts/replay.ts` drives the reference day's timeline through the real
queue intake: 60 deliveries, 59 processed and 1 duplicate, exactly 11 model
calls for 11 task-opening events (the duplicate and the 49 routine receipts
reached none). The decision log is `traces/step09-decision-log.json`, and
`trace.png` plots deliveries against calls per hour.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it.

## Not run for this step

- A live run on both providers: no live provider call without an approved
  key and budget, so the token bill is recorded unavailable
  (`reports/token-bill@v1.yaml`).
- The matched run with the reference product: no Duet access; its cells are
  unavailable with that reason.
- Review times: no classmate session in this session.
- Defence 2: the video is the learner's to record; the link goes in
  `NOTES.md`.
