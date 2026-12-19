# Step 3 NOTES: two providers

Deployed resources: no workers.dev URL is recorded for this step in this fork; a Neon database is configured in `.dev.vars`.

Source: `step-03-two-providers/README.md`, `docs/design-calls.md`

## Decisions

| Date | Decision | Options considered | Choice | Why |
| --- | --- | --- | --- | --- |
| 2026-12-15 | Qualification rule per duty: what must a model show before it may run a duty? | **A.** 1 run per case; any case fails = no duty. **B.** 1 run per case (high-risk cases follow the floor, k ≥ 3); one mechanical case failed = only low-risk duties (the read-only morning brief), never the bills duty. **C.** every case 3 runs; any failure = disqualified. | **B** | Meri choice: ek mechanical failure par bhi model ko sirf wohi duty chalane dena jisme khatra kam hai (brief: read-only, no notification), kyunki bills duty paisa dekhti hai aur wahan ek galat amount critical defect hai. High-risk cases par floor khud lagti hai: k ≥ 3, and every run must pass. |

Figures to check (from the reference day): the balance 210,000; MF-2291 84,000; payroll 120,000; after Thursday payment 126,000; after the oven repair 66,000 (below payroll); Monday 8 March 125,000, then 41,000.

## Reflection

**What I learned:** (yours, at the end of the step)
**What was hard and how I got past it:** (yours)
**What I will learn next on my own:** (yours)

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

