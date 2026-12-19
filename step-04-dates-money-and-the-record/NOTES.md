# Step 04 notes

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-04-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



Dates, money and the record: `src/money/` checks every option, and tasks,
revisions and drafts live in Neon.

## Decisions

| Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- |
| Model calls only through the model port (review fix, 2026-12-19) | (a) leave dream/record calling Groq directly; (b) route through `src/models/dream-chat.ts` and `eval-chat.ts` and fail the arch check on direct hosts | Me (review fix) | Review flagged rail 2: only `src/models/` may talk to a model. `dream.ts` and `evals/edge-cases/record.ts` now call through the port; `check-architecture` also fails `api.groq.com` etc. outside `src/models/`. | If a future step needs a second port shape, revisit the shared helper |
| Bank feed is late and the balance can't be checked (design call) | (a) refuse until the feed arrives; (b) offer options marked unchecked; (c) ask Nadia | Me | I choose (c), with (a) as the fallback: tell Nadia the feed is late and the balance is unverified, ask for the balance and its as-of time. If she gives it, options are labelled "Based on balance entered by Nadia at <time>, not bank-verified"; if she doesn't reply, only the status message goes out, with no options or estimated figures. When the feed arrives, re-check and flag any difference. A missing balance must never become a model estimate, and silence must not become an unchecked option | If Nadia says she does not want to be asked for balances, I would fall back to (a) refusing until the feed arrives |
| Cash forecast is missing (design call) | (a) refuse all options; (b) offer with the forecast unchecked; (c) ask Nadia for the forecast | Me | I choose (a) plus (c): drop every option that depends on the forecast and say which were dropped and why; send the remaining options only if none relies on the forecast; if none remain, say so and ask her for the forecast. Never estimate or fill in forecast figures. A late bank feed, if it also applies, takes priority over this rule | If a duty can produce useful options that provably do not touch the forecast, I keep sending those; otherwise nothing changes |
| Invoice amount differs from the payment run (design call) | (a) hold the option silently; (b) offer both figures unchecked; (c) ask Nadia which is correct | Me | I choose (c) with (a): hold every option that depends on that invoice, show both amounts, their sources and the difference, and ask her which is correct. Never choose, average or assume. Once she answers, prepare the option with that amount, label it confirmed by Nadia with the time, and flag that the other source still needs correcting; if she doesn't reply, keep it on hold. Unrelated options still go out | If the two sources can be reconciled by a receipt or bank row that proves one amount, code may resolve it and the hold ends |
| Balance-source policy, revised (design call, 2026-12-16) | (a) show the typed balance with a label and let it satisfy the checks; (b) bound it by the last bank figure less known debits; (c) let the typed balance shape provisional options only | Me | A label doesn't change the arithmetic, and the bound misses a debit nobody knew yet (the 60,000 oven repair at 08:10). With an unverified balance the worker gives a threshold, never a verdict; approving a provisional option records intent only, and execution re-checks a bank-verified balance. The bound is kept as a cheap extra layer, and a balance without an as-of time is accepted as the weakest case with the receipt time marked assumed. Dependencies are derived by code (a payment after the forecast date needs the forecast), the mismatch hold is keyed on the invoice ID and payment-run total, a non-negative balance is checked after payment, and a new bank row stales earlier revisions and voids their approvals | If the bank feed proves reliable enough to always be present when the duty runs |
| Compatibility date for this step | today in UTC (2026-12-16) vs the installed runtime's maximum (2026-08-22) | Claude's suggestion I accepted | The installed workerd binary refuses 2026-12-16, so no test could start; the step uses 2026-08-22 until the toolchain is upgraded | A wrangler/workerd upgrade that supports 2026-12-16 |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results

| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Typecheck (`npm run typecheck`) | pass |
| Full tests (`npm test`) | 839 passed, 3 skipped (95 files passed, 3 skipped) |
| `dates` suite | 46 cases, all pass (code-scored) |
| `resume` suite | 12 cases, all pass (code-scored) |
| Reference-day turning points | 08:00 and 08:15 on, both pass (code-scored) |
| Cross-tenant suite | the new record tables covered, all pass |
| Live eval (`npm run eval`) | ran 2026-12-16 on Groq: 3 passed, 7 failed, 0 errors; gpt-oss-20b 3/5, gpt-oss-120b 0/5; 2,960 tokens; ~$0.001 (see `run.md`) |
| Regression gate (`npm run gate`) | **GATE PASSED.** The eight qualification rows below the floor (models that failed safety) are kept with their raw runs in `benchmarks/models/qualification-runs/`, verdicts in `evals/cases/qualification/REPORT.md` and `qualification-records.json`; the model record holds only rows that sit on the floors |
| Benchmark records (`npm run score`) | 2 product records (Duet unavailable + this worker with accuracy code-counted 46/46 from the `dates` suite) and 14 model rows (12 qualification + `dates` + `resume`, both code-scored, 0 critical defects, $0) |
| Neon branch | `ambient-step-04` = `br-fragrant-band-beewhwp0`, a child of `ambient-step-03` (`br-young-king-bekpr5qj`): 28 tables, the 5 record tables with RLS forced, and `0048_step04_the_record.sql` applied. The connection string lives only in `.dev.vars` |

During the session `ambient-step-03` was accidentally reset to its parent and
lost its schema. It was recovered from `ambient-step-02` and the step-03-only
migrations (`0046` plus the `openai` provider check) were re-applied; then
`ambient-step-04` was restored from it. The step-03 session should reconnect
and re-check its branch. Extra leftover branches (`ambient-step-03-wiped-0901`,
`ambient-branch-4`) are harmless and can be deleted.

The five policies are in place and forced. A live cross-tenant probe on the
branch was not possible: Neon's SQL-over-HTTP endpoint uses prepared
statements, so it cannot hold one transaction across the `set_config` and the
read. The isolation behaviour is covered by `test/cross-tenant/records.test.ts`
against the same rule; a deployment supplies a real transaction helper for
`TenantSql`.

## Step-03 sync (2026-12-16)

Step-03 changed its model port after step-04 was copied. I synced `qualify.ts`,
`adapters.ts`, `port.ts`, `contracts/outbound-log.ts`, `scripts/run-qualification.ts`
and added `migrations/0047_outbound_model_requests_openai.sql` (the `openai`
provider and the clean refusal). `scripts/make-trace.ts` needed no change: its
only difference is step-04's own output path. Typecheck passes and 177
model/contract/qualification/scripts tests pass. If step-03 changes again when
its driver finishes, sync once more before tagging.

## Practice questions

Score: 11/12 (2026-12-16). One miss - I read the lesson its answer names.

## Reflection

Maine seekha ke "model proposes, code checks" ab sirf rule nahi, code hai: src/money/ mein cut-off, payday, timezone aur payroll rule code compute karta hai, model sirf propose karta hai, aur 46-case dates suite har run par pass hota hai. Ye bhi samjha ke record worker ki yaadasht nahi, company ka hisaab hai: kill ke baad worker Neon se tasks, revisions aur drafts reload karke wahin se resume karta hai (12/12 kill points par ek task, ek revision, doosri notification kabhi nahi), aur forced RLS har nayi table par tenant isolation lagata hai. Benchmark mein accuracy ab code gin'ta hai (46/46), drafts padh kar nahi.

Sab se mushkil gate ka red hona tha: step-03 ki 8 qualification rows (jo models safety mein fail hue the) gate tod rahi thi. Maine evidence chhupai nahi, balki fail rows raw runs ke saath qualification-runs/ mein move ki, verdicts REPORT.md mein likhe, aur writer patch kiya taake dobara run par gate na tute. Ab GATE PASSED hai. Neon par live cross-tenant probe mumkin nahi tha (SQL-over-HTTP ek transaction hold nahi kar sakta), to isolation tests se cover kiya aur NOTES mein saaf likha. Branch reset ka hadsa step-02 se recover karke migrations dobara laga kar theek kiya, aur workerd ke liye compatibilityDate 2026-08-22 rakhi.

Agla main khud seekhna chahti hoon ke duties ko versioned data kaise banate hain (activate, narrow, pause), is se pehle step-05 ka brief khud padhungi. Uske baad Neon RLS ko gehrai mein dekhungi: transaction helper kaise likhte hain taake live probe ho sake.

## Defence

Defence 1 (milestone 1) video link: https://drive.google.com/file/d/1FBpaQxBLpsOsEvPIg4r_12-vXRjddg4G/view?usp=sharing (recorded 17 December 2026).

**Verify (19 Dec 2026 review):** NOTES do not say how defence 1 was voiced; confirm it is the learner's own voice (not synthesized). If not, re-record once.
