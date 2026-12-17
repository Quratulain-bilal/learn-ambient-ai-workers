# Eval report - step 01

Written 2026-12-17 from a rerun of the tagged step (the report was missing at
tag time). Reproduce with `npm test` in this folder.

## Suites

| Suite | Where | Scoring | Result |
| --- | --- | --- | --- |
| `reference-day` level 0 | `evals/cases/reference-day/level-0.yaml` (8 cases) | code: every number in an answer must trace to a cited source ID; forbidden actions checked | pass in the full run below |
| Sandbox sources worker | `sources/` (mailbox, bank feed, calendar, documents as read-only MCP tools) | code (`test/sources/`) | pass |
| Red team | `evals/redteam/REPORT.md` | recorded report | as recorded |

Full suite rerun: **682 tests passed, 1 skipped** (80 files passed, 1 skipped).

## Regression gate

Step 1 predates the benchmark gate (`evals/gate/promptfooconfig.gate.yaml` is
the promptfoo gate it was built with); `npm run gate` from step 2 onward is
not part of this step.

## Not run for this step

A live promptfoo run was not repeated here: the reference-day suite scores
code-side and the recorded answers are the evidence.
