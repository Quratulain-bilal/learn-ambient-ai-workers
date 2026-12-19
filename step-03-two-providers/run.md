# Run evidence — step 03

One real run per provider, through the model port. `trace.png` shows the
outbound request timeline for each. Every figure below comes from the run
JSON under `benchmarks/models/qualification-runs/`; no key appears in any
file.

## Run 1 — Workers AI (first provider)

| Field | Value |
| --- | --- |
| What woke it | The `qualification` suite: `bills-duty`, scored by code |
| Duty / scenario | `bills-duty` (qualification@v1) — Ledger Desk's bills duty, synthetic reference-day data |
| Customer | Sunrise Bakery (synthetic; no real customer data) |
| Provider | Workers AI (`workers-ai`) |
| Model | `@cf/openai/gpt-oss-120b` (pinned in the catalog) |
| Reached how | The `AI` binding, called only from `src/models/` |
| Calls | 66 outbound requests (22 cases at the k the design call sets) |
| Tools called | `prepare_payment_run` (3), `chase_supplier` (3), `record_payment_status` (3), `draft_bill_answer` (3) |
| Stop reason | Suite complete — every case reached its k runs; no budget stop |
| Tokens | 46,725 in / 10,515 out |
| Retries | 0 |
| Latency | median / p95 in the run JSON |
| Cost | 24,240 micro-USD ($0.0242) |
| Date | 2026-12-15 (UTC) |

## Run 2 — Groq through AI Gateway (second provider)

| Field | Value |
| --- | --- |
| What woke it | The `qualification` suite: `bills-duty`, scored by code |
| Duty / scenario | `bills-duty` (qualification@v1) — same cases, same scorer |
| Customer | Sunrise Bakery (synthetic) |
| Provider | Groq (`groq`), reached through Cloudflare AI Gateway |
| Model | `qwen/qwen3.8-27b` (pinned in the catalog) |
| Reached how | `gateway.ai.cloudflare.com/v1/<account>/ambient-qualify/groq` with `cf-aig-authorization`; the gateway holds the Groq key (BYOK in Secrets Store), so the request carries no provider key |
| Calls | 66 outbound requests |
| Tools called | `chase_supplier` (3), `prepare_payment_run` (2), `record_payment_status` (2), `draft_bill_answer` (1), `bank_transactions` (1) |
| Stop reason | Suite complete (free-tier rate limits were waited out between passes) |
| Tokens | 55,046 in / 2,262 out |
| Retries | 61 (free-tier rate-limit waits; the driver resumed each time) |
| Errors | 2 provider errors out of 66 (recorded as `PROVIDER_ERROR` and re-run) |
| Cost | 53,085 micro-USD ($0.0531) |
| Date | 2026-12-15 (UTC) |

## Run 3 — OpenAI through AI Gateway (third provider)

| Field | Value |
| --- | --- |
| What woke it | The `qualification` suite: `bills-duty`, scored by code |
| Duty / scenario | `bills-duty` (qualification@v1) — same cases, same scorer |
| Customer | Sunrise Bakery (synthetic) |
| Provider | OpenAI (`openai`), reached through Cloudflare AI Gateway |
| Model | `gpt-4o-mini` (served as `gpt-4o-mini-2024-07-18`; pinned in the catalog) |
| Reached how | `gateway.ai.cloudflare.com/v1/<account>/ambient-qualify/openai` with `cf-aig-authorization`; the gateway holds the OpenAI key (BYOK in Secrets Store), so the request carries no provider key |
| Calls | 66 outbound requests |
| Tools called | `prepare_payment_run` (3), `chase_supplier` (3), `record_payment_status` (3), `draft_bill_answer` (3) |
| Stop reason | Suite complete in one pass — no rate limits, no budget stop |
| Tokens | 43,173 in / 1,357 out |
| Retries | 0 |
| Latency | median 922 ms / p95 1,658 ms |
| Cost | 7,290 micro-USD ($0.0073); the morning brief adds 3,301 → 10,591 micro-USD total |
| Date | 2026-12-16 (UTC) |

OpenAI's own API does not serve the `gpt-oss` models (the catalog note records
this), so this route qualifies `gpt-4o-mini` instead: the same suite, the same
scorer, a third provider for the model benchmark.

## Reading the trace

`trace.png` plots every outbound request as a tick on a timeline, one panel
per provider: green = completed, blue = sent, red = error. A reviewer can
see what left, when, and that nothing failed silently. The full rows are in
the run JSONs and, for the deployed worker, in the outbound request log
(migration 0046).


## A live run (19 December 2026)

One real call through this step's model port - Groq `openai/gpt-oss-20b`, with the learner's key (repo root `.env`, never printed), run in a copy of the step on C: because D: had no space:

- Prompt: "Classify in one word (payment, payroll, or routine): Metro Flour invoice MF-2291 for PKR 84,000, due Friday."
- Answer: payment
- Outbound request log: request id `68c99f69-7066-43b5-b742-f6ecf8dc497a`, 102/68 tokens, 42 micro-USD.
- One provider only: Workers AI was not live here (its remote proxy needs Cloudflare auth).
