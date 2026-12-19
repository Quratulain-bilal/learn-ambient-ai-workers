# NOTES - step 09: The Reference Day, End to End

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-09-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Memory: classes, expiry, confirm (revised after challenge) | Chaar classes: conflict resolution (do sources mein se ek, this invoice only), source priority (supplier, 90d, replay), supplier timing/terms input (max 90d), wording (sirf bahar ka draft, optional-fields enum, naya disclosure = loosening = refuse). Wording 180d; invoice: close signal ya 30d cap. Use-time check taaza sources se: conflict par correction suspend + flag. Re-confirm par taaza evidence, 3 baar ke baad naya source. Corrections company ki, provenance ke saath. Production replay sirf code, zero tokens, block sirf payroll/source-conflict/invented value | Me | Replay purane cases dekhta hai, aaj ki sachai nahi; isliye use-time check asal bachav hai | Expiry numbers pilot ke contradiction data se badlenge. Per-person memory v1 mein nahi |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Memory module | `src/memory/corrections.ts` - chaar typed classes, scope rules, class-based expiry, exact record render, confirm (owner verified only, replay unblocked), use-time check (source wins: suspend + same-day flag), reconfirm (3 ke baad naya source), visibility (proposal: proposer+owner; confirmed: owner+accountant; viewer never), replay (code only, zero model calls, blocked only on payroll/source-conflict/invented value) |
| `memory` suite | 22 cases / 23 tests pass: `evals/cases/memory/memory.yaml`, `test/evals/memory.test.ts`, report in `evals/cases/memory/REPORT.md` |
| Replay harness | `scripts/replay.ts`: reference-day timeline through the real intake - 60 deliveries, 59 processed, 1 duplicate, 11 model calls for 11 task-opening events; decision log `traces/step09-decision-log.json` |
| Trace | `trace.png` from `scripts/make-replay-trace.ts` (deliveries vs model calls per hour) |
| Token bill | `reports/token-bill@v1.yaml`: replay count measured (11 calls); live tokens + AI Gateway reconciliation unavailable (no approved live run) |
| Matched reference-product run | `benchmarks/product/2026-12-17-reference-day-e2e.md`: unavailable with reason (no Duet access) - comparison not claimed |
| Reference-day suite | no pending cases: level-0 and turning-points all on, 12/12 tests pass |
| Full suite | typecheck pass; **1003 tests pass, 3 skipped**; GATE PASSED |

## Defence 2

Defence 2 (milestone 2) video: recorded draft at `D:\ambient_ai_workers\defence-2\defence-2.mp4` (slides + synthesized voice-over, 2026-12-17). Link: https://drive.google.com/file/d/1zW3UuwP8f8HB5A_Al5TElJgG_rqP-UZ-/view?usp=sharing

**Open (19 Dec 2026 review):** defence 2 was voiced with a synthesized reader; the brief asks for a screen recording in the learner's own voice. Re-record once with real speech (each defence may be re-recorded once).

## Practice questions

Score: 13/13 - all thirteen answered without AI, then checked against the step's answer key.

## Reflection

Sab se bara sabak is step ka: replay purane cases dekhta hai, aaj ki sachai nahi. Jab main expiry par soch rahi thi, mujhe laga 180 din kaafi hain. Phir sawal aya ke agar Metro Flour ki terms kal badal jayein to kaun pakdega? Koi nahi. Isi liye use-time check ab mere design ka dil hai: correction har baar lagne se pehle taaza sources se guzarti hai, aur source jeet jata hai. "Always" ka matlab hamesha nahi hota, ye bhi yahin samajh aya.

Doosri cheez: yaad rakhna bhi code ka kaam hai. Free text correction asani se chhupa hua prompt ban jati hai. Typed classes mein rakhne se har correction ko naam dena padta hai - aur jo naam nahi de sakte, wo note hai, memory nahi.

Mushkil hissa wo numbers the jo main measure nahi kar payi: live tokens, matched run, review time. Unhe bharna aasan tha, lekin main ne khali chhora, wajah ke saath. 1003 tests pass hone ke baad bhi sab se zyada bharosa mujhe isi baat par hai ke jo nahi naapa, wo likha nahi.

Aage main khud se RLS aur Neon ki per-tenant patterns gehri padhna chahti hoon, kyunke ab mere paas do tenants aur private data hain, aur ek leak sab kuch khatam kar dega.
