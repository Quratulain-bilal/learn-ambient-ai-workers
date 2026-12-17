# Eval report - step 10

Generated 2026-12-17. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `identity` | 25 | code: address-to-tenant, the signature bound to the approved revision, structurally linked replies, keys only where used, spending limits with reservation leases, code-alert ceiling, supplier contact, limit tightening, the activity record | 27/27 tests pass |
| `memory`, `inbox`, `alerts`, `triggers`, `dedupe` (regression) | - | code, from the previous steps | pass |

The safety cases (cross-company, impersonation, key, limit) pass on every
run: the scoring is code-side, so no provider changes the result.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1030 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- A live run on both providers: no approved live key and budget in this
  session, so the reference day is not re-run live here; the replay at step 9
  and the code-scored suites are the evidence.
- Real Email Routing/Sending: needs a deployed worker and a domain, recorded
  as unavailable rather than simulated as if real.
