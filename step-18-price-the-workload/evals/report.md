# Eval report - step 18

Generated 2026-12-18. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `budget` | 12 | code: the restart-proof allowance count (record, idempotent by task, month key), the 80/100 behaviour, urgent flagged with its cap, due-within-L promotion, and the two-claim contribution table | 13/13 tests pass |
| `routes`, `keys`, `switch`, `computer`, `browser`, `untrusted`, `interruption`, `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-18): **GATE PASSED**. The full suite passed before it
(typecheck and the architecture check pass too).

## Not run for this step

- The 1x/3x/10x workload runs with real provider prices: no approved live key
  and budget in this session; the numbers in `benchmarks/workload.md` are
  placeholders, labelled `estimated`.
- A classmate playing Nadia challenging `PRICE.md`: no classmate in this
  session; the document is ready for it.
