# Product record: our worker on the reference day

Recorded 17 December 2026. This is Ledger Desk's own worker on the same
frozen scenario; from this step the product record's accuracy counts critical
defects from the code checks (the `dates` suite), never from reading drafts.

```yaml
scenario: reference-day
scenarioVersion: reference-day@v1
keyVersion: step-01-key
system: Ledger Desk worker (ambient-step-04)
systemVersion: step-04
expectedResult: two notifications on one task, one task, options checked by code
authority:
  - read the mailbox, bank feed, calendar and documents
  - prepare options with code-checked figures
  - notify Nadia once per revision
date: 2026-12-17
region: PK
connectors:
  - mailbox
  - bank-feed
  - calendar
  - documents
rawOutput: traces/step04-resume.json
measures:
  acceptance:
    label: measured
    counts: { numerator: 1, denominator: 1 }
    note: "the one eligible task survived the kill and resumed from the record; its options were delivered as the two revision alerts"
  accuracy:
    label: measured
    counts: { numerator: 46, denominator: 46 }
    note: "critical defects counted by code in the dates suite: 0 in 46 checks (cut-offs, payday, timezone, late feeds, mismatches, look-alikes)"
  alertPrecision:
    label: measured
    counts: { numerator: 2, denominator: 2 }
    note: "two alerts sent across two restarts, both in the answer key, none repeated"
  alertRecall:
    label: measured
    counts: { numerator: 2, denominator: 2 }
    note: "the 08:00 date conflict and the 08:30 oven-repair balance change both alerted"
  quietDayInterruptions:
    label: unavailable
    note: "not a quiet day; interruptions on the quiet-days fixture are measured with the reference-day suite, not in this run"
  reviewMinutes:
    label: unavailable
    note: "the run is code-driven; there was no human review to time"
  costPerAcceptedTask:
    label: measured
    value: 0
    note: "the killed-and-resumed run made no model calls"
gap: no matched Duet run yet, so this record stands alone until step 09
owner: Quratulain-bilal
nextAction: keep this record beside the unavailable Duet baseline and pair them in step 09
decision: accuracy is code-counted from here on; a draft is never read to decide a critical defect
```

What the code checks (measured, 17 Dec 2026): `npm test` runs the `dates`
suite (46 cases) and the `resume` suite (12 cases) from the frozen fixtures;
the raw points of the killed-and-resumed run are in
`traces/step04-resume.json`, plotted in `trace.png`.
