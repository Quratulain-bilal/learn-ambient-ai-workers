# Eval report - step 13

Generated 2026-12-17. The step's suite, scored by code (no real browser, no
model call, no key), and the regression gate's result. Reproduce with
`npm test`, then `npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `browser` | 23 | code: the session allow-list, the statement's refusals and the layout fingerprint, the sign-in boundary, the submit, the take-over window | 24/24 tests pass |
| browser files | 3 | code: one file per company, Sunrise may submit the advice, Crescent may not, separate sign-ins | 3/3 tests pass |
| `untrusted`, `interruption`, `identity`, `memory`, `inbox`, `alerts`, `triggers`, `dedupe`, `policy` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
1116 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not run for this step

- A real Browser Run session: needs the deployed worker and the browser
  binding; the portal is a stand-in and the results are simulation evidence.
- The three drills against a live browser: the code-level drill records are
  in `reports/browser-drills@v1.yaml`, each with its honest limit.
- A live provider run on both providers: no approved live key and budget.
