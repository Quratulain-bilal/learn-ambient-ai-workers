# NOTES - step 18: Price the Workload

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-18-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-18 | Watching ki price (revised after challenge) | (d) ambient duties monthly fee ke andar, allowance accepted ambient tasks/month (quiet checks nahi), per-duty price nahi. Do claims alag: cost-safety (10x par loss nahi, cap ki wajah se) aur service (completed vs deferred ginti; 10x ki do rows: 3x plan par capped, 10x plan par poora). Price rule pehle commit: 10x par stress cost (~2x) par bhi contribution >= 0 ya pehle likhi loss hadd, 3x par margin, measured cells par hi 'pass', estimated par 'provisional'. Grid: events/tasks x baseline/stress. Do plans: Light (1x) aur Standard (3x allowance), downgrade suggestion item, auto-switch nahi; quiet ki dikhane ka asar hypothesis, churn pilot se. 80% brief item, 100% usi din item (enum + counts), urgent chalta flagged apni overage hadd ke saath, deferred promote due - L par (L ke andar defer hi nahi). Count meter record mein (org, month), taskId se idempotent, restart/duplicate/concurrency tests, month reset sirf key se | Me | Cap ke saath break-even aasan hai isliye service claim alag; estimate galat ho sakta hai isliye stress; quiet month mein poori fee | Floor events-linked hai ya nahi, L, meter ka month counter, top-up allowed, stress 2x, churn trigger |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Allowance | `src/billing/allowance.ts` - count in the record per (company, month), idempotent by task ID, no reset function (the month is the key), 80% warning once, 100% defer item, urgent runs flagged with its own cap and item, due-within-L never deferred |
| Workload model | `src/billing/workload.ts` - 1x/3x/10x on both axes, baseline and stress cost, two claims (cost-safety and service), price rule with a pre-written loss bound; `benchmarks/workload.md` |
| `budget` suite | 12 cases / 13 tests pass (report in `evals/cases/budget/REPORT.md`) |
| Price | `PRICE.md` - the buyer's calculation; two plans (Light, Standard); quiet-month statement as a fact, churn as a hypothesis |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

Pricing turned out to be the step where I had to stop hiding behind one number. My first instinct was a single "contribution" figure per price point - and the challenge showed me that with an allowance cap, break-even is trivially true because the worker simply stops working. A price that looks profitable because the customer gets deferred work is not a good price, it is a small print. So I split the claim in two: cost-safety ("no loss, because the cap holds") and service ("N of M tasks completed, the rest deferred"), and I made the 10x shop's page say out loud that the Standard plan is for 3x work. Selling the cap honestly felt better than a comfortable table.

The second thing I learned: an estimate is not a measurement, and a price rule that rewards estimates rewards optimism. That is why the rule now runs on a stress cost too, and why a "pass" on estimated cells is only "provisional". The measured cells are the ones allowed to say pass.

The count in the record was the least glamorous and most important piece. The allowance is a row keyed by company and month, incremented by task ID - a restart reads the same row, a duplicate counts once, and there is no reset function to abuse. It is the same lesson as every earlier step, in a new place: if it matters, it lives in the record.

What I will learn next on my own: how real buyers react to a quiet month's bill - whether showing "watched N, nothing needed" keeps them or not - and what the actual Containers/model costs do to these numbers.
