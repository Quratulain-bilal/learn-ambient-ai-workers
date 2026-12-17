# NOTES - step 15: The Provider Switch

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Provider switch: checkpoint, no provider, prohibited (revised after challenge) | Checkpoint = sirf code-verified IDs/values (option ID, source ID, amount, date, supplier ID), A ka claim-text nahi, label sirf audit ke liye, B source IDs se dobara nikaale. Approved draft par B ko kaam nahi (send model-free); pending approval switch par stale + naya draft + naya approval, intended aur item enum. Task record pehle likho (blocked, reason enum), phir event consume; resume task record se, idempotency key. Provider-missing = data-trust/source-down class. Prohibited: allowed-list check adapter constructor se pehle; port-boundary counters refused_before_build/requests_built; intent-before-send; ek fetch path. BYOK demo keys vault fixture mein, dono directions ka wall test + crafted key. Pairs: 4 directed (2 duties x 2), prohibited run mein B pehle A ke taur par chale | Me | Approval exact content par hai, task par nahi; label rail nahi; send ke baad log se pehle fail ka case intent se khatam | Step-04 options ka structure, event lease behaviour, fetch-wrapper lint, vault prefix shape, approval-send order |

## Results