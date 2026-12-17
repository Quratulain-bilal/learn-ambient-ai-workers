# Eval report - step 16

Generated 2026-12-18. The step's suite, scored by code (no live provider, no
model call, no key), and the regression gate's result. Reproduce with
`npm test`, then `npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `routes` | 18 | code: the class that only escalates, the escalation cap, the neutral handoff, failover from pre-approved routes only, the league's gates before its comparison, and the restore asymmetry | 18/18 tests pass |
| `keys`, `switch`, `computer`, `browser`, `untrusted`, `interruption`, `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-18): **GATE PASSED**. The full suite passed before it:
1186 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- The league on live traffic and the shadow week: no live key and budget in
  this session, and the shadow runner is not built; recorded unavailable in
  `reports/league@v1.yaml`, never filled from a scenario.
- The holdout cases (built outside the repo, fetched only by CI): not present
  in this session; the suite's league cases are the code-level scenarios.
