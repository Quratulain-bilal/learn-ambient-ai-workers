# NOTES - step 16: Many Models and the League

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | Routes: promotion rule, restore rule (revised after challenge) | Class label holdout se (ground truth), har class ka minimum (payment/payroll 10, baaqi 5), chhoti class ke wins faisle mein nahi losses hamesha. Routing class code se, classifier sirf escalate, unknown = sakht, escalation cap ke baad code-only. pass^k per-case; payment/payroll losses 0; baaqi losses < wins aur <= 10% N. Cost farq max(15%, noise band). Shadow customer ki allowed list ke andar, consent alag flag, synthetic week alag ginti, promote per-customer. Re-promotion naya league run + cooldown (14d), soft triggers do consecutive windows, hard triggers foran. Gates: critical defects 0 of N; pass^k; per-class; qualification floor. Min 30 holdout cases warna incumbent | Me | Asymmetry: nuqsan hamesha ginta hai, faida nahi; classifier sirf sakht taraf; shadow zero-bytes rule todta nahi | Holdout source, class fields, consent shape, thresholds pilot se |

## Results