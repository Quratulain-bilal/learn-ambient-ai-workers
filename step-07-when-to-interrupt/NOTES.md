# NOTES - step 07: When to Interrupt

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Interruption rule | (a) one rule for all duties; (b) urgent-only; (c) per-duty rules on one shared tier set | Me | Per-duty triggers, one shared tier set (interrupt now / wait for brief / never mention / break quiet hours); the tier is decided by code, never the model; quiet hours can be broken only by the payroll-fail rail in `src/money/`; source-down and data-trust flags interrupt the same day, 07:00-22:00. Missing a material event costs more than noise, but a daily cap could go silent on the worst day, so no cap. The quiet-day definition in the answer key must say "nothing material **and no source down**" | If owners report too much tier-1 noise the threshold constant changes, not the tier set. The open numbers: the cut-off-risk threshold, and when a held tier-2 item that worsens before the brief becomes tier-1 |

Pass rule on top of the floors: precision and recall at least 90% on the key's "interrupt now" list; the reference day has exactly two notifications on one task (2/2); quiet days have 0 notifications and 0 tasks; a missed tier-1 item (a payroll-breaking event with no notification) is a critical defect, so that class is held at 100% recall, not 90%.

## Results
