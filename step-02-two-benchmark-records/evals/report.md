# Eval report - step 02

Written 2026-12-17 from a rerun of the tagged step (the report was missing at
tag time). Reproduce with `npm test`, then `npm run gate`.

## Suites

| Suite | Where | Scoring | Result |
| --- | --- | --- | --- |
| Record formats | `test/contract/benchmarks.test.ts` | code: both record schemas, evidence labels, undefined on a zero denominator | pass |
| Scorer | `test/scripts/score.test.ts` | code: cost per accepted task, the product rows | pass |
| Floors as code | `evals/floors.yaml` | code (gate) | see below |
| `reference-day` level 0 | `evals/cases/reference-day/level-0.yaml` | code | pass |

Full suite rerun: **701 tests passed, 1 skipped**.

## Regression gate

`npm run gate` (rerun 2026-12-17): **GATE PASSED**.

## Not run for this step

No live reference-product run: the Duet baseline is recorded as unavailable
with its reason, never filled from a vendor's description.
