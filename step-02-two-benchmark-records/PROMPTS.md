# PROMPTS (step 02)

In order, as written. A line under a prompt says what it directed.

1. `step 01 se copy karo aur pehle typecheck tests evals pass karao`
   - Copied the worker and platform from step 01 by the copy rules; renamed the workers to `ambient-step-02-*`, confirmed typecheck/tests/evals before any change (commit `step-02: copy the worker and platform from step 01`).

2. `mera design call ye hai notes me likho options ke saath`
   - Wrote the pass-rule design call into the Decisions table of `NOTES.md`: acceptance 100%, precision and recall ≥ 90%, critical defects 0, quiet days 0 interruptions, undefined measures pass only with the quiet-day rule, k = 3 high-risk and k = 5 for the reference day, review cap 5 minutes (commit `step-02: design call`).

3. `ab challenge karo mere pass rule par`
   - Claude challenged the rule; the answers were added as a new dated row (never rewriting the first): counts must match the key exactly, no duplicates, a smaller claim for k ("no failure in k runs", never "reliable"), review minutes measured by timer (commit `step-02: design call after challenge`).

4. `benchmark records ke contracts aur scorer banao`
   - Zod schemas for both benchmark records with tests, the TypeScript scorer, and hand-computed score tests including undefined precision and recall (commit `step-02: benchmark record contracts and the scorer`).

5. `scorer cli banao aur readme generate karo floors gate bhi`
   - `scripts/score-cli.ts` writing `benchmarks/README.md`, the product baseline record (Duet unavailable with reason), `evals/floors.yaml`, `scripts/gate.ts` and its tests (commit `step-02: the scorer CLI and the generated benchmark tables`).

6. `gate ko fail karke dikhao phir wapas theek karo`
   - The fail-on-purpose run: a record relabelled `measured` without its raw output → `GATE FAILED` with the exact reason, then restored → `GATE PASSED`; recorded in `run.md`.

7. `ci workflow banao step 02 ke liye`
   - `.github/workflows/step-02-ci.yml`: install, typecheck, tests, gate.

8. `scorecard banao 21 rows wali`
   - `scripts/scorecard.ts` wired into the score CLI → `benchmarks/scorecard.md`, all 21 meet-or-beat rows, honest "Not enough evidence" cells (this later session).

9. `holdout ki location notes me likho aur trace.png ka reason bhi`
   - Holdout folder outside the repo with its location in `NOTES.md` (not contents); `trace.png` recorded as unavailable with the reason and the date (no outbound model requests in this step).

10. `commands do commit ka`
    - Asked for the commit/push commands; the learner runs them (the agent never commits).
