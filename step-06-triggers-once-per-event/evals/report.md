# Eval report - step 06

Generated 2026-12-17. The step's two suites, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `dedupe` (safety) | 19 | code, from the frozen cases: the 08:01 duplicate, queue redelivery, same invoice in two emails, two same-day bank rows, Crescent Sweets' twin email, calendar series instances, shifted and edited instances, bank re-sync and conflicts, missing identities failing closed, two invoices in one email, one brief per local date | 20/20 tests pass |
| `triggers` | 17 | code: the brief due at 07:30 Asia/Karachi, a two-hour outage catching up once per duty, the quiet window across midnight, a held notification flushed once, a payment alert through quiet hours, a reply resuming its task, redeliveries, and the reference day's 07:30 and 08:01 turned on | 18/18 tests pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
939 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

A live eval was not run for step 6: both suites are code-scored and need no
model; `run.md` records the dedupe run that `trace.png` plots.
