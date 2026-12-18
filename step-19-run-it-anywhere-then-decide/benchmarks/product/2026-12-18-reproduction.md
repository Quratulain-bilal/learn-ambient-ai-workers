# Product record: the classmate's reproduction

Recorded 18 December 2026. Zubaisha ran the step from the fork alone, on her
own clone and account. This is a suite-level reproduction, not a matched
product comparison: the measures below are the ones a reproduction can
produce, and the interaction measures are marked unavailable with the reason.

```yaml
record: product-benchmark
scenario: classmate-reproduction
scenarioVersion: run-it@v1
keyVersion: reference-day@v2
system: Ledger Desk worker (step-19 fork, cloned by Zubaisha)
systemVersion: step-19
expectedResult: a classmate reproduces the step from the fork alone
authority:
  - read the synthetic sources
  - run the tests; nothing sent, nothing paid
date: 2026-12-18
region: PK
plan: her own Cloudflare and Neon accounts
versions: {}
connectors:
  - none (the suites are code-scored, no provider key)
rawOutput: reports/reproduction@v1.yaml
measures:
  acceptance:
    label: measured
    value: "the commands she ran all pass: npm install, typecheck, vitest, gate"
    by: Zubaisha
  accuracy:
    label: measured
    value: "121 of 124 suites match; 0 failed (1214 passed, 3 skipped)"
    by: Zubaisha
  alertPrecision:
    label: unavailable
    note: "not an interaction run: no alerts or owner sessions in a suite reproduction"
  alertRecall:
    label: unavailable
    note: "same reason"
  quietDayInterruptions:
    label: unavailable
    note: "same reason"
  reviewMinutes:
    label: unavailable
    note: "not timed by her, so no number is claimed"
  costPerAcceptedTask:
    label: unavailable
    note: "her own account; no cost recorded"
  crossTenant:
    label: measured
    value: "included in her full-suite run and passing"
    by: Zubaisha
gap: a deployment in her own account and the live hosted/BYOK modes were not part of the reproduction
owner: Quratulain-bilal
nextAction: keep the live modes documented in RUN-IT.md and evals/report.md; re-run the reproduction after any suite changes
decision: accepted as measured evidence - the step runs from the fork alone
```

Her own words and the raw commands are kept in `reports/reproduction@v1.yaml`.
