# Run evidence - step 02

One real run of this step's own tools, from the step folder. There was no live
model run to record in step 2: the model benchmark had no records yet (the
catalog and the model port arrive in step 3), and the reference product's
baseline is the "unavailable" record in `benchmarks/product/`. Every figure
below is the tool's own output on 2026-12-16 (UTC).

## Run 1 - the scorer

`npm run score` (`scripts/score-cli.ts`)

| Field | Value |
| --- | --- |
| What it does | Reads the benchmark records and renders `benchmarks/README.md` |
| Output | `wrote benchmarks/README.md (1 product, 0 model records)` |
| Product records | 1 (`benchmarks/product/2026-12-14-reference-day.md`, Duet baseline: unavailable with reason) |
| Model records | 0 (none exist until step 3 starts the model benchmark) |
| Exit | 0 |

## Run 2 - the gate

`npm run gate` (`scripts/gate.ts`)

| Field | Value |
| --- | --- |
| What it does | Checks every record against the frozen floors (`evals/floors.yaml`) |
| Output | `GATE PASSED` |
| Exit | 0 |

The gate also has a run where it fails on purpose (a record below a floor),
kept as CI evidence; this run is the passing one.

## Run 3 - the gate failing on purpose

`npm run gate` with one record deliberately broken (a measure labelled
`measured` with no raw output), then restored:

| Field | Value |
| --- | --- |
| Broken record | `benchmarks/product/2026-12-14-reference-day.md` (acceptance relabelled `measured` without its raw output) |
| Output | `GATE FAILED` - `"a measure labelled measured needs the raw output or a link to it"` |
| Exit | non-zero |
| After restoring the record | `GATE PASSED` |

The CI workflow (`.github/workflows/step-02-ci.yml`) runs install, typecheck,
tests and the gate for this step; the failing-on-purpose run is the local run
above until CI executes it on a push.

## Reading this file

`trace.png` is not here: a trace needs outbound model requests to plot, and
step 2 recorded none (no live model run happened in this step). It belongs to
the first step whose runs leave the machine - step 3's `trace.png` shows the
real one.
