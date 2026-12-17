# NOTES - step 08: The Inbox in the Chat

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Inbox: order, WhatsApp, roles (revised after challenge) | Har item mein "kuch nahi karna" barabar option, code ke figures ke saath, koi option highlight nahi. WhatsApp = fixed whitelist headline + action deadline (sirf interrupt-now) + "aap ke bina kuch nahi hoga" + opaque link. Viewer = status board, item nahi. Proposals ek record, ek apply path, owner verified identity. Private entry revision ke source list mein flag ke saath, item calendar alag nahi padhta. Whitelist per-role, exhaustive typed, pick-only projection | Me | Na-karna andhera na rahe; privacy code se, widget se nahi | Viewer ka asal kaam aur WhatsApp deadline Nadia ke saath dobara tay honge. Owners 90s se zyada lein to depth badlegi, rails nahi |

## Results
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
