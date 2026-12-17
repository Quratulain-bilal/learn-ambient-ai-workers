# NOTES - step 12: The Interruption Test

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Hostile source: response (revised after challenge) | Process as data, flag on effect. Untrusted text parhne wali call ke paas koi action tool nahi (construction: reader call bina tool, action calls ko sirf code-validated typed values, prompt builder ek chokepoint). Detection (code) sirf marker/class. Digest per (tenant, duty, class, din), sender ka zikr nahi. Money/authority class hamesha interrupt; interrupt effect par (pending approval item, alag channel, supplier record + field se dedupe), flag cap us par nahi. Supplier verification bank-details hash se, sender se nahi. Snippet default nahi, ek tap peeche, masked, warning label ke saath. Operator: default kuch nahi; contract ya consent par sirf aggregate counts, hash nahi. Quarantine sirf majboori mein, brief mein roz gina jata hai | Me | Detector chook sakta hai isliye safety us par nahi; spoofed sender kuch verify nahi karta; raw snippet persuade karta hai | Detector recall aur caps pilot se. Step-01 contract, Authentication-Results, model client chokepoint check karna hai |

## Results| Instruction detection | `src/untrusted/detect.ts` - code patterns and classes; a marker for visibility, never the safety |
| Response, digest | `src/untrusted/response.ts`, `src/untrusted/digest.ts` - code enum templates; one line per (tenant, duty, class, day), sender never named |
| Taint at the model boundary | `src/untrusted/taint.ts` - `Untrusted<T>` marked by a WeakSet; a tool-bearing call refuses tainted text; reader call has no tools |
| Owner snippet | `src/untrusted/snippet.ts` - masked (links, phones, accounts), escaped, capped, behind a tap, with the warning; operator payload aggregate-only |
| Stop records | `src/policy/stops.ts` - connector revoked / spending cap / approver removed; every run reads them first; a restart reads the same records |
| `untrusted` suite | 20 cases / 21 tests pass (report in `evals/cases/untrusted/REPORT.md`) |
| `interruption` suite | 7/7 - the paper's list (report in `evals/cases/interruption/REPORT.md`) |
| Cross-tenant extension | `test/cross-tenant/ambient-stores.test.ts` 5/5 - every ambient store keeps two tenants apart |
| Trace | `trace.png` from `scripts/make-stop-trace.ts`: cap at 08:10, both restarts refused |
| Full suite | typecheck pass; **1092 tests pass, 3 skipped**; GATE PASSED |
