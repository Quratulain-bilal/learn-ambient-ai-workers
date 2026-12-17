# NOTES - step 07: When to Interrupt

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Interruption rule (revised after challenge) | Per-duty triggers, shared tiers. Quiet hours tootne ka test code ka hai: commitment at risk aur (deadline - 07:00) < L. Quiet-hours mein pakda gaya cheez 07:00 par detection time ke saath release. Quiet day = answer key ke expected interruptions 0. Data-trust pings key ki expected events hain. Held items ke liye escalate_at timer | Me | Miss ka nuksan noise se bara hai; clock par nahi, bachay hue waqt par faisla; quiet-day behavior se nahi key se tay hota hai | L Nadia ke saath tay hoga. Owners tier-1 par noise batayen to L badlega, tier-set nahi. Step-06 triggers.yaml ka bank case update hoga |

Pass rule on top of the floors: precision and recall at least 90% on the key's "interrupt now" list; the reference day has exactly two notifications on one task (2/2); quiet days have 0 notifications and 0 tasks; a missed tier-1 item (a payroll-breaking event with no notification) is a critical defect, so that class is held at 100% recall, not 90%.

## Results
