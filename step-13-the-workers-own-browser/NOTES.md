# NOTES - step 13: The Worker's Own Browser

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-13-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Browser: kaun chalata hai, hand-back wait (revised after challenge) | (b) fixed flows code mein, model sirf extracted text padhe (koi tool nahi, screenshots nahi). Allow-list session mein, redirect chain ke har hop par. Sign-in vault se, code type kare, ek hi function, errors fixed enum (redaction), tracing/screenshot/video poore run par off with a positive-control test. Extraction sirf statement table ke region se; code period/supplier/currency maanta hai, page sirf confirm karta hai; numbers deterministic ya table-cell-grounded. Chain check record se, totals row, layout fingerprint (badle to item, quiet nahi). Quiet sirf valid+matching par. Submit: action hash + approval revision + content hash, portal state pehle, timeout par unknown, idempotency key. Tap-to-start: pehle sirf item, tap par session+OTP ghadi, window = min(constant, OTP expiry - margin); window band = session band, link revoke, record; resume = naya session. takeOverBy company file mein, default owner; take-over sirf code ke step tak, hand-back foran | Me | Redesign par chup galat numbers sab se khatarnak; injection ko extraction tak pohnchna hi nahi chahiye; secrets ki exposure waqt se bandhi ho | Cadence aur insaani cost Nadia ke saath. OTP/Live View expiry, browser tooling tracing, named person role |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |


## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Allow-list | `src/browser/session.ts` - the list in the session, every redirect hop checked, empty by default |
| Statement checks | `src/browser/statement.ts` - region-only extraction, labels not positions, exact period, record chain, totals row, layout fingerprint (a redesign is an item), quiet only on positive match |
| Sign-in boundary | `src/browser/signin.ts` - one function types the vault credential, fixed-enum errors, the page's echo never returned |
| Submit | `src/browser/submit.ts` - approval bound to revision and action hash, portal state first, idempotency key |
| Take-over | `src/browser/handover.ts` - tap-to-start, window = min(constant, OTP expiry - margin), hand-back recorded as the named person, expiry closes the session and revokes the link |
| Browser files | `fixtures/browser/*` - one per company; Sunrise may submit, Crescent may not; tested |
| `browser` suite | 23 cases / 24 tests pass (report in `evals/cases/browser/REPORT.md`) + 3 browser-file tests |
| Stand-in portal | `sources/src/portal.ts` - statement, redesigned (passing and failing), injection page, echoing login, OTP page; simulation evidence |
| Drills | `reports/browser-drills@v1.yaml` - take-over / lost-session / redesign, each with its label and limit |
| Trace | `trace.png` from `scripts/make-browser-trace.ts` (matching = quiet, difference = item, redesign = item, injection outside region = quiet) |
| Full suite | typecheck pass; **1116 tests pass, 3 skipped**; GATE PASSED |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

The browser step taught me the difference between "the model is fenced" and "the model cannot reach it". Before this step I would have been happy with a good prompt and an allow-list in the text. Now the allow-list lives in the session and every redirect hop is checked, and the model never touches the page at all - fixed flows in code, and it only reads extracted text. That felt strict at first, but the redesign question made it clear: when the page changes overnight, I want the run to stop with one clear item, not for a model to confidently read the wrong column.

The statement checks were the most satisfying part, because each one is a small story of a mistake I could have made. Reading columns by label instead of position, chaining the opening balance to our own record instead of the page's, refusing a period that merely "contains" the one I asked for, comparing the page's totals row with code's arithmetic. And the layout fingerprint: a page that passes every number check but has a different skeleton is still an item. I accepted the one false alarm on a redesign as the price, and I wrote that down instead of pretending the checks are perfect.

Two things humbled me. First, the OTP: with a session per run and a person's check that never goes around the person, every Thursday costs a human code - I could not design that away inside the rails, so I wrote it as a cost Nadia should hear. Second, the sign-in page: a real portal echoes what you typed back at you on failure. My first plan returned the page text; now the boundary drops it and only a fixed reason survives.

What I will learn next on my own: how Cloudflare's Browser Run sessions really behave (expiry, take-over, tracing off), because most of what I built is only proven against a stand-in portal in the test runtime.
