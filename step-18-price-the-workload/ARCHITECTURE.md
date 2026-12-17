# Architecture

The ambient worker has five parts (see `docs/ambient-worker.md` in the bootcamp repo).
This file says where each part lives in this step and which boundary rules the
architecture check enforces.

## The five parts, in this step

| Part | Where it lives in step 05 | Built |
| --- | --- | --- |
| **Duties** | `src/duties/` (schema, versions, authority diff, read-back, operations, discovery) and `migrations/0049_step05_duty_versions.sql` | this step |
| **Triggers** | The timelines (`fixtures/*/v1/timeline.yaml`) are the simulated clock and arrival order | fully in step 6 |
| **The business record** | `src/records/` and `migrations/0048_step04_the_record.sql` (Neon under forced row-level security); duty versions live in `duty_versions` | extended from step 4 |
| **The model port** | `src/models/` | step 3 |
| **The inbox** | The Academy's MCP App, grown later; the sandbox sources Worker (`sources/`) serves the day's inputs | grown from step 8 |

Around them: `sources/` (the sandbox sources Worker, `ambient-step-18-sources`) serves the
fixtures as four read-only MCP tools; `src/` is the worker (`ambient-step-18-worker`).

## Boundary rules

1. **Only the model port talks to a model.** Nothing outside `src/models/` imports a
   model client (`@earendil-works/pi-ai`, a provider SDK such as `groq-sdk`, `@anthropic-ai/sdk`
   or `openai`) or sends a request to a model provider.
   `scripts/check-architecture.sh` fails on any import that crosses this line, however it
   is written: a static import with either quote style, a dynamic `import()` or a `require()`.

2. **Only `src/money/` computes money and dates for options.** No file under `src/money/`
   imports a model client, the network or the database; it takes source rows and returns
   numbers with the source IDs behind them. `test/money/boundary.test.ts` checks it.

3. **Only `src/records/` writes the task record** (`event_keys`, `tasks`,
   `task_revisions`, `drafts`), and **only `src/duties/` writes duties** (`duties`,
   `duty_versions`). Every row carries `org_id`, and the tables are under forced
   row-level security with the tenant set per transaction from identity.

4. **The read-back is code, not a model.** `src/duties/read-back.ts` renders every
   field from the saved record; no model writes or paraphrases it.

## Running the check

```bash
bash scripts/check-architecture.sh
```

## What lasts between wakes (step 14)

| Thing | Kept between wakes? | Where |
| --- | --- | --- |
| The computer's name and history | Yes | The sandbox's name; the business record |
| Working files (inputs, outputs, last month's folder) | Yes | The company's R2 prefix (`companies/<org>/computer/`), restored by code at start from a manifest of hashes |
| Running processes and the machine's memory | No | Gone when the instance stops |
| Browser sessions, cookies and tabs (step 13) | No | Closed at the end of each run |

`src/computer/` is the only code that starts a machine. The idle limit, the per-run limit and the machine's lifetime limit are all enforced, and every start and stop is a record for the billing reconciliation.
