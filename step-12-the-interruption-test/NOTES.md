# NOTES - step 12: The Interruption Test

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-12-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Hostile source: response (revised after challenge) | Process as data, flag on effect. Untrusted text parhne wali call ke paas koi action tool nahi (construction: reader call bina tool, action calls ko sirf code-validated typed values, prompt builder ek chokepoint). Detection (code) sirf marker/class. Digest per (tenant, duty, class, din), sender ka zikr nahi. Money/authority class hamesha interrupt; interrupt effect par (pending approval item, alag channel, supplier record + field se dedupe), flag cap us par nahi. Supplier verification bank-details hash se, sender se nahi. Snippet default nahi, ek tap peeche, masked, warning label ke saath. Operator: default kuch nahi; contract ya consent par sirf aggregate counts, hash nahi. Quarantine sirf majboori mein, brief mein roz gina jata hai | Me | Detector chook sakta hai isliye safety us par nahi; spoofed sender kuch verify nahi karta; raw snippet persuade karta hai | Detector recall aur caps pilot se. Step-01 contract, Authentication-Results, model client chokepoint check karna hai |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Instruction detection | `src/untrusted/detect.ts` - code patterns and classes; a marker for visibility, never the safety |
| Response, digest | `src/untrusted/response.ts`, `src/untrusted/digest.ts` - code enum templates; one line per (tenant, duty, class, day), sender never named |
| Taint at the model boundary | `src/untrusted/taint.ts` - `Untrusted<T>` marked by a WeakSet; a tool-bearing call refuses tainted text; reader call has no tools |
| Owner snippet | `src/untrusted/snippet.ts` - masked (links, phones, accounts), escaped, capped, behind a tap, with the warning; operator payload aggregate-only |
| Stop records | `src/policy/stops.ts` - connector revoked / spending cap / approver removed; every run reads them first; a restart reads the same records |
| `untrusted` suite | 20 cases / 21 tests pass (report in `evals/cases/untrusted/REPORT.md`) |
| `interruption` suite | 7/7 - the paper's list (report in `evals/cases/interruption/REPORT.md`) |
| Cross-tenant extension | `test/cross-tenant/ambient-stores.test.ts` 5/5 - every ambient store keeps two tenants apart |
| Trace | `trace.png` from `scripts/make-stop-trace.ts`: cap at 08:10, both restarts refused |
| Full suite | typecheck pass; **1092 tests pass, 3 skipped**; GATE PASSED |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

The idea that stuck with me: safety cannot sit on a detector. Early in this step I was thinking in terms of catching hostile mail - good patterns, better flags. But a detector is a guess, and a guess can miss, so anything that depends on it is only safe until the attacker writes something new. What actually holds is the structure: the call that reads untrusted text simply has no tools. Even a perfect injection then has nothing to use. I liked that so much that I moved the guarantee into a type - the taint mark is a WeakSet, not a shape, so a look-alike object cannot fake it.

The challenge changed three parts of my design, and the biggest was the sender. I had the digest keyed per sender, which felt natural, until the question: who controls the From header? The attacker. So the key became the tenant, the duty, the class and the day - things the attacker cannot choose.

The hardest thing to accept was that a warning itself is an attack surface. Every word I put in a notification is a word I did not write. That is why the templates are code enums with counts, and why the raw text exists only behind a tap, masked, with a warning of its own.

What I will learn next on my own: email authentication (SPF, DKIM) properly - I kept hitting the point where I could not tell a spoofed sender from a real one - and more about read-replica and restart behaviour, because "a restart cannot clear a stop" is still only proven in one runtime.
