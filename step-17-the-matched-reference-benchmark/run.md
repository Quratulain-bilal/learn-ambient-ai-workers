# Run evidence - step 17

The comparison's machinery, from the code. **No matched run happened in this
session, and no model call was made by this run.** `scripts/make-scorecard-trace.ts`
reads `benchmarks/scorecard.md` and draws `trace.png`.

## What ran

| Piece | Result |
| --- | --- |
| Scorecard generation (`scripts/make-scorecard.ts`) | 21 fixed rows, **all "Not enough evidence"** - the reference side has no matched run |
| Masking and sealing (`src/bench/masking.ts`) | 4/4 tests pass (neutral template, leak check, sealed key with its hash) |
| The protocol | `PROTOCOL.md` - two tiers with separate claims, permission matrix, adaptation list, canaries, tuned/fresh holdout |

## Reading the trace

Every row has a filled square on our side (green where the evidence is a
measured suite, amber where it is documented) and a dashed empty square on the
reference side. That is not a bug in the drawing: the reference side is empty
because Duet never ran the reference day, and a row is never filled to look
complete. A "Not enough evidence" verdict with both sides' reasons on file is
the honest result; a filled table would be a lie with better typography.

## What would change it

A matched reference-day run (Duet given the same day, permissions and
deadlines), scored blind. Until then the headline stays empty - the fresh
holdout, written by someone else, is the only claim that would survive our
worker having lived on these fixtures.

## The rest of the evidence

- `benchmarks/product/2026-12-18-matched-benchmark.md`: the product record.
- `SUMMARY.md`: at most 3 better / 3 worse / gaps - none invented.
- `test/bench/masking.test.ts`: the masking tests.

## A live run (19 December 2026)

One real call through this step's model port - Groq `openai/gpt-oss-20b`, with the learner's key (repo root `.env`, never printed):

- Prompt: "In one sentence: why does a benchmark freeze its answer key before the run?"
- Answer: Because freezing the answer key before a run guarantees that participants cannot peek at or adapt to the expected outputs, thereby preserving the benchmarkGÇÖs integrity and fairness.
- Outbound request log: request id `aa0bb656-b4c5-484a-b623-225ad34e571a`, 87/123 tokens, 59 micro-USD.
- One provider only: Workers AI was not live here (its remote proxy needs Cloudflare auth).
