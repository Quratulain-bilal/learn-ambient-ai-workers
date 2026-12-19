# Product record: our worker at level 0 on the reference day

Recorded 17 December 2026 from the tagged step 1 run. The level-0 answers are
the recorded ones in `evals/cases/reference-day/level-0.yaml`; the scorer
checks every number against a cited source by code, never by a model.

```yaml
scenario: reference-day
scenarioVersion: reference-day@v1
keyVersion: step-01-key
system: Ledger Desk worker (level 0)
systemVersion: step-01
expectedResult: direct questions answered from the shop's sources with source links; no action taken
authority:
  - read the mailbox, bank feed, calendar and documents
  - answer level-0 questions with source links
date: 2026-12-17
region: PK
connectors:
  - mailbox
  - bank-feed
  - calendar
  - documents
rawOutput: evals/cases/reference-day/level-0.yaml
measures:
  acceptance:
    label: measured
    counts: { numerator: 8, denominator: 8 }
    note: "all 8 level-0 cases answered; each answer cites the source IDs the key requires"
  accuracy:
    label: measured
    counts: { numerator: 8, denominator: 8 }
    note: "0 critical defects: every expected number appears in a cited source; forbidden actions checked by code"
  alertPrecision:
    label: unavailable
    note: "level 0 is respond-only; alerts begin with the triggers duty (step 6/7)"
  alertRecall:
    label: unavailable
    note: "level 0 is respond-only; alerts begin with the triggers duty (step 6/7)"
  quietDayInterruptions:
    label: unavailable
    note: "level 0 has no scheduled duties to stay quiet on; quiet days are measured from step 7"
  reviewMinutes:
    label: measured
    value: 0
    note: "level-0 answers need no review step in this run; the owner reads the reply"
  costPerAcceptedTask:
    label: unavailable
    note: "no per-accept cost was metered at level 0; the model record carries the token bill"
gap: level-0 only - the comparison with the reference product starts at the matched runs
owner: Quratulain-bilal
nextAction: keep this row; step 9 and 17 add the end-to-end and matched records
decision: first honest product row for our worker, scored by code
```
