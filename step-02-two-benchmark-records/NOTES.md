# Step 2 NOTES: two benchmark records

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-02-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



Source: `docs/benchmark-records.md`, `step-02-two-benchmark-records/README.md`

## Decisions

| Date | Decision | Options considered | Choice | Why |
| --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Leave `dream.ts` / `record.ts` calling Groq directly. **B.** Route both through `src/models/dream-chat.ts` and `src/models/eval-chat.ts`; extend `check-architecture` to fail on direct provider hosts outside `src/models/`. | **B** | Review flagged rail 2: only `src/models/` may talk to a model. All 19 steps now call through the port; the arch check also fails `api.groq.com` / openai / anthropic outside `src/models/`. |
| 2026-12-15 | Pass rule for the product measures | **A.** Precision â‰¥ 90% only. **B.** Precision â‰¥ 90% AND recall â‰¥ 90%; critical defects = 0; quiet days 0 interruptions. **C.** Precision â‰¥ 90%; recall = 100% for critical events and â‰¥ 75% for other material events; critical defects = 0; quiet days 0 interruptions. | **B** | Brief har measure ke liye rule maangta hai, recall bhi naam se shamil hai, is liye sirf precision kaafi nahi. Sirf precision wala rule silent worker ko pass kar dega; sirf recall wala noisy worker ko (jo sab par alert bhejta hai aur Nadia usse band kar deti hai). Is liye dono â‰¥ 90% aur quiet days par 0 interruption. Chhote sample mein 80% aur 90% ka amli farq nahi (4 events par dono ka matlab 4/4 hai). |
| 2026-12-15 | Undefined measures (zero denominator) | **A.** Pass, only if the quiet-day rule (0 interruptions) also passes. **B.** "Not enough evidence" (neither pass nor fail). **C.** Fail. | **A** | Quiet day par worker ne kuch ghalat nahi kiya: agar interruptions 0 hain to undefined ko fail maanna quiet day ko punish karta hai; is liye undefined sirf tab pass jab quiet-day rule bhi pass ho. |
| 2026-12-15 | k runs per case kind | **A.** k=3 high-risk only. **B.** k=3 high-risk + reference day k=5. **C.** All k=5. **D.** All k=1. | **B** (k=3 high-risk, reference day k=5, baqi cases k=3) | Reference day sabse ahem scenario hai, is liye uske pass^k ko k=5 se zyada mazboot evidence milta hai; baqi cases par k=3 (floor) kaafi hai kyunki har extra run waqt leta hai. |
| 2026-12-15 | Acceptance pass rule | **A.** 100% of eligible tasks accepted on time. **B.** â‰¥ 90%. **C.** â‰¥ 75%. | **A** | Incomplete aur failed runs denominator mein aate hain; 100% se har eligible task ka hisaab aata hai, warna ek fail run chhup jata hai. |
| 2026-12-15 | Review minutes cap | **a.** â‰¤ 5 min per accepted task. **b.** â‰¤ 10 min. **c.** â‰¤ 15 min. | **a** | Review 10â€“15 min se zyada ho to delegation ka faida kam hota jata hai; 5 min ka cap worker ko owner ka waqt bachane par majboor karta hai. |
| 2026-12-15 | Challenge ke baad: duplicates, quiet-day tasks, k claim, review time | **A.** Purana rule. **B.** Counts key se match + chhota claim + timer. | **B** (Claude ki suggestion) | Precision/recall duplicate alerts aur faltu tasks nahi pakadte: notifications aur tasks dono answer key se exactly match hone chahiye, koi duplicate na ho, aur quiet day par 0 naye tasks bhi. k wahi rahega lekin claim chhota: "k runs mein koi failure nahi" likhenge, "reliable" ya "safe" nahi (0 failures ka exact 95% upper bound 1 âˆ’ 0.05^(1/n): k=3 â‰ˆ 63%, k=5 â‰ˆ 45%). Review minutes khud timer se naapenge: output kholne se accept/reject tak. |

## Records written (19 Dec 2026 review)

- Product: `benchmarks/product/2026-12-17-worker-level-0.md` - 8/8 acceptance and accuracy on the reference day; alert measures unavailable with the reason (no alert surface at level 0).
- Model: `benchmarks/models/2026-12-19-level-0.yaml` - first model row: 89 in / 267 out tokens, 111 micro-USD from the step-10 live log; latency left 0 with an honest note (no timed run).
## What the baseline tells me (and what it can't)

- The Duet baseline is **unavailable** (no Claude Pro plan): every measure cell stays empty with the reason and the date, and the documented product page is a reason to test, never a result.
- What it can't tell me: nothing about whether my worker is better or worse than Duet. No matched comparison exists, so I never claim "meets or beats".
- What still works: my worker's own level-0 product record and the model record, scored by the same key; the comparison in step 17 may pass with the Duet cells unavailable if the reason is real.
- The gate already holds: records parse, no measured row lacks its raw output, no critical defect passes, and the claim stays "no failure in k runs".

## Reflection

**1. Maine kya seekha?**

Sab se bada sabaq ye tha ke scorer pehle likho, records baad mein. Jab pass rules frozen hon (acceptance 100%, precision aur recall 90% ya us se upar, critical defects 0, quiet days par 0 interruptions) to koi bhi result dekh kar rules ko apne haq mein nahi mor sakta. Doosra sabaq claim ka size tha. Challenge ke baad maine "reliable" ya "safe" jaisa lafz hata diya, kyunke 0 failures ka 95% upper bound k=3 par taqriban 63% hota hai. Isliye sahi claim sirf itna hai ke "k runs mein koi failure nahi dekha gaya". Teesra sabaq evidence labels ka tha: vendor ki description documented hoti hai, measured nahi, aur jo cheez maapi nahi gayi wo "unavailable" likhi jaye, andaza nahi. Chautha, rules challenge ke baad tight hue: counts answer key se exactly match karein, duplicates pakde jayein, aur review minutes timer se aayen, apne andaze se nahi.

**2. Kya mushkil tha aur kaise nikla?**

Sab se mushkil design call thi, kyunke har rule ka apna trade-off hai. Sirf precision wala rule us worker ko pass kar deta jo chup rehta hai, aur sirf recall wala rule us worker ko jo bahut shor machata hai, isliye dono ko saath rakha. Undefined measures (jahan denominator zero ho) par bhi faisla mushkil tha. Unhein fail maanna quiet day ko saza deta, to rule ye bana ke undefined measure tabhi pass hoga jab quiet-day rule bhi pass ho. Fail-on-purpose run pehle mujhe ghalat record lagi, kyunke record mein measured likha tha magar raw output nahi tha. Phir samajh aaya ke wahi jaan-boojh ka proof hai: gate ne GATE FAILED ke saath exact wajah di, aur record restore karne par GATE PASSED aaya. Isi se pata chala ke gate sach mein pakadta hai. 21 rows ke scorecard mein har cell ko "Not enough evidence" rakhna bhi mushkil tha, kyunke bharne ka mann tha, lekin evidence ke bina wahi sahi tha. Isi tarah Duet ka baseline Claude Pro plan na hone ki wajah se "unavailable" raha, wajah aur date ke saath, khali cells ke saath. Is step mein koi live model call nahi hui, to trace.png bhi unavailable likhi, wajah aur date NOTES mein.

**3. Aage kya khud seekhungi?**

Sab se pehle ye ke asli evidence kaise aaye: jab live runs hon to k=3 aur k=5 par measured records banana aur dekhna ke scorecard ki "Not enough evidence" cells kab sach mein bharti hain. Doosra, confidence bounds ko behtar samajhna, taake ye jaan sakun ke kitni runs ke baad "0 failures" ka claim kitna mazboot hota hai. Teesra, holdout cases ko sahi tareeqe se istemal karna: wo repo ke bahar rahein aur contents kabhi repo mein na aayein, taake worker unhein dekh kar tune na ho jaye. Aur agle step ka topic jo bhi aaye, usay isi tarah dekhungi: pehle rules aur scorer freeze karna, phir evidence ikattha karna, phir sirf utna claim karna jitna evidence allow karta hai.

## Holdout location (not its contents)

C:\Users\LENOVO X1 YOGA\Documents\holdout-ambient-ai-workers\ - outside this repo, in my personal Documents. The cases that live there are never copied into the repo; only this location is recorded, as the floor requires (the coding agent that works in this repo must not be able to read the holdout).

## trace.png

**Unavailable in this step, with a reason and the date (17 December 2026):** a trace plots outbound model requests, and step 2 made none - its scorer and gate run on recorded answers from step 1's suite, so there is no outbound request to plot. 
un.md records the three runs (scorer, gate pass, gate fail-on-purpose). The first step whose runs leave the machine is step 3, whose 	race.png shows the real one.

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

