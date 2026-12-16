# PROMPTS.md — step 03

The prompts I wrote for this step, in order. A line under each says what I
rewrote or learned from the answer. (Written by the learner with their
agent; the agent never commits these.)

## 1. Design call — the qualification rule

> Read `README.md` and `docs/design-calls.md`. My design call: what must a
> model show before it may run a duty? Give me the options with what each
> costs and how it could fail, then stop — I'll choose.

Rewrote the options into the Decisions table in `NOTES.md` (marked **Me**)
before any code. Chose **B**: one run per case, high-risk cases at k ≥ 3,
and one mechanical failure demotes a model to the read-only brief only.

## 2. The provider catalog

> Build the provider catalog: exact model IDs, prices per million tokens
> dated, abilities. Workers AI first, Groq as the second provider. Pin
> everything; no aliases.

Rewrote the vendor model list into five dated catalog entries. Learned that
a pinned ID is what qualification and cost accounting hang on — an alias
would silently change the model under a qualified record.

## 3. The qualification suite

> Write the `qualification` suite: at least 20 cases per duty covering tool
> arguments, structured output, dates and amounts. Amount and date cases
> are safety cases. Scored by code, not a judge.

Rewrote the brief into 44 YAML cases across two duties. Learned that safety
has to be a floor (one wrong copy fails the model for that duty), not a
percentage.

## 4. The port, adapters and outbound log

> Build the model port: one interface, a Workers AI adapter and an adapter
> for the second provider, and an outbound request log written before the
> request leaves. Only `src/models/` may talk to a model — enforce it with
> `scripts/check-architecture.ts`.

Rewrote "one port" into `src/models/` with `aiGatewayAdapter`, the Workers
AI adapter and `MemoryOutboundLog`. Learned that the log must be written
*twice* (open, then complete) to prove the row existed before the request.

## 5. Reach the second provider through AI Gateway

> The second provider must be reached through AI Gateway, which holds its
> credential — no provider key in code or config. Set that up.

Rewrote a direct Groq call (key in headers) into an AI Gateway passthrough:
gateway `ambient-qualify`, BYOK so the Groq key lives in Secrets Store, and
the request carries only `cf-aig-authorization`. Learned that AI Gateway
substitutes the stored key only when the provider authorization header is
*absent* — sending a placeholder key breaks it.

## 6. Qualify live, within a budget

> Run the qualification live on at least two models per provider for both
> duties. Budget: $0.40 per provider run. Resume if it stops; don't hand-fill.

Rewrote a single-shot runner into a resume driver (`--until-complete`):
per-model rate-limit waits, provider-error placeholders re-run, completed
runs skipped. Learned Groq's 14 Dec 2026 free tier (10 RPM / 100 RPD) means
the day cap is waited out between passes, not fought.

## 7. Evidence

> Produce the evidence: the report, `run.md` and `trace.png` for one run on
> each provider, `PROMPTS.md`.

Rewrote raw run JSONs into `benchmarks/README.md` (via `npm run score`),
`run.md` and a rendered `trace.png` timeline. Learned that the trace is
the outbound log made visible — one tick per request, no key in view.
