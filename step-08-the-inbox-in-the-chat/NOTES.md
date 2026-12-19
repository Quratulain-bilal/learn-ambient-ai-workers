# NOTES - step 08: The Inbox in the Chat

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-08-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Inbox: order, WhatsApp, roles (revised after challenge) | Har item mein "kuch nahi karna" barabar option, code ke figures ke saath, koi option highlight nahi. WhatsApp = fixed whitelist headline + action deadline (sirf interrupt-now) + "aap ke bina kuch nahi hoga" + opaque link. Viewer = status board, item nahi. Proposals ek record, ek apply path, owner verified identity. Private entry revision ke source list mein flag ke saath, item calendar alag nahi padhta. Whitelist per-role, exhaustive typed, pick-only projection | Me | Na-karna andhera na rahe; privacy code se, widget se nahi | Viewer ka asal kaam aur WhatsApp deadline Nadia ke saath dobara tay honge. Owners 90s se zyada lein to depth badlegi, rails nahi |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Role view | `src/inbox/roles.ts` - per-role whitelist (`Record<Role, ItemPath[]>`, exhaustive typed), pick-only projection, private flag above the whitelist, reviewer/accountant mapping in one place |
| WhatsApp | `src/inbox/whatsapp.ts` - code template from a fixed whitelist, action deadline only on interrupt-now, opaque link, leak scan |
| Proposals | `src/inbox/proposals.ts` - one record, one apply path (owner verified identity only), stale when the target moved, code-built diff |
| Actions from the item | `src/inbox/actions.ts` - pause, disconnect a source, narrow suppliers, all through the duties code |
| `inbox` suite | 16 cases / 19 tests pass: `evals/cases/inbox/inbox.yaml`, `test/evals/inbox.test.ts`, report in `evals/cases/inbox/REPORT.md` |
| Quiet-day evidence | `run.md` + `trace.png` from `scripts/make-inbox-trace.ts` (owner 9 fields, accountant 8, viewer board only) |
| Product record | `benchmarks/product/2026-12-17-inbox.md` - reviewMinutes unavailable with the reason (no classmate session); screenshot evidence unavailable in this environment |
| Full suite | typecheck pass; **979 tests pass, 3 skipped**; GATE PASSED; arch PASS |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

Is step ka sab se bara sabak: "chhupana" kisi widget ka kaam nahi, code ka hai. Pehle main role visibility ko UI ki tarah sochti thi (jo role, usay wo dikha do); ab wo ek projection hai jo sirf whitelisted fields *pick* karti hai - jo field list mein nahi, wo widget tak pohnchta hi nahi. Isse "widget mein chhupa diya" wali galti mumkin hi nahi rehti, aur naya role add karne par compile error aata hai jab tak usay likha na jaye. Ye mere liye "default-deny" ka asli matlab ban gaya.

Challenge ne meri teen cheezein badal di aur teeno behtar thi. Sab se zyada "kuch nahi karna" wali: mera pehla design "A ya B chuno" tha, aur na-karna andheron mein chala jata tha - jab ke owner ke liye na-karna bhi ek faisla hai aur uske nateeje bataane chahiye. Dusra, viewer: main usay chhota item de rahi thi jo na kaam ka tha na dekhnay ka; ab usay sirf status board milta hai. Teesra, private calendar entry ko item ka hissa banane ki jagah flagged source row bana diya, taake item calendar ko alag se na padhe.

Sab se mushkil hissa sach bolna tha: review time aur screenshots nahi ho sake, aur main ne unhe target ya andaze se nahi bhara - khali chhoda, wajah ke saath. 90 second ka target tab tak ek target hai, naap nahi, jab tak koi classmate ke saath review na kare.

Aage khud se main MCP Apps ki standard spec padhna chahti hoon, aur ek review session arrange karna chahti hoon taake review minutes ka asli number aa sake.

## Screenshots

claude.png / chatgpt.png: unavailable - no live Claude or ChatGPT client session in this workspace; the inbox is exercised by the inbox suite instead. Never drawn or faked.
