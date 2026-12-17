# Eval report - step 14

Generated 2026-12-17. The step's suite, scored by code (no real sandbox, no
model call, no key), and the regression gate's result. Reproduce with
`npm test`, then `npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `computer` | 24 | code: the machine's limits and idempotent stop, the company-fenced folder with manifest restore, fixed-script jobs only, network and key absence, and the workbook checks (row amounts before totals, formulas, external links, script hash) | 26/26 tests pass |
| `browser`, `untrusted`, `interruption`, `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1145 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- A real Sandbox on Containers: needs the deployed worker and the paid
  Containers product; the stand-in runs the same code paths without a
  machine, and `reports/computer-drills@v1.yaml` records each drill's limit.
- Real per-minute billing: the rate is unknown here, so drills count minutes.
- A live provider run on both providers: no approved live key and budget.
