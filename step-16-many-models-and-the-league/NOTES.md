# NOTES - step 16: Many Models and the League

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-16-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-18 | Routes: promotion rule, restore rule (revised after challenge) | Class label holdout se (ground truth), har class ka minimum (payment/payroll 10, baaqi 5), chhoti class ke wins faisle mein nahi losses hamesha. Routing class code se, classifier sirf escalate, unknown = sakht, escalation cap ke baad code-only. pass^k per-case; payment/payroll losses 0; baaqi losses < wins aur <= 10% N. Cost farq max(15%, noise band). Shadow customer ki allowed list ke andar, consent alag flag, synthetic week alag ginti, promote per-customer. Re-promotion naya league run + cooldown (14d), soft triggers do consecutive windows, hard triggers foran. Gates: critical defects 0 of N; pass^k; per-class; qualification floor. Min 30 holdout cases warna incumbent | Me | Asymmetry: nuqsan hamesha ginta hai, faida nahi; classifier sirf sakht taraf; shadow zero-bytes rule todta nahi | Holdout source, class fields, consent shape, thresholds pilot se |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Class and routing | `src/routing/class.ts` (code class, classifier escalates only, escalation cap), `src/routing/router.ts` (order: tenant, allowed, qualified, budget; payment/payroll always the incumbent; failover only pre-approved) |
| Handoff | `src/routing/handoff.ts` - allowlist, IDs and code-verified values only, content hash |
| League and restore | `src/routing/league.ts` - pass^k per case, gates (critical defects, per-class with payment/payroll 0 losses), cost by max(15%, noise), restore asymmetry (hard at once, soft two windows), re-promotion cooldown + fresh run |
| `routes` suite | 18 cases / 18 tests pass (report in `evals/cases/routes/REPORT.md`) |
| League record | `reports/league@v1.yaml` - clear winner promoted; cheaper with one payment loss kept out; shadow unavailable with reason |
| Trace | `trace.png` from `scripts/make-league-trace.ts` |
| Full suite | typecheck pass; **1186 tests pass, 3 skipped**; GATE PASSED |

## Practice questions

Score: 13/13 - all thirteen answered without AI, then checked against the step's answer key.

## Reflection

What I will remember from this step is that a league is not a ranking, it is a set of gates with a tie-breaker. My first instinct was to compare averages - cheaper per task, slightly better accepted rate - and the challenge made the hole obvious: a model can win on average and lose the one payment case, and that one case is where Nadia's money is. The rule I ended up with refuses that trade by construction: payment and payroll first, per class, and a loss there is the end of the challenger whatever else it won.

The second thing I learned is that the classifier is not allowed to be the last word on what a task is. If a model could label a payment "routine", every protection downstream would be bypassed by a label. So code reads the class from the record, and the model may only make it stricter. An unknown is strict, not routine - the default has to lean the safe way.

I also liked that "promote" and "keep the incumbent" are both results. A league that always promotes someone is not a league, it is a formality. Writing the restore side as deliberately easier than promotion - hard triggers at once, soft ones only after two windows - felt like the right asymmetry, because a bad promotion costs more than a cautious restore.

What was hard was the evidence discipline: with k = 3 and 30 cases, I kept wanting to conclude from one case's difference. The wins/losses/ties form, and the rule that a class below its minimum cannot win anything, forced me to say "not enough evidence" instead of guessing.

Next on my own: actually running a league on live traffic and building the shadow week, since right now the table is code's scenarios - honest, but not the same as a real week.

## Holdout CI

No CI job fetches the holdout: it lives outside this repo and needs its location and a credential the CI does not have. A job that runs the holdout suite when that secret exists is the next step; until then the holdout is scored by the eval owner.
