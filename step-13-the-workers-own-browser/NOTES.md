# NOTES - step 13: The Worker's Own Browser

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Browser: kaun chalata hai, hand-back wait (revised after challenge) | (b) fixed flows code mein, model sirf extracted text padhe (koi tool nahi, screenshots nahi). Allow-list session mein, redirect chain ke har hop par. Sign-in vault se, code type kare, ek hi function, errors fixed enum (redaction), tracing/screenshot/video poore run par off with a positive-control test. Extraction sirf statement table ke region se; code period/supplier/currency maanta hai, page sirf confirm karta hai; numbers deterministic ya table-cell-grounded. Chain check record se, totals row, layout fingerprint (badle to item, quiet nahi). Quiet sirf valid+matching par. Submit: action hash + approval revision + content hash, portal state pehle, timeout par unknown, idempotency key. Tap-to-start: pehle sirf item, tap par session+OTP ghadi, window = min(constant, OTP expiry - margin); window band = session band, link revoke, record; resume = naya session. takeOverBy company file mein, default owner; take-over sirf code ke step tak, hand-back foran | Me | Redesign par chup galat numbers sab se khatarnak; injection ko extraction tak pohnchna hi nahi chahiye; secrets ki exposure waqt se bandhi ho | Cadence aur insaani cost Nadia ke saath. OTP/Live View expiry, browser tooling tracing, named person role |

## Results


## Results| Allow-list | `src/browser/session.ts` - the list in the session, every redirect hop checked, empty by default |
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
