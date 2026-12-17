# NOTES - step 17: The Matched Reference Benchmark

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | Matched benchmark: inputs/permissions match, coverage gap (revised after challenge) | Tier 1 ka input set exact (owner text + jo attachments Duet chat le sakta hai, try se tay; live integrations Tier 2), N chhota ho to not-enough-evidence. Conversion ek neutral public script, dono ke inputs par chalaya, dono variants report, one-sided variant headline mein nahi. Effort primary insaani (minutes per decision + corrections, median/min-max), scripted owner sirf workload control, alag table. Seen set (tuned on, saaf label) aur fresh holdout (PROTOCOL ke baad, doosre ke likhe, ek baar); headline sirf fresh par. Drift: canary scenarios, interleaved runs, stability-unverified label. Judge swap table: disagree = inconclusive (score nahi), human tie-break ek sample par, 20% par judge band. Permission matrix PROTOCOL mein, permission models barabar nahi, farq finding. Gap cell khali + wajah enum + evidence pointer, humari taraf ke gap bhi. Vendor doc se cell kabhi nahi | Me | Identical-input comparison sirf utni cheezon par mumkin hai jitni common hain; tuned fixtures par jeetna asaan hai; judge ka position bias score mein na ghuse | Duet attachment formats, stand-in owner, holdout writer, canary list, ToS |

## Results