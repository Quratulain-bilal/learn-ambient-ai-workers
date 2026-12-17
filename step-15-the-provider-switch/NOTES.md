# NOTES - step 15: The Provider Switch

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Provider switch: checkpoint, no provider, prohibited (revised after challenge) | Checkpoint = sirf code-verified IDs/values (option ID, source ID, amount, date, supplier ID), A ka claim-text nahi, label sirf audit ke liye, B source IDs se dobara nikaale. Approved draft par B ko kaam nahi (send model-free); pending approval switch par stale + naya draft + naya approval, intended aur item enum. Task record pehle likho (blocked, reason enum), phir event consume; resume task record se, idempotency key. Provider-missing = data-trust/source-down class. Prohibited: allowed-list check adapter constructor se pehle; port-boundary counters refused_before_build/requests_built; intent-before-send; ek fetch path. BYOK demo keys vault fixture mein, dono directions ka wall test + crafted key. Pairs: 4 directed (2 duties x 2), prohibited run mein B pehle A ke taur par chale | Me | Approval exact content par hai, task par nahi; label rail nahi; send ke baad log se pehle fail ka case intent se khatam | Step-04 options ka structure, event lease behaviour, fetch-wrapper lint, vault prefix shape, approval-send order |

## Results| Checkpoint | `src/models/checkpoint.ts` - allowlist serializer: code-verified IDs and values only, no model text, no provider markers; adapter renders it; content hash |
| Provider policy | `src/models/provider-policy.ts` - the one gate before the adapter, prohibited beats allowed, counters (`refused_before_build`, `requests_built`) |
| Customer keys | `src/models/customer-keys.ts` - references only, vault resolve at where-used, no platform fallback, rotation grace, immediate revocation |
| `keys` + `switch` suites | 19 cases / 23 tests pass; report in `evals/cases/switch/REPORT.md` |
| Trace | `trace.png` from `scripts/make-switch-trace.ts`: one checkpoint hash for both providers, no markers, A built 1, B refused 1 / built 0, B constructor never ran |
| Full suite | typecheck pass; **1168 tests pass, 3 skipped**; GATE PASSED |

## Defence 3

Defence 3 (milestone 3) video: recorded draft at `D:\ambient_ai_workers\defence-3\defence-3.mp4` (slides + synthesized voice-over, 2026-12-17). Link pending: I upload it and paste the URL here.
