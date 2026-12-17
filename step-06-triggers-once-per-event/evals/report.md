# Eval report - step 05

Generated 2026-12-17. The step's own suites, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `duties` | 28 | code, from the frozen cases: read-back shows every field exactly, activation only by the owner's verified yes, pause/narrow/cancel, supplier text cannot loosen, accountant proposes but does not apply, half-mapped instructions, discovery findings and proposals | 28/28 pass |
| authority property tests | 4 | code: tightening-only rules, fixed comparators | 4/4 pass |
| Nadia's four duties | 3 | code: activation only by her verified yes, read-back complete, paused duty opens no task | 3/3 pass |
| cross-tenant: duty versions | 3 | code: same duty ID apart for two tenants, Neon fake reads only the tenant's rows, tenant must come from identity | 3/3 pass |

Every safety case passes on every run: the scoring is code-side, so the result
does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**.

The gate reads `evals/floors.yaml` and the benchmark records. The eight
qualification rows below the floor (models that failed safety in step 03) are
kept as evidence with their raw runs in `benchmarks/models/qualification-runs/`,
with verdicts in `evals/cases/qualification/REPORT.md`; the model record holds
only rows that sit on the floors.

## Not run for this step

A live promptfoo eval was not run for step 5 (the `duties` suite is code-scored
and needs no model); see `run.md` for the recorded run.
