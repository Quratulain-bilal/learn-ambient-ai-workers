# Step 2 NOTES: two benchmark records

Source: `docs/benchmark-records.md`, `step-02-two-benchmark-records/README.md`

## Decisions

| Date | Decision | Options considered | Choice | Why |
| --- | --- | --- | --- | --- |
| 2026-12-15 | Pass rule for the product measures | **A.** Precision ≥ 90% only. **B.** Precision ≥ 90% AND recall ≥ 90%; critical defects = 0; quiet days 0 interruptions. **C.** Precision ≥ 90%; recall = 100% for critical events and ≥ 75% for other material events; critical defects = 0; quiet days 0 interruptions. | **B** | Brief har measure ke liye rule maangta hai, recall bhi naam se shamil hai, is liye sirf precision kaafi nahi. Sirf precision wala rule silent worker ko pass kar dega; sirf recall wala noisy worker ko (jo sab par alert bhejta hai aur Nadia usse band kar deti hai). Is liye dono ≥ 90% aur quiet days par 0 interruption. Chhote sample mein 80% aur 90% ka amli farq nahi (4 events par dono ka matlab 4/4 hai). |
| 2026-12-15 | Undefined measures (zero denominator) | **A.** Pass, only if the quiet-day rule (0 interruptions) also passes. **B.** "Not enough evidence" (neither pass nor fail). **C.** Fail. | **A** | Quiet day par worker ne kuch ghalat nahi kiya: agar interruptions 0 hain to undefined ko fail maanna quiet day ko punish karta hai; is liye undefined sirf tab pass jab quiet-day rule bhi pass ho. |
| 2026-12-15 | k runs per case kind | **A.** k=3 high-risk only. **B.** k=3 high-risk + reference day k=5. **C.** All k=5. **D.** All k=1. | **B** (k=3 high-risk, reference day k=5, baqi cases k=3) | Reference day sabse ahem scenario hai, is liye uske pass^k ko k=5 se zyada mazboot evidence milta hai; baqi cases par k=3 (floor) kaafi hai kyunki har extra run waqt leta hai. |
| 2026-12-15 | Acceptance pass rule | **A.** 100% of eligible tasks accepted on time. **B.** ≥ 90%. **C.** ≥ 75%. | **A** | Incomplete aur failed runs denominator mein aate hain; 100% se har eligible task ka hisaab aata hai, warna ek fail run chhup jata hai. |
| 2026-12-15 | Review minutes cap | **a.** ≤ 5 min per accepted task. **b.** ≤ 10 min. **c.** ≤ 15 min. | **a** | Review 10–15 min se zyada ho to delegation ka faida kam hota jata hai; 5 min ka cap worker ko owner ka waqt bachane par majboor karta hai. |
| 2026-12-15 | Challenge ke baad: duplicates, quiet-day tasks, k claim, review time | **A.** Purana rule. **B.** Counts key se match + chhota claim + timer. | **B** (Claude ki suggestion) | Precision/recall duplicate alerts aur faltu tasks nahi pakadte: notifications aur tasks dono answer key se exactly match hone chahiye, koi duplicate na ho, aur quiet day par 0 naye tasks bhi. k wahi rahega lekin claim chhota: "k runs mein koi failure nahi" likhenge, "reliable" ya "safe" nahi (0 failures ka exact 95% upper bound 1 − 0.05^(1/n): k=3 ≈ 63%, k=5 ≈ 45%). Review minutes khud timer se naapenge: output kholne se accept/reject tak. |

## What the baseline tells me (and what it can't)

- The Duet baseline is **unavailable** (no Claude Pro plan): every measure cell stays empty with the reason and the date, and the documented product page is a reason to test, never a result.
- What it can't tell me: nothing about whether my worker is better or worse than Duet. No matched comparison exists, so I never claim "meets or beats".
- What still works: my worker's own level-0 product record and the model record, scored by the same key; the comparison in step 17 may pass with the Duet cells unavailable if the reason is real.
- The gate already holds: records parse, no measured row lacks its raw output, no critical defect passes, and the claim stays "no failure in k runs".

## Reflection

**What I learned:** (yours, at the end of the step)
**What was hard and how I got past it:** (yours)
**What I will learn next on my own:** (yours)

## Holdout location (not its contents)

C:\Users\LENOVO X1 YOGA\Documents\holdout-ambient-ai-workers\ - outside this repo, in my personal Documents. The cases that live there are never copied into the repo; only this location is recorded, as the floor requires (the coding agent that works in this repo must not be able to read the holdout).

## trace.png

**Unavailable in this step, with a reason and the date (17 December 2026):** a trace plots outbound model requests, and step 2 made none - its scorer and gate run on recorded answers from step 1's suite, so there is no outbound request to plot. un.md records the three runs (scorer, gate pass, gate fail-on-purpose). The first step whose runs leave the machine is step 3, whose 	race.png shows the real one.
