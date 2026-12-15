# Architecture

The ambient worker has five parts (see `docs/ambient-worker.md` in the bootcamp repo).
This file says where each part lives in this step and which boundary rules the
architecture check enforces.

## The five parts, in this step

| Part | Where it lives in step 01 | Built |
| --- | --- | --- |
| **Duties** | The answer keys (`fixtures/answer-key/`) and `OUTCOME.md` fix the first duties' contract | fully in step 5 |
| **Triggers** | The timelines (`fixtures/*/v1/timeline.yaml`) are the simulated clock and arrival order | fully in step 6 |
| **The business record** | Ledger Desk's platform (Neon under row-level security, copied from the Academy fork) | extended from step 4 |
| **The model port** | `src/models/` | this step (one provider) |
| **The inbox** | The Academy's MCP App, grown later; the sandbox sources Worker (`sources/`) serves the day's inputs | grown from step 8 |

Around them: `sources/` (the sandbox sources Worker, `ambient-step-01-sources`) serves the
fixtures as four read-only MCP tools; `src/` is the worker (`ambient-step-01-worker`).

## Boundary rules

1. **Only the model port talks to a model.** Nothing outside `src/models/` imports a
   model client (`@earendil-works/pi-ai`, a provider SDK such as `groq-sdk`, `@anthropic-ai/sdk`
   or `openai`) or sends a request to a model provider.
   `scripts/check-architecture.sh` fails on any import that crosses this line, however it
   is written: a static import with either quote style, a dynamic `import()` or a `require()`.

## Running the check

```bash
bash scripts/check-architecture.sh
```
