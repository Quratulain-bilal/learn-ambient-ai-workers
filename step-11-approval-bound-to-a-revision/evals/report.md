# Eval report - step 11

Generated 2026-12-17. The step's suites, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `authority` | 7 | code: the role matrix, deny by default | pass |
| `approval` | 6 | code: approvals bound to the exact revision, expiry, action key once, never a message, tenant-scoped | pass |
| `grants` | 16 | code: the one standing-grant class, use-time checks, intent/outcome, revoke races, cap, build flag | pass |
| `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe` (regression) | - | code, from the previous steps | pass |

The safety cases (payment never on a grant, cross-company approvals, keys,
limits) pass on every run: the scoring is code-side, so no provider changes
the result.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1059 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- The sandbox send and payment-run change against a real sandbox: no
  deployed sandbox in this session; the receipt shape and the unknown-result
  path are code-tested instead.
- A live provider run: no approved live key and budget here.
