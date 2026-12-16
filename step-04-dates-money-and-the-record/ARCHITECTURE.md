# Architecture

The ambient worker has five parts (see `docs/ambient-worker.md` in the bootcamp repo).
This file says where each part lives in this step and which boundary rules the
architecture check enforces.

## The five parts, in this step

| Part | Where it lives in step 04 | Built |
| --- | --- | --- |
| **Duties** | The answer keys (`fixtures/answer-key/`) and `OUTCOME.md` fix the first duties' contract; the `duties` table holds them from this step | fully in step 5 |
| **Triggers** | The timelines (`fixtures/*/v1/timeline.yaml`) are the simulated clock and arrival order | fully in step 6 |
| **The business record** | `src/records/` and `migrations/0048_step04_the_record.sql` (Neon under forced row-level security) | this step (the new tables) |
| **The model port** | `src/models/` | step 3 |
| **The inbox** | The Academy's MCP App, grown later; the sandbox sources Worker (`sources/`) serves the day's inputs | grown from step 8 |

Around them: `sources/` (the sandbox sources Worker, `ambient-step-04-sources`) serves the
fixtures as four read-only MCP tools; `src/` is the worker (`ambient-step-04-worker`).

## Boundary rules

1. **Only the model port talks to a model.** Nothing outside `src/models/` imports a
   model client (`@earendil-works/pi-ai`, a provider SDK such as `groq-sdk`, `@anthropic-ai/sdk`
   or `openai`) or sends a request to a model provider.
   `scripts/check-architecture.sh` fails on any import that crosses this line, however it
   is written: a static import with either quote style, a dynamic `import()` or a `require()`.

2. **Only `src/money/` computes money and dates for options.** No file under `src/money/`
   imports a model client, the network or the database; it takes source rows and returns
   numbers with the source IDs behind them. `test/money/boundary.test.ts` checks it.

3. **Only `src/records/` writes the record tables** (`duties`, `event_keys`, `tasks`,
   `task_revisions`, `drafts`). Every other module reads through the `RecordStore`
   interface, every row carries `org_id`, and the tables are under forced row-level
   security with the tenant set per transaction from identity.

## Running the check

```bash
bash scripts/check-architecture.sh
```
