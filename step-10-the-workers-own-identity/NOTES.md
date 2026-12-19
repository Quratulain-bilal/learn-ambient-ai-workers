# NOTES - step 10: The Worker's Own Identity

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-10-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Worker identity (revised after challenge) | Ek address per company; signature code template, approval ki exact revision cite karti hai, body match na ho to message nahi jata; accountable person owner ke zariye badal sakta hai, named backup Nadia se tay; replies header link se attach, warna unattached event Nadia ko; limits ceiling ke andar tighten; teesri revision par model loop ruke lekin code figures chalte rahein, blocked + usi din notice; reservation lease ke saath, actual se settle; limit sirf model tokens rokti hai, code alerts dedupe + daily ceiling + meta-alert, payroll-fail bahar | Me | Approval reference jhooth na ban sake; guess se attach na ho; limit se safety chup na ho | Revision allowance aur lease/ceiling numbers pilot data se. Supplier contact source mein hai ya nahi sandbox check. Backup approver Nadia se |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Worker address | `src/identity/addresses.ts` - one address per company, tenant from the recipient alone, plus-addresses reach the company never a duty |
| Signature | `src/identity/signature.ts` - code template, cites the approval's exact revision, body must match byte for byte, fail closed, no default "approved" line |
| Replies | `src/identity/replies.ts` - attach only through In-Reply-To/References; no header = unattached event for Nadia; cross-company header = no event |
| Vault | `src/identity/vault.ts` - key per company and service, resolved only where used, context checked, leak scan |
| Activity record | `src/identity/activity.ts` - one row per consequential action, "what did you do today?" from the rows |
| Spending meter | `src/identity/meter.ts` - reservation lease, settle to actual, task/duty-day/company-month limits, tighten-only inside the ceiling, code-alert ceiling with one meta-alert, payroll-fail outside it once per revision |
| Supplier contact | `src/identity/supplier-contact.ts` - cited contact or "isse zyada maloom nahi", never a number from the asking mail |
| `identity` suite | 25 cases / 27 tests pass: `evals/cases/identity/identity.yaml`, `test/evals/identity.test.ts`, report in `evals/cases/identity/REPORT.md` |
| Loop drill | `trace.png` from `scripts/make-identity-trace.ts`: the 08:30 loop stopped by the task limit before the call (attempt 3), reason with the real numbers |
| Full suite | typecheck pass; **1030 tests pass, 3 skipped**; GATE PASSED |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

The thing I keep coming back to from this step: identity is not a name the worker wears, it is a door that decides which room it can enter. Before this step I thought of the tenant as something the code carries around (orgId in every query). Now I see it as the address itself - one mailbox per company, and the recipient, not the sender, not the subject line, not anything the mail says about itself, picks the company. The Crescent Sweets case made that real for me: an email that names Sunrise Bakery's invoice still stays with Crescent Sweets if it arrived at Crescent's address. That is the whole lesson of the reference day in one line.

The hardest part was the signature. My first instinct was "put Nadia's approval in the footer", which sounds honest but can become a lie the moment the body changes after the approval. Getting it right meant binding the message to the exact revision byte for byte, and failing closed when the record cannot back the claim. I would rather send nothing than send something that says "approved" when it was not.

The limit work surprised me too. I thought of a cap as a number that stops spending, but the real design is a lease: reserve before the call, settle to the actual after, and let an expired lease release a crashed reservation instead of leaking it forever. The trace of the loop being stopped at the third attempt - with the reason "$0.01600 would pass $0.01500" - is the first time a spending rule felt like something I could actually defend.

If I did it again, I would ask earlier what evidence I actually have (the supplier's phone number, the revision allowance) instead of writing numbers that look decided. The honest "isse zyada maloom nahi" turned out to be a stronger answer than a made-up one.

Next on my own: reading the real Email Routing/Sending docs end to end, and learning how Cloudflare's alarms and leases behave in production, because most of what I built here is still only proven in the test runtime.
