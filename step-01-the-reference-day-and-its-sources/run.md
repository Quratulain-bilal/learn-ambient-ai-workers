# One run

Recorded 14 Dec 2026 from the local test run (`test/worker/reference-day.test.ts`, case rd-1).

| | |
| --- | --- |
| What woke it | A direct question, not a duty or an event: "What is the balance this morning?" |
| Customer | Sunrise Bakery (`org:sunrise-bakery`) |
| Provider and model | **faux** (scripted). The live Groq run could not complete in this session (provider errors); recorded answers are pending. |
| Tools called | `bank_transactions` (1 call, through MCP to the sandbox sources Worker) |
| Stop reason | done |
| Cost | $0 (the faux provider sends no request) |
| Budget record | maxTurns 8, maxSeconds 120, maxCostUsd 0.05; used 1 turn; not stopped |

The answer: "The morning balance is 210,000 PKR (bank/2027-03-03/opening)."

## Run 2 - the live supplies eval (this is what trace.png shows)

`npm run eval` (promptfoo, 16 Dec 2026): the supplies duty, a direct level-0 question answered from the shop's made-up records with one tool, on two live Groq models through the port.

| Field | Value |
| --- | --- |
| What woke it | A direct question, not a duty: five supplies questions |
| Customer | The shop's synthetic records (no real customer data) |
| Provider and models | Groq: `openai/gpt-oss-120b` and `openai/gpt-oss-20b` (economy) |
| Calls | 10 outbound model calls (5 questions x 2 models) |
| Result | 10 of 10 passed their assertions (the earlier run that day: 9 of 10) |
| Tokens | 7,334 total |
| Latency | 1,147 ms to 1,995 ms per call |
| Cost | 0.00214 USD total, from the catalog prices |
| Stop reason | Suite complete |

`trace.png` is rendered by `scripts/make-trace.ts` from this run's promptfoo output JSON: one row per call, a bar as long as its latency, green when it passed.
