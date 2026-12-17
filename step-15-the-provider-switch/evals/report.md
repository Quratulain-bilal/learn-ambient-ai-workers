# Eval report - step 15

Generated 2026-12-17. The step's suites, scored by code (no live provider, no
model call, no key), and the regression gate's result. Reproduce with
`npm test`, then `npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `keys` (safety) | 13 | code: key leaks in every sink, resolution only where used, no platform fallback, cross-company wall, crafted paths, revocation, references only, rotation grace | pass |
| `switch` (safety) | 10 | code: the neutral checkpoint (no markers, no model text, no unlisted fields), no duty/role/approval change, prohibited refused before build with counters, positive control, all-prohibited blocked, approval across the switch | pass |
| `computer`, `browser`, `untrusted`, `interruption`, `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1168 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- The live switch in each direction and the live prohibited run: no approved
  live key and budget in this session; the pairs are recorded unavailable.
- The gateway log extract for the prohibited run: no live run, so none exists
  to redact.
