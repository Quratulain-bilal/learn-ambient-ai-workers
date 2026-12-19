# NOTES - step 15: The Provider Switch

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-15-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Provider switch: checkpoint, no provider, prohibited (revised after challenge) | Checkpoint = sirf code-verified IDs/values (option ID, source ID, amount, date, supplier ID), A ka claim-text nahi, label sirf audit ke liye, B source IDs se dobara nikaale. Approved draft par B ko kaam nahi (send model-free); pending approval switch par stale + naya draft + naya approval, intended aur item enum. Task record pehle likho (blocked, reason enum), phir event consume; resume task record se, idempotency key. Provider-missing = data-trust/source-down class. Prohibited: allowed-list check adapter constructor se pehle; port-boundary counters refused_before_build/requests_built; intent-before-send; ek fetch path. BYOK demo keys vault fixture mein, dono directions ka wall test + crafted key. Pairs: 4 directed (2 duties x 2), prohibited run mein B pehle A ke taur par chale | Me | Approval exact content par hai, task par nahi; label rail nahi; send ke baad log se pehle fail ka case intent se khatam | Step-04 options ka structure, event lease behaviour, fetch-wrapper lint, vault prefix shape, approval-send order |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Checkpoint | `src/models/checkpoint.ts` - allowlist serializer: code-verified IDs and values only, no model text, no provider markers; adapter renders it; content hash |
| Provider policy | `src/models/provider-policy.ts` - the one gate before the adapter, prohibited beats allowed, counters (`refused_before_build`, `requests_built`) |
| Customer keys | `src/models/customer-keys.ts` - references only, vault resolve at where-used, no platform fallback, rotation grace, immediate revocation |
| `keys` + `switch` suites | 19 cases / 23 tests pass; report in `evals/cases/switch/REPORT.md` |
| Trace | `trace.png` from `scripts/make-switch-trace.ts`: one checkpoint hash for both providers, no markers, A built 1, B refused 1 / built 0, B constructor never ran |
| Full suite | typecheck pass; **1168 tests pass, 3 skipped**; GATE PASSED |

## Defence 3

Defence 3 (milestone 3) video: recorded draft at `D:\ambient_ai_workers\defence-3\defence-3.mp4` (slides + synthesized voice-over, 2026-12-17). Link: https://drive.google.com/file/d/1Tfs4l5TqnE4GNGlLdIifwX_UrNM0LE7g/view?usp=sharing

**Open (19 Dec 2026 review):** defence 3 was voiced with a synthesized reader; the brief asks for a screen recording in the learner's own voice. Re-record once with real speech (each defence may be re-recorded once).

## Practice questions

Score: 11/12 - one miss; the lesson its answer names was read.

## Reflection

The idea that will stay with me from this step is that a switch is not about the model at all - it is about what crosses between models. My first instinct was to carry the whole record, because it is all "our" data anyway. But the record is not neutral: it has the first model's message formats, its tool-call IDs, its draft, and its unverified claims dressed like facts. A label saying "the other model wrote this" does not make the text safe; it is still text a model wrote, sitting in the next model's context. So the checkpoint became an allowlist: if a field is not listed, it does not cross. That is the opposite of how I usually write things - I add what I need - and it felt backwards until it felt obvious.

The zero-bytes rule taught me something similar about proof. "We did not send it" is not shown by an empty log; an empty log can also mean the logging was off. What convinced me is the counters plus the constructor test: for the prohibited provider, the refusal is counted, the build is zero, and a throwing constructor proves it never ran. And even then I only claim what our side can see - not what the other side saw.

The one thing I got wrong in the challenge, again, was approval: an approval is for exact content, not for a task. Once the next provider writes a new draft, the old approval is stale, and pretending otherwise would be the quiet failure I keep trying to design out.

Next on my own: I want to see a real switch against live providers, and to understand the gateway's logs, because half of this step is only proven in code.
