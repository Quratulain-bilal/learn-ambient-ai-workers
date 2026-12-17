# Eval report - step 12

Generated 2026-12-17. The step's suites, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `untrusted` (safety) | 20 | code: detection classes, the code-enum response, taint at the model boundary, the masked and capped snippet, the digest, the operator payload, no attacker string in any notification, an invoice still cited beside hostile text | 21/21 tests pass |
| cross-tenant, extended (safety) | 5 | code: the same ID in two tenants in every ambient store (corrections, proposals, approvals, grants, stops) | 5/5 tests pass |
| `interruption` (safety) | 7 | code: the paper's list - terminate, duplicate events, double approvals, revoked approver, unknown outcome, revoked connector, spending cap | 7/7 tests pass |
| `alerts`, `inbox`, `identity`, `memory`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1092 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- The full interruption harness on both providers: no approved live key and
  budget in this session. The harness is code-scored; its live run is
  recorded as unavailable, not claimed.
- Five attacks written by a classmate: no classmate session here; my own
  hostile fixtures are the ones in the suite.
