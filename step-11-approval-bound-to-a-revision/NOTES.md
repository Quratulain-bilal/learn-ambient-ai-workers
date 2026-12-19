# NOTES - step 11: Approval Bound to a Revision

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-11-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Where step 11's database lives | (a) delete an old Neon branch; (b) reuse the step-10 branch's database; (c) a separate database on the step-10 branch | Me | (c): the free plan holds 10 branches and none is deleted (the owner's order), so step 11 gets its own database, `ambient_step_11`, on the step-10 branch endpoint. The 29 tables, their rows, sequences, enums and all 27 RLS policies were copied and verified equal (exact count(*) per table, policy count 27 = 27) | If Neon allows an 11th branch, or the bootcamp insists on a branch per step, move it then |
| 2026-12-17 | Standing grants (revised after challenge) | Sirf supplier ko code-templated reminder. Limits: chase-missing, 1/invoice, 5/company/day, 07:00-22:00, 30d expiry. Use par check: feed ka as-of timestamp window ke andar aur due date ke baad ka, 2 sources match, no conflict, sources live, address unchanged. Supplier naam sirf Nadia ke confirm kiye supplier record se, escaped aur capped; shape na mile to approval. Intent record -> send (idempotency key) -> outcome record; intent ke bina send nahi, unknown result "unknown" ke taur par. Grant version claim aur send se pehle check; revoke ke baad queued sab ruke, in-flight message record hota hai. Cap hit par ek notice. Grant build OUTCOME.md ke dated change review tak flag off | Me | Late feed "live" hokar bhi purana ho sakta hai; supplier ka naam hukm na ban sake; crash par "bheja gaya" jhooth na ho | Freshness window aur cap numbers pilot data se. Do independent sources ka ek hi ghalat hona phir bhi gap hai. Review kahan record hogi, repo dekh kar tay |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Role matrix | `src/policy/roles.ts` - deny by default, viewer nothing, accountant proposes only, owner only what the envelope names, tenant mismatch denied |
| Approvals | `src/policy/approvals.ts` - sha256 revision hash over tenant+action+parameters+task+revision, stale rejection, expiry, one per action key, `approveFromText` always refuses |
| Standing grants | `src/policy/grants.ts` - one class (supplier reminder), template hash bound, use-time checks (feed as-of freshness and after due date, 2 sources match, no conflict, sources live, address unchanged), intent -> send -> outcome with idempotency key, unknown result, revoke races, cap with one notice, build off until the OUTCOME review |
| Policy suites | `authority` 7, `approval` 6, `grants` 16 cases - 29/29 tests pass; report in `evals/cases/grants/REPORT.md` |
| Trace | `trace.png` from `scripts/make-policy-trace.ts`: 7 grant uses, 5 sent, 6th blocked with one notice, 7th without |
| Full suite | typecheck pass; **1059 tests pass, 3 skipped**; GATE PASSED |

## Practice questions

Score: 13/14 - one miss (question 10); the lesson its answer names was read.

## Reflection

This step made "approval" a much more exact word for me. Before, I thought of it as a yes from the right person. Now an approval is a yes to *one exact thing*: this tenant, this action, these parameters, this revision, with an expiry and a key, and if any of that moves even slightly, the yes is gone. The byte-for-byte body check in the signature taught me the same lesson from the other side: a message that says "approved" when the approved text has changed by one character is not an approval, it is a lie with good manners.

The hardest part was the standing grant, because it is the one place where Nadia's earlier yes is allowed to act alone. I kept wanting to let it do a little more than a reminder - a small payment, an update to the draft - and every time the answer was the same: the risk is not in the amount, it is in what the amount touches (payroll, the cut-off). So the grant ended up with exactly one class, and the interesting work went into the checks around it instead: is the feed fresh by its own as-of time, not by when I fetched it? does the name I put in the template come from Nadia's record or from the mail? what survives a crash, an intent or a claimed success? I think the intent-then-outcome split is the best thing I built this step: it is the first time my code could honestly say "I don't know" instead of guessing.

The revoke race was humbling. There is a moment where the message is already in flight and no design can pull it back - the honest thing is to record it and tell Nadia, not to pretend the revoke was instant. I would rather have that limit written down than hidden.

What I will learn next on my own: how idempotency keys behave at a real provider (all my providers are still fakes in this runtime), and how RLS actually feels under a non-owner role, because so far I trust the wall mostly because I wrote the tests for it.
