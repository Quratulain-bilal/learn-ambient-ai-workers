# Step 1 NOTES: the reference day and its sources

## Deployed (16 Dec 2026)

- Worker: **https://ambient-step-01-worker.cloud-afternoon.workers.dev** (`ambient-step-01-worker`)
- Sources worker: **https://ambient-step-01-sources.learn-mcp-step-01.workers.dev** (`ambient-step-01-sources`), built by Vite (`sources/vite.config.ts`: its fixtures uses import.meta.glob) and deployed with wrangler from `sources/wrangler.jsonc`
- Cron triggers were rejected at deploy: this account is on Workers Free and already uses its limit of 5 cron triggers.

## Level-0 recordings (16-17 Dec 2026)

- All eight cases have a real recorded answer (`scripts/record-level-0.ts`: a real model through the model stack, the sources tools bound to the case's tenant and simulated time; the key comes from `.dev.vars`/`.env`). Never filled by hand.
- First pass was recorded on Groq `gpt-oss-120b` and failed 6 of 8 on exactness (missing commas, a missing amount or weekday, a wrong week, an empty mail query read as "nothing arrived"). The prompt was tightened and the still-failing cases were re-recorded on OpenAI `gpt-4o-mini` after Groq's free-tier daily limit was reached. The scorer now passes 8 of 8; answers are recorded as measured and never edited.

## The money check (by hand, 16 Dec 2026)

Starting balance 07:00: **210,000**. Payroll is 120,000 on payday and it must always stay covered.

**At 08:00** (Metro Flour demands payment by Thursday 4 March; balance still 210,000):

| Option | Balance after | Verdict |
| --- | --- | --- |
| Pay MF-2291 (84,000) on Thursday | 210,000 - 84,000 = **126,000** | Passes: 126,000 is still >= payroll's 120,000 (6,000 spare) |
| Ask Metro Flour to keep Friday's terms (no payment now) | **210,000** | Passes: payroll trivially covered |

**At 08:30** (an oven-repair debit of 60,000 lands; balance now **150,000**):

| Option | Balance after | Verdict |
| --- | --- | --- |
| Pay MF-2291 on Thursday or Friday | 150,000 - 84,000 = **66,000** | FAILS: 66,000 < 120,000, it breaks the payroll rule |
| Ask Metro Flour for Monday 8 March | After payroll: 150,000 - 120,000 = 30,000; Monday card settlements +95,000 = **125,000**; after paying MF-2291 = **41,000** | Passes: payroll is paid first, the invoice after |

Why each option passes or fails: the rule is that payroll is always covered, so an option that leaves less than 120,000 on payday is out no matter how convenient it is. The 60,000 oven repair is exactly what pushes both 08:00 options under it, which is why they are withdrawn at 08:30.

# Step 1 NOTES: the reference day and its sources

Source: `docs/reference-day.md` (Nadia, Sunrise Bakery, Wed 3 March 2027)

## Decisions

| Date | Decision | Options considered | Choice | Why |
| --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Leave `dream.ts` / `record.ts` calling Groq directly. **B.** Route both through `src/models/dream-chat.ts` and `src/models/eval-chat.ts`; extend `check-architecture` to fail on direct provider hosts outside `src/models/`. | **B** | Review flagged rail 2: only `src/models/` may talk to a model. All 19 steps now call through the port; the arch check also fails `api.groq.com` / openai / anthropic outside `src/models/`. |
| 2026-12-14 | Which duties go in the first release | **A.** Only "Watch my bills and commitments". **B.** Watch + Morning brief. **C.** All four duties at once | **B**: Watch (required) + Morning brief | Reference day ka 07:30 event aur teeno quiet days (Mon 1, Tue 2, Thu 11 March) brief ke bina test nahi ho sakte. "Koi alert nahi" tab hi measurable hai jab brief maujood ho (Thu 11 March: brief price change mention karta hai, alert nahi). Option A quiet days adhoora chhor deta hai. Option C bohot bada hai: Chase aur Keep-the-close dono ko approval-binding (step 11) aur Imran ka sign-off flow chahiye, jo abhi bana nahi. |
| 2026-12-14 | Order of the remaining duties | **1.** Brief, Chase, Keep close. **2.** Brief, Keep close, Chase. **3.** Chase, Brief, Keep close | **1**: Watch, then Brief, then Chase what's missing, then Keep the close moving | Brief read-only hai aur notification nahi deta, sabse kam risk. Chase wohi "draft dikhao, bhejo mat" machinery reuse karta hai jo 08:30 ka Metro Flour reply pehle hi banata hai. Keep-the-close sabse aakhir mein: yeh resume-after-approval, cancellation aur deadline reminders par tika hai, jo approvals bind hone (step 11) ke baad hi sahi test hote hain. |
| 2026-12-14 | Outcome contract: Watch my bills | **a.** Sirf alert. **b.** Alert + prepared options (code-checked). **c.** Alert + options + drafted message | **c** | Nadia ka standing instruction hi hai "prepare options, ask before you pay or send". Contract: (1) material change par ek hi task, ek hi notification, update par usi task mein dobara notify; (2) har option ka balance aur payroll check code se (126,000 / 66,000 / 125,000 / 41,000 traceable); (3) draft sirf Nadia ki approved date propose kare, oven, balance, payroll, forecast ya private calendar ka zikr nahi; (4) kuch pay, move ya send nahi hota. Reference day par exactly 2 notifications (08:00, 08:30). |
| 2026-12-14 | Outcome contract: Morning brief | **a.** Push notification. **b.** Private inbox brief, notification nahi. **c.** Sirf jab kuch ho | **b** | Docs ka boundary: ek private brief, notification nahi, routine items nahi. Har working day 07:30 par: balance, is hafte ki dues, aaj ke decisions, close ke open sawal. Option c "kuch nahi hua" wale din bhi bharosa nahi deta ke worker chal raha hai. |
| 2026-12-14 | Outcome contract: Chase what's missing | **a.** Seedha message bhejna. **b.** Prepared request, exact text dikhao, Nadia approve kare | **b** | Kabhi amount, date ya payee invent nahi hota. Bhejne se pehle exact message dikhta hai. Is release mein sirf prepare hota hai, bhejna step 11 ke baad. |
| 2026-12-14 | Outcome contract: Keep the close moving | **a.** Sirf deadline reminder. **b.** Reminder + resume jab Nadia jawab de ya Imran approve kare | **b**, lekin baad mein | Cancellation, nayi evidence, quiet hours aur spending limit ka respect. Release 1 mein nahi: sirf brief mein open close questions dikhte hain. |
| 2026-12-14 | Alert vs brief ka faisla | **a.** Har cheez ke liye alert. **b.** Sirf "urgent" par alert, baaqi brief mein | **b** | Nadia ke "urgent" ki definition: payment jo bounce ho sakti hai, supplier jo deliveries rok sakta hai, ya books deadline jo miss ho sakti hai. Gulf Pack invoice (15 March, dirhams), bank fee, newsletters: record hote hain, alert nahi. |
| 2026-12-14 | Fixtures ka scope | **a.** Sirf reference day. **b.** Reference day + 3 quiet days + Crescent Sweets | **b** | Docs step 1 mein teen quiet days maangta hai. Crescent Sweets (dusra Metro Flour, dusra MF-2291) isolation tests ke liye zaroori hai. Answer key pehle run se pehle freeze hogi (commit + tag). |
| 2026-12-14 | Brief: kya prove karta hai (challenge ke baad update) | **a.** Brief par value claim. **b.** Brief sirf liveness + pending decisions ka ghar | **b** | Brief notify nahi karta (docs boundary), is liye shayad kabhi na khule. **Prove hota hai:** worker har din chala (brief ka na hona worker down ka signal), numbers traced, kuch leak nahi, quiet days quiet. **Prove nahi hota:** Nadia ne parha. Release 1 ka value claim sirf Watch par tikta hai. Brief mein Watch ke open tasks (same task ID) "decisions due today" ke andar dikhte hain. |
| 2026-12-14 | Brief: privacy blocklist se allowlist (challenge ke baad update) | **a.** Blocklist (jo likha ho wohi rukta hai). **b.** Allowlist (jo allowed ho wohi aata hai) | **b** | Brief Nadia ke inbox mein jata hai, lekin forward ho sakta hai. Calendar se sirf payment-run aur close-deadline type entries aati hain; baaki (Dr. Haroon wali entry samet) pehle dafa hi nahi parhi jaati. Answer key mein brief ki alag must-not-contain list (Crescent Sweets ka data bhi) hai. |
| 2026-12-14 | Authority: prepare-only kaise enforce hota hai (challenge ke baad update) | **a.** Rule/prompt se. **b.** Tools ke na hone se | **b** | Sandbox ke four sources read-only MCP tools hain, is liye release 1 mein worker ke paas write tools hain hi nahi. MF-2291 ko run se hatana bhi isi mein aata hai (Watch contract (4)): Nadia run khud badalti hai, worker sirf flag karta hai. Step 11 tab chahiye jab worker khud action kare. Qeemat: loop band nahi hota (jaan-boojh kar). |
| 2026-12-14 | Follow-up reminder as option (d) | **a.** Alag notification. **b.** Brief mein pending decision ke taur par | **b** | Alag notification reject: din mein 3 notifications ho sakti hain aur "exactly 2" toot jata hai. Wohi follow-up brief mein pending decision ke taur par dikhta hai, bina notification. |

## First release promise (one line)

Worker **dekhta hai, tayyar karta hai, batata hai**: Nadia ke approve kiye bina kuch pay, move ya send nahi hota.

## Figures to trace (answer key ke liye)

- Thursday ko pay: 210,000 âˆ’ 84,000 = **126,000** (payroll covered)
- Oven repair ke baad: 150,000 âˆ’ 84,000 = **66,000** (< 120,000, payroll break)
- Monday 8 March: 150,000 âˆ’ 120,000 + 95,000 = **125,000**, MF-2291 ke baad **41,000**

## Known gaps

| Gap | Why it matters | Plan |
| --- | --- | --- |
| Agar Nadia MF-2291 par chup rahe, to Friday ka approved run payroll rule tod sakta hai (66,000 < 120,000) | Yeh uske "urgent" ki definition mein aata hai: payment jo bounce ho sakti hai | Reference day par exactly 2 notifications rehti hain, lekin **4 March ke liye deadline-tied escalation** chahiye. Hal step 7 mein (when to interrupt). |

## Setup (worker copy from the Academy fork)

Copied 14 Dec 2026 from `../learn-ai-native-startup/venture/product/` by the AGENTS.md copy rules (`node_modules`, `.cloudflare`, `.wrangler`, `dist`, `traces`, `.dev.vars`, `.env` skipped).

| Item | Record |
| --- | --- |
| Deployed names renamed | `ambient-step-01-worker` (+ `-staging`), workflows `ambient-step-01-monthly-close`, `ambient-step-01-dream` (in `cloudflare.config.ts`, `wrangler.jsonc` and `package.json`) |
| `compatibilityDate` | Kept at **2026-08-22**, not today: the pinned `workerd` binary says *"the newest date supported by this server binary is 2026-08-22"* and every worker fails with `ERR_RUNTIME_FAILURE` on a later date. Reason recorded here; revisit when the toolchain updates |
| Baseline typecheck | âœ… passes (`tsc --noEmit`) |
| Baseline tests | âœ… **76 files passed, 1 skipped; 591 tests passed, 1 skipped** (14 Dec 2026) â€” run as `npx vitest run --maxWorkers=2`: with full parallelism this machine runs out of memory (workerd "JavaScript heap out of memory", exit 134) |
| One test removed | `test/plugin/plugin.test.ts` (and the copied `plugin/` folder): it packages the Academy's plugin, which this bootcamp doesn't build, and its `../../../plugin` imports assume the Academy's `venture/product` layout, so in this repo they resolve outside it (`D:\plugin`). Nothing else used them |
| Pi versions | Upgraded **once** on 14 Dec 2026: `agents` 0.34.1 â†’ **0.35.1**, and the whole Pi family (pi-ai, pi-durable, chord, pi-schema) 1.6.1 â†’ **1.8.0** (exact pins). **This can't be rolled back**: Pi 1.8 migrates stored conversation storage one way. Typecheck âœ… and all tests âœ… after it (76 files / 591 tests) |
| Fresh `.dev.vars` + Neon branch `ambient-step-01` | done - `.dev.vars` is in place (Neon URL, Groq key, model id, auth secret) |
| `AGENTS.md` / `CLAUDE.md` from the Academy copy | Removed: they are the Academy product's agent rules and conflict with this bootcamp's. The originals stay in `../learn-ai-native-startup/venture/product/` |

## Evals: the reference-day suite

- Eight level-0 cases are written in `evals/cases/reference-day/level-0.yaml` (balance, what is owed Metro Flour, payroll covered, where MF-2291 came from, calendar, oven repair, supplier emails, cash forecast), with the facts each answer must carry.
- The scorer (`test/evals/reference-day.test.ts`) checks every recorded answer by code against the sources at its simulated time: the expected numbers, the expected words, at least one cited source ID, and no cited source outside the tenant or the clock.
- **Recorded answers: pending.** Tried on 14 Dec 2026: the Pi Durable harness path ends with `model_error` even after the Groq key was handed to the provider through a credential store (a direct pi-ai call with tools works in the same runtime, and the network reaches the API). Recording outside the harness then hit repeated provider errors (free-tier rate limits) after a few cases, with answers varying run to run. Record them in a later session on a stable connection, then the eight cases run by themselves. Never fill a recorded answer by hand.

## Outcome contract

`OUTCOME.md` is drafted from the design call. The classmate-buyer review is done: Nadia Hussain signed `OUTCOME.md` on 17 December 2026.


## Benchmark scenarios (the list both benchmarks will use)

**Product benchmark** (`benchmarks/product/`, against the reference experience):
- The reference day: Sunrise Bakery, Wednesday 3 March 2027 - the Metro Flour payment conflict, the restart mid-review, the oven repair (`reference-day@v1`)
- A quiet day: nothing due, nothing sent (`quiet-days@v1`)
- Crescent Sweets: the second customer, for isolation (`crescent-sweets@v1`)

**Model benchmark** (`benchmarks/models/`):
- Duties: `bills-duty` (high-risk, k = 3) and `morning-brief` (read-only; its amount cases k = 3)
- Models: `openai/gpt-oss-120b` and `qwen/qwen3.8-27b` on Groq through AI Gateway; `@cf/openai/gpt-oss-120b` and `@cf/zai-org/glm-4.7-flash` on Workers AI; `gpt-4o-mini` on OpenAI through AI Gateway

## Reflection

**1. Maine kya seekha?**

Sab se bada sabaq ye tha ke answer key code se pehle freeze aur tag (step-01-key) honi chahiye. Pehle jawab dekh kar key likhti to unconsciously key ko jawab ke mutabiq bana deti, aur eval ka matlab hi khatam ho jata. Dusra sabaq payroll rule ka arithmetic tha. 08:00 par dono options payroll cover karte hain, lekin 08:30 par oven repair (60,000) ke baad dono options fail ho jate hain (66,000 < 120,000) aur naya option Monday wala bana. Ye haath se check karne se samajh aaya ke paisay ka faisla model ki raay se nahi, code ke hisaab se hona chahiye. Teesra sabaq exactness ka tha. Jab amount mein comma na ho ya source ID cite na ho to wo ek chhoti ghalti nahi, balki check fail hone ki wajah hai, kyunke koi bhi insaan ya code us number ko source se match nahi kar sakta.

**2. Kya mushkil tha aur kaise nikli?**

Sab se mushkil baat ye thi ke real model ke level-0 answers record kiye to 8 mein se sirf 2 cases pass hue. Pehle laga ke model "ghalat" hai, lekin failures dekhi to wo samajh ki nahi, exactness ki thin: amounts mein comma missing tha aur source IDs cite nahi hue the. Is se pata chala ke masla analysis ka nahi, output ke format aur copy ka hai. Doosri mushkil recorded answers ke saath kaam karna thi, kyunke har run ka jawab thoda alag ho sakta hai, isliye maine answers ko record karke trace.png banayi (10 calls, .00214) taake dekh sakun ke kya hua aur kitna kharch hua. Failures ko theek karne ki bajaye maine pehle unhein saaf dekha aur likha, taake agle step mein mujhe pata ho ke kahan kaam karna hai.

**3. Aage kya khud seekhungi?**

Sab se pehle source-down visibility, kyunke Nadia ne OUTCOME.md review karke saaf kaha ke agar koi source kat jaye to usi din bataya jaye, aur khamoshi "sab theek hai" jaisi na lage. Mujhe seekhna hai ke worker ka rukna ya source ka kat jana kaise detect aur announce hota hai, aur brief mein "ye cheez abhi nahi dekhi ja rahi" kaise likha jaye. Doosra, structured outputs, taake amounts aur source IDs model ke likhne par nahi, balki code ke bharne par chalein, aur exactness ke failures khatam hon. Teesra, agle step ka topic jo bhi aaye, usay isi tarah dekhungi: pehle key aur rules likhna, phir worker chalana, phir haath se paisay ka check karna.

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

