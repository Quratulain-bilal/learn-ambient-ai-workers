# Eval report - step 19

Generated 2026-12-18. The step's suite, scored by code (no model call, no
key), and the regression gate's result. Reproduce with `npm test`, then
`npm run gate`.

## Suites

| Suite | Cases | Scoring | Result |
| --- | --- | --- | --- |
| `portability` (safety) | 10 | code: the export carries no key (canary, positive control), approvals void, grants metadata only; the restore leaves duties inactive, restores no approval, activates a grant only on its own confirmation, lands in the second account, refuses a non-owner | 11/11 tests pass |
| all earlier suites (regression) | - | code | pass |

Every safety case passes on every run: the scoring is code-side, so the
result does not depend on which model or provider runs the worker.

## Regression gate

`npm run gate` (2026-12-18): **GATE PASSED**. The full suite passed before it
(typecheck and the architecture check pass too).

## Not run for this step

- The three deployment modes live (hosted, BYOK, independent): no deployment
  in this session; `RUN-IT.md` is written for a classmate to reproduce.
- The classmate's reproduction: no classmate in this session - "not
  reproduced" until one runs it.
- The pilot: it comes after the bootcamp; `PILOT.md` is the protocol, not a
  result.
- Defence 4: the video link is in NOTES.md (recorded draft, uploaded by the learner).
