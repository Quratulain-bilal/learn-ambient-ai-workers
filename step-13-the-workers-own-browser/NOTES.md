# NOTES - step 13: The Worker's Own Browser

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Browser: kaun chalata hai, hand-back wait (revised after challenge) | (b) fixed flows code mein, model sirf extracted text padhe (koi tool nahi, screenshots nahi). Allow-list session mein, redirect chain ke har hop par. Sign-in vault se, code type kare, ek hi function, errors fixed enum (redaction), tracing/screenshot/video poore run par off with a positive-control test. Extraction sirf statement table ke region se; code period/supplier/currency maanta hai, page sirf confirm karta hai; numbers deterministic ya table-cell-grounded. Chain check record se, totals row, layout fingerprint (badle to item, quiet nahi). Quiet sirf valid+matching par. Submit: action hash + approval revision + content hash, portal state pehle, timeout par unknown, idempotency key. Tap-to-start: pehle sirf item, tap par session+OTP ghadi, window = min(constant, OTP expiry - margin); window band = session band, link revoke, record; resume = naya session. takeOverBy company file mein, default owner; take-over sirf code ke step tak, hand-back foran | Me | Redesign par chup galat numbers sab se khatarnak; injection ko extraction tak pohnchna hi nahi chahiye; secrets ki exposure waqt se bandhi ho | Cadence aur insaani cost Nadia ke saath. OTP/Live View expiry, browser tooling tracing, named person role |

## Results


## Results