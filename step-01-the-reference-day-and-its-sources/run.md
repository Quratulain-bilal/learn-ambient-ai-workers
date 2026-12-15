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
