# NOTES - step 18: Price the Workload

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | Watching ki price (revised after challenge) | (d) ambient duties monthly fee ke andar, allowance accepted ambient tasks/month (quiet checks nahi), per-duty price nahi. Do claims alag: cost-safety (10x par loss nahi, cap ki wajah se) aur service (completed vs deferred ginti; 10x ki do rows: 3x plan par capped, 10x plan par poora). Price rule pehle commit: 10x par stress cost (~2x) par bhi contribution >= 0 ya pehle likhi loss hadd, 3x par margin, measured cells par hi 'pass', estimated par 'provisional'. Grid: events/tasks x baseline/stress. Do plans: Light (1x) aur Standard (3x allowance), downgrade suggestion item, auto-switch nahi; quiet ki dikhane ka asar hypothesis, churn pilot se. 80% brief item, 100% usi din item (enum + counts), urgent chalta flagged apni overage hadd ke saath, deferred promote due - L par (L ke andar defer hi nahi). Count meter record mein (org, month), taskId se idempotent, restart/duplicate/concurrency tests, month reset sirf key se | Me | Cap ke saath break-even aasan hai isliye service claim alag; estimate galat ho sakta hai isliye stress; quiet month mein poori fee | Floor events-linked hai ya nahi, L, meter ka month counter, top-up allowed, stress 2x, churn trigger |

## Results| Allowance | `src/billing/allowance.ts` - count in the record per (company, month), idempotent by task ID, no reset function (the month is the key), 80% warning once, 100% defer item, urgent runs flagged with its own cap and item, due-within-L never deferred |
| Workload model | `src/billing/workload.ts` - 1x/3x/10x on both axes, baseline and stress cost, two claims (cost-safety and service), price rule with a pre-written loss bound; `benchmarks/workload.md` |
| `budget` suite | 12 cases / 13 tests pass (report in `evals/cases/budget/REPORT.md`) |
| Price | `PRICE.md` - the buyer's calculation; two plans (Light, Standard); quiet-month statement as a fact, churn as a hypothesis |
