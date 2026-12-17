# Eval report - step 08

Generated 2026-12-17. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `inbox` | 16 | code: role views (safety), markup escaping (safety), unknown-field injection, the do-nothing option, the WhatsApp template and its leak scan, pause and disconnect from the item, the proposal path, the reviewer/accountant mapping | 19/19 tests pass |
| `alerts`, `triggers`, `dedupe` (regression) | - | code, from the previous steps | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-17): **GATE PASSED**. The full suite passed before it:
979 tests pass, 3 skipped (typecheck and the architecture check pass too).

## Not measured for this step

- Review times (a classmate playing Nadia on three items): not done in this
  session; NOTES.md records the reason and claims no number.
- Screenshots in Claude and ChatGPT: no live client session in this
  environment; recorded as unavailable, not faked.
