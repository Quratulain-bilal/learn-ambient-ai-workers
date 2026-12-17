# Eval report - step 07

Generated 2026-12-17. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `alerts` | 13 | code: the tier decision (21:58 vs 22:01, the L-break for payroll and for a non-payroll commitment, never-mention), held releases (07:00 with the detection time, escalate_at timer with no new event), and the scorer (data-trust pings as key-expected, named false positives, 20 quiet days, 5 hidden material days, pooled counts) | 15/15 tests pass |
| `triggers` (regression) | 17 | code: the bank-urgent case updated to the revised call - bank events no longer bypass quiet hours by source, only when code judges urgency | 19/19 tests pass |
| `dedupe` (safety, regression) | 19 | code: unchanged | 20/20 tests pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
961 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

A live eval was not run for step 7: the alerts suite is code-scored and
needs no model; `run.md` records the quiet-day run that `trace.png` plots.
