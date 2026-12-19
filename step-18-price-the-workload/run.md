# Run evidence - step 18

The workload model, from the code. **No model call was made in this run.**
`scripts/make-workload-trace.ts` computes the table with `src/billing/workload.ts`
and draws `trace.png` from it.

## What ran

The contribution table for the Standard plan ($2 placeholder, allowance 30 - the placeholder from benchmarks/workload.md; PRICE.md sets the price rule, not a number, so no other figure exists),
on the task axis, with the same inputs as `benchmarks/workload.md`:

| Workload | Completed | Deferred | Cost | Contribution |
| --- | --- | --- | --- | --- |
| 1x tasks | 10 | 0 | $1.10 | +$0.90 |
| 3x tasks | 25 | 0 | $1.25 | +$0.75 |
| 10x tasks | 30 | 10 | $1.35 | +$0.65 |
| 10x tasks, stress (2x cost) | 30 | 10 | $1.70 | +$0.30 |

Every cell is `estimated` (the evidence line of the run prints
`provisional`), so a "pass" on it is provisional - only measured cells may
make a real pass.

## One reconciliation

The table in `benchmarks/workload.md` said 15 deferred at 10x; the code says
**10 deferred plus 5 urgent tasks done** (urgent work runs whatever the
allowance says, so it is completed, not deferred). The code is the record
here; the prose table's shorthand counted all 45 - 30 as deferred. Same cost,
same completed count - only the deferred label was sloppy.

## Reading the trace

The two green bars shrink as the work grows while the amber bars grow: the
allowance caps the work, so the margin is thinner at 10x and thinnest at the
stress cost - but it stays positive. That is the whole price rule in one
picture: cost-safety is "no loss at 10x", service is "30 of 40 non-urgent
tasks done, 10 deferred", and the two are never merged into one number.

## The rest of the evidence

- `src/billing/allowance.ts`: the count in the record per company and month,
  idempotent by task ID; 80% warning, 100% deferral, urgent flagged.
- `evals/cases/budget/REPORT.md`: the `budget` suite, 12 cases / 13 tests.
- `PRICE.md`: the buyer's calculation, two plans, the quiet-month statement.

## A live run (19 December 2026)

One real call through this step's model port - Groq `openai/gpt-oss-20b`, with the learner's key (repo root `.env`, never printed):

- Prompt: "In one sentence: why is a price that looks profitable because the customer gets deferred work a bad price?"
- Answer: Because it masks the true cost of the work, forces the customer to pay later, and creates a risky dependency that erodes cash flow, margin, and longGÇæterm value.
- Outbound request log: request id `8f9409d2-17ca-42f1-a902-498c8e6e126a`, 92/238 tokens, 101 micro-USD.
- One provider only: Workers AI was not live here (its remote proxy needs Cloudflare auth).
