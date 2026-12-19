# RUN-IT - the three modes, and how a classmate reproduces it

## What this worker is

The Ledger Desk ambient worker for Sunrise Bakery (synthetic data), built
step by step in this repo. Node 24, `npm install` in the step folder.

## The three modes

| Mode | What it means | State here |
| --- | --- | --- |
| **Hosted** | Ledger Desk's account and keys run it | deployed: https://ambient-step-19-worker.cloud-afternoon.workers.dev; exercised live through the MCP connector (7 tasks) |
| **Bring your own key** | The customer's key, from the vault, per company | code path from `src/models/customer-keys.ts`; covered by the `keys` and `switch` suites; the real key resolves exactly from the vault (checked 19 Dec) but no live provider call: the port's only provider is Groq and no Groq key exists here |
| **Independent deployment** | Somebody else's account | deployed by Zubaisha in her account: https://ambient-step-19-worker.mcp-step01.workers.dev; `get_close_status` answered "Close for 2026-10: not_started" - the reference-day key test and an export/restore into her Neon are not run yet (`reports/independent-deployment@v1.yaml`) |

## Reproduce it (classmate, without me)

1. Clone the fork, open `step-19-run-it-anywhere-then-decide/`.
2. `npm install`
3. `npm run typecheck` - expect it to pass.
4. `npx vitest run --maxWorkers=2` - the suites are code-scored, no key
   needed. Expect the counts in `evals/report.md` (a few more or less if the
   versions moved), and every safety suite passing.
5. `npm run gate` - expect GATE PASSED.
6. Write down: which suites matched, which did not, and anything you could
   not run. That record is the reproduction - not my claim.

For the database work, `.dev.vars` is yours (a fresh one from your own Neon
account, `NEON_DATABASE_URL` + `NEON_API_KEY`); nothing in this repo carries a
key.

## A limit of the current deployment

The Cloudflare account is on the Workers Free plan and already holds 5 cron
triggers, so this worker's 5 schedules could not register: the worker serves
requests, but its scheduled duties never fire on their own. Either upgrade the
plan or drive the duties by hand (events, the MCP tools). Recorded in NOTES and
RELEASE-REVIEW.
