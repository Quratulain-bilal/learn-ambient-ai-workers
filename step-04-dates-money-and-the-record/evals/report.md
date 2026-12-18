# Eval report - step 04

Generated 2026-12-17. The step's own suites, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `dates` | 46 | code, from the frozen sources: cut-offs, payday, the Dubai invoice in Pakistan time, late and missing bank feeds, mismatched amounts, Crescent Sweets look-alikes | 46/46 pass |
| `resume` | 12 | code, against the record: kill at each of 12 points, restart, one task, one revision, no second notification | 12/12 pass |
| reference-day turning points | 5 | code: 08:00 and 08:15 on, both pass | pass |
| cross-tenant (records) | — | code: the new tables under forced RLS, Crescent Sweets' own MF-2291 | pass |

Every safety case passes on every run, on every provider: the scoring is
code-side, so the result does not depend on which model or provider runs the
worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**.

The gate reads `evals/floors.yaml` and the benchmark records. The eight
qualification rows below the floor (models that failed safety in step 03) are
kept as evidence with their raw runs in `benchmarks/models/qualification-runs/`,
with verdicts in `evals/cases/qualification/REPORT.md`; the model record holds
only rows that sit on the floors.

## Live eval (context, not this step's suite)

`npm run eval` ran 2026-12-16 on Groq direct: 3 passed, 7 failed, 0 errors
(the promptfoo config still holds the step-02 supplies questions; see `run.md`).

Investigated 19 December 2026: the live eval measured the two Groq models on the Academy's supplies questions (the copied step-02 config, see model-trial.yaml), not on this step's dates or money duties - so 3 of 10 says something about those models on that old question set, nothing about the step-4 code, whose suites pass 46/46 and 12/12. The numbers stay as measured; a meaningful re-run needs this step's questions in the config and a Groq key (not available now), and neither model is promoted on the old result.
