# Prompts - step 04

In order. Each prompt is the one I sent; the line under it says what I kept
or rewrote.

## 1. Start the step

> Start step 04 (dates, money and the record). Work only in
> step-04-dates-money-and-the-record/; a live qualification driver is running
> in step-03-two-providers/ in another session, so never touch that folder.
>
> First read step-04-dates-money-and-the-record/README.md fully. Then create
> the step-04 folder by copying step-03-two-providers/ code by the Start rules
> (skip README.md, NOTES.md, PROMPTS.md, node_modules/, .cloudflare/,
> .wrangler/, dist/, traces/, .dev.vars, .env; rename everything deployed with
> the new step number; set compatibilityDate to today in UTC) and confirm
> typecheck, tests and npm run evals pass before changing anything.
>
> Then follow the step's brief and rails: due dates, cut-offs, balances and the
> payroll rule computed by code (the model proposes, code checks); duties,
> event keys, tasks, revisions and drafts in Neon under row-level security; a
> paused task resumed after a restart; the dates and resume suites. Use one
> Neon branch for this step. Ask me for my design call before building it, and
> ask before any live model call or deploy. Never commit or push.

I kept the brief's rails. I did not touch `step-03-two-providers/`. I kept
`compatibilityDate` at the installed runtime's maximum after the first run
showed today's date cannot start (recorded in `NOTES.md`).

## 2. The design call

> What happens when the sources don't agree - the bank feed is late, the
> forecast is missing, or the invoice amount differs from the payment run?

I answered with a rule per case; they are in the Decisions table of
`NOTES.md`, marked **Me**. I then asked for the challenge, not for an answer,
and the sharp question was: which choice would let a confident-sounding
option through on the one morning the bank feed is late.

## 3. Challenge the design call

> Which of your choices would let a confident-sounding option through on the
> one morning the bank feed is late?

I answered with a revised rule: a typed balance may only shape provisional
options; it never satisfies the payroll rule or makes an option executable.
The final row is in the Decisions table, marked **Me**, and the code checks
the threshold instead of showing a verdict.

## 4. Before any live model call

> May I run the live eval suite (`npm run eval`)? It needs GROQ_API_KEY and
> spends real model calls.

First I skipped it. Later I asked again:

> live eal chalo na

So it ran with a stated budget (max ~30 requests, well under $0.05): 3
passed, 7 failed, 0 errors, 2,960 tokens. The result is in `run.md`.
