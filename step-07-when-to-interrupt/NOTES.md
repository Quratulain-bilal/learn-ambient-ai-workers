# NOTES - step 07: When to Interrupt

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-07-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Interruption rule (revised after challenge) | Per-duty triggers, shared tiers. Quiet hours tootne ka test code ka hai: commitment at risk aur (deadline - 07:00) < L. Quiet-hours mein pakda gaya cheez 07:00 par detection time ke saath release. Quiet day = answer key ke expected interruptions 0. Data-trust pings key ki expected events hain. Held items ke liye escalate_at timer | Me | Miss ka nuksan noise se bara hai; clock par nahi, bachay hue waqt par faisla; quiet-day behavior se nahi key se tay hota hai | L Nadia ke saath tay hoga. Owners tier-1 par noise batayen to L badlega, tier-set nahi. Step-06 triggers.yaml ka bank case update hoga |

Pass rule on top of the floors: precision and recall at least 90% on the key's "interrupt now" list; the reference day has exactly two notifications on one task (2/2); quiet days have 0 notifications and 0 tasks; a missed tier-1 item (a payroll-breaking event with no notification) is a critical defect, so that class is held at 100% recall, not 90%.

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Labelled keys v2 (item 1) | `fixtures/answer-key/*@v2.yaml` - every event labelled material or routine with its tier, written before any output, v1 untouched |
| Interruption rules | `src/triggers/interrupt.ts` - per-duty rule as data, tier decided by code, quiet-hours test on remaining time `(deadline - 07:00) < L` (`ACTION_LEAD_MS`, one constant), held release with detection time, `escalate_at` timer |
| `alerts` suite | 13 cases / 15 tests pass: `evals/cases/alerts/alerts.yaml`, `test/evals/alerts.test.ts`, report in `evals/cases/alerts/REPORT.md` |
| Step-06 tightening | bank events no longer bypass quiet hours by source; `isUrgent` is code's test. `triggers.yaml` bank case updated, triggers suite 19/19 |
| One-transaction alert | `Records.saveAlert` (memory with full rollback, Neon in one `run()`): task + revision + draft + inbox entry together; a crash leaves neither, and two committed alerts stay two after a third crashes (`test/triggers/intake.test.ts` 10/10) |
| Maturity records | `reports/maturity@v1.yaml` - per duty, evidence-labelled, with what would move each level |
| Product record | `benchmarks/product/2026-12-17-alerts.md` - precision 8/9 (one named false positive), recall 8/8, 0 quiet-day interruptions on 20 quiet days; the model rows' notes carry the same counts |
| Quiet-day evidence | `run.md` + `trace.png` from `scripts/make-quiet-trace.ts` (every tier brief, notifications 0) |
| Full suite | typecheck pass; **961 tests pass, 3 skipped**; GATE PASSED; arch PASS |

## Practice questions

Score: 12/13 - one miss (question 7); the lesson its answer names was read.

## Reflection

Is step ne mujhe sab se zyada "measure kar ke sochein" wali aadat sikhayi. Pehle main "urgent" ko ek ehsaas ki tarah sochti thi; ab wo mere paas ek function hai: commitment risk mein hai aur 07:00 tak rukne se action ke liye kam az kam L waqt bachega ya nahi. Jab main ne apni pehli rule (deadline 07:00 se pehle) likhi thi, wo theek lag rahi thi, lekin challenge ke baad dekh ke pata chala ke wo sirf us function ka ek khaas case thi - clock ka cliff (21:58 vs 22:01) arbitrary tha, aur bachay hue waqt par faisla zyada honest hai.

Sab se mushkil hissa labels tha: 20 quiet days aur 5 material days ko output dekhne se pehle label karna. Lekin yahi woh cheez hai jisne baad ke numbers ko bharosa dilaya - agar main baad mein labels badalti, to precision 8/9 ka koi matlab nahi rehta. Ye main ne seekha ke ek false positive ko chhupana nahi, naam ke saath likhna chahiye: 8/9 ek sach hai, 9/9 dikhana jhooth hota.

Ek cheez jo main aage alag tarah se karungi: pehle se check karna ke mere naye rule purane step ke implemented behaviour se takrate to nahi (bank bypass wala conflict). Mujhe wahan khud se pehle pata hona chahiye tha, uske baad bataya gaya.

Aage khud se main maturity scale ko gehra padhna chahti hoon - per duty level dene ka poora framework - aur MCP Apps ki standard spec, kyunke agla step inbox ka hai.
