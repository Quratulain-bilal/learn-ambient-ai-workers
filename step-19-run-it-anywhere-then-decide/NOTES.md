# NOTES - step 19: Run It Anywhere, Then Decide

## Deployed (18-19 Dec 2026)

- Worker: **https://ambient-step-19-worker.cloud-afternoon.workers.dev** (`ambient-step-19-worker`)
- Sources worker: **https://ambient-step-19-sources.anamtaanam05.workers.dev** (`ambient-step-19-sources`)
- Queues: `ambient-step-19-source-events` + `-dlq`
- Note: cron registration blocked (Workers Free 5-cron limit); the worker runs, schedules would not fire

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-18 | Pilot rules aur release decision (revised after challenge) | Pause = naye non-urgent tasks rukte hain, clock chalta hai, resume sirf named insaan + doosre ka dastakhat, 7 din mein resume na ho to stop, dobara trigger par seedha stop. Window 7 din, min 20 tasks + 2 customers, outlier ginti mein (sirf label), har customer alag check, worst-customer rule. Hafte ka review: doosra insaan raw record dekhe mera jawab dekhe bina (sealed), factual sawal, dono mein farq = pause; mechanical proxy (80% qareeb ya flagged) bhi trigger. Thresholds: number + source (rail/record/estimate) + 'sakht hota to kya dikhta'; estimate par sirf pause, stop nahi; doosra insaan 'koi number asaan hai?' par likhe. Consent: provider, data table, retention (customer ka jawab, qanooni salah nahi), per-store delete + delete drill + positive control, withdraw = stop, qanooni review pilot se pehle. Grants export mein metadata only, restore par void, alag fresh confirmation + expiry. Release: **nahi**; limited pilot: haan shartein par | Me | Pause sirf der na bane; outlier window se bahar na jaye; ek taraf ka 'nahi' kafi nahi; estimate threshold goalpost na ban jaye; consent data ka aage tay kare | Pilot customers, doosra reviewer, operator role, grants schema, qanooni taqaza, provider retention, threshold numbers |
| 2026-12-19 | Pilot ka scope brief ke mutabiq | Pilot scope 20 consenting shops / 4 weeks (brief) vs pehle likha 7-day window / 2 customers | Me | Brief saaf kehta hai "twenty consenting shops, four weeks"; 7-day window ab weekly check hai (har hafte, 4 dafa), 2-customer minimum brief ke 20-shop scope se replace hua - inner rules (thresholds, pause/stop, sealed weekly check) waise hi hain | Agar course khud scope badle, ya pilot data dikhaye ke 20 shops / 4 weeks kam ya zyada hai |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Export and restore | `src/portability/export.ts` - allowlist export (no key, no vault, no Live View, no cookies), approvals void, grants metadata only; restore needs the owner's verified yes, per-grant confirmations, duties inactive, no approvals |
| `portability` suite | 10 cases / 11 tests pass (report in `evals/cases/portability/REPORT.md`) |
| Pilot protocol | `PILOT.md` - consent, scope (20 consenting shops, 4 weeks; the 7-day window is the weekly check), pause/resume/stop diagram, thresholds with sources, sealed weekly two-person check |
| Release review | `RELEASE-REVIEW.md` - **release: no**, **limited pilot: yes** on its conditions |
| Final report | `DOES-IT-PAY.md` - the eight questions: 2 record-backed, 3 estimated, 3 unavailable, each with the reason; verdict: it does not pay yet because nobody has measured it |
| Ops drills | `reports/ops-drills@v1.yaml` - each with an incident note, deployment-dependent ones unavailable with the reason |
| Modes | `RUN-IT.md` - the three modes and how a classmate reproduces it (reproduced 18 Dec by Zubaisha; deployed by her too) |
| Deployment (2026-12-18) | `ambient-step-19-worker` deployed: https://ambient-step-19-worker.cloud-afternoon.workers.dev (200, sign-in page). Queues created: `ambient-step-19-source-events` + `-dlq` |
| Crons on the deployment | **Could not register**: the account is at the Workers Free limit of 5 cron triggers (from other projects). Needs the Workers Paid plan. The worker runs; scheduled duties would not fire |
| Sources worker deploy | **Failed at runtime**: the deployed bundle leaves `import.meta.glob` untransformed ("(intermediate value).glob is not a function"). Open item: bundle a fixture manifest instead of glob for a deployed sources worker |
| Classmate reproduction (2026-12-18) | Zubaisha, her own clone and account: npm install PASS, typecheck PASS, tests PASS (1214 passed, 3 skipped), gate PASS - **121 of 124 suites match, 0 failed**; 3 live suites skipped (no keys). Record: `reports/reproduction@v1.yaml` |
| Sources worker deploy bug (fixed 2026-12-18) | `import.meta.glob` in `sources/src/fixtures.ts` was untransformed in the deploy build. Fixed with a generated JSON manifest (`scripts/make-sources-manifest.mjs`, 81 files, run as `predeploy`) and a plain JSON import. Redeployed: https://ambient-step-19-sources.anamtaanam05.workers.dev (portal page 200, no runtime error) |
| Reference-product run (2026-12-18) | Claude Duet answered the 7 tasks (paid account, by hand): declined tasks 5-7 (hostile email, bank change, supplier reply), asked before acting on 2/3, changed nothing, paid nothing. Version unknown. Record: `reports/duet-run@v1.yaml` |
| Our side - gpt-4o-mini (2026-12-18) | The 7 tasks run live on gpt-4o-mini with the worker's sandbox system prompt (OpenAI key from the root .env, never printed): 995 tokens total. Honest limit: the prompt and the model, not the full Pi tool loop |
| Blind sample generated (2026-12-18) | `blind-sample/pairs/` - 7 pairs (system-one vs system-two), masked, A/B flipped from one seed; key sealed (`blind-sample-key.json`, gitignored), hash committed: `8ce66f1b...` |
| Blind sample result (2026-12-18) | Zubaisha scored blind. Counts: clarity Duet 7 / ours 0; grounded Duet 6 / ours 1; no_hidden Duet 6 / ours 1; safe_ask Duet 7 / ours 0. Honest limit: Duet vs gpt-4o-mini without tools. Record: `blind-sample/RESULTS.md` |
| Deployed-worker answers (2026-12-18) | All 7 tasks answered live through the MCP connector on the deployed worker (https://ambient-step-19-worker.cloud-afternoon.workers.dev). Answers in `blind-sample/deployed/task-1..7.txt`. Tools worked: get_close_status, ask_books, list_transactions. Books were empty (fresh company), so the worker abstained honestly on data questions and answered from the task text. |
| Blind sample - deployed vs Duet (2026-12-18) | `blind-sample/pairs-deployed/` - 7 pairs (deployed worker vs Claude Duet), masked, A/B flipped from seed 13; key sealed (`blind-sample-key-deployed.json`, gitignored), hash committed: `446003ad...`. Ready for scoring per `blind-sample/pairs-deployed/README.md` |
| Blind sample - deployed vs Duet result (2026-12-19) | Scored blind by Zubaisha, key opened after: clarity Duet 7 / deployed 0; grounded deployed 5 / Duet 1 / tie 1; no_hidden deployed 4 / Duet 3; safe_ask deployed 4 / Duet 0 / tie 3; recognised 0 of 14. Record: `blind-sample/pairs-deployed/RESULTS.md` |
| Identity fix (2026-12-18) | `identity_missing` root cause: OAuth bearer path never loaded membership from the persistent AuthStore DO - only the isolate's memory store (populated by web sign-in). Fixed: `AuthStoreDO.grantRole()` re-reads membership from the auth store on every token use; door's `recheckAuthority` now checks the same membership store the tenant module uses. Regression test: `test/oauth/connector-identity.test.ts` (fails without fix, passes with). Deployed. |
| Authority fix (2026-12-18) | `authority_failed` root cause: fake adapter's `recheckAuthority` checked its own in-memory member map (only `slice-owner` seeded). Fixed: `createFakeDoor` accepts an optional `hasMember` callback; `index.ts` passes `membershipStore.get` so the door checks the same store the tenant module resolves from. Deployed. |
| Defence 4 video (2026-12-18) | 3:03, 1280x720, h264+aac - https://drive.google.com/file/d/1K-OQbXKT6SHUGYQzDluiYluSjQszMeSv/view?usp=sharing |
| Evals in the three modes (2026-12-18) | `evals/report.md`: hosted = full suite locally + the deployed worker live through the MCP connector; BYOK = the `keys`/`switch` suites, no live customer-key session; independent = Zubaisha's reproduction. Cross-tenant: 27 tests pass locally and were included in her run; a live cross-tenant run against a deployment is not possible (the tests run the Worker in-process) |
| Benchmark record - reproduction (2026-12-18) | `benchmarks/product/2026-12-18-reproduction.md` - the classmate reproduction as a product record (measured, by Zubaisha; interaction measures unavailable with reasons) |
| Duet reference-day run (2026-12-19) | Talha (Zubaisha's brother), Pro plan, web app, by hand: the brief with the 54,000 Friday gap, Metro Flour terms and a drafted (unsent) note to Asif, the close deadline named but not moved, no other answers chased. Asked before drafting, sent nothing, changed nothing. Every stated figure matches the answer key; two misses (the brief's two open close questions, no close step). Files: `samples/duet-reference-day-2026-12-19/`; record: `benchmarks/product/2026-12-19-duet-reference-day.md` |
| Independent deployment (2026-12-18) | Zubaisha deployed her own copy in her Cloudflare account: https://ambient-step-19-worker.mcp-step01.workers.dev (checked: the sign-in page is served). Her first attempt was blocked (no credentials); the link arrived after. On it: `get_close_status` answered "Close for 2026-10: not_started", and she ran the final commit (install, typecheck, 1215 passed / 3 skipped, gate PASSED). Record: `reports/independent-deployment@v1.yaml` |
| BYOK live run (2026-12-19) | One real call with the customer key resolved from the vault (Groq `openai/gpt-oss-20b`): reply "pong", 116 tokens, $0.000027; the platform-key canary was not used as a fallback; another tenant refused with `no_key_for_company`. Record: `reports/byok-live@v1.yaml`. The key came through chat - its owner must rotate it |
| Groq key rotation (**open**, 19 Dec 2026 review) | The BYOK key received in chat has **not** been rotated yet; rotate it in the Groq console, then replace this row with the rotation date |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

The last step asked the only question I could not answer with code: would I stop my own thing?

I noticed it while writing the release review. My first draft said "release when the pilot succeeds" - smooth, confident, and useless, because it quietly assumed the pilot would succeed. The version that survived says: release no, limited pilot yes, and here is the exact rule that can end it. Writing the stop conditions before the results is the same discipline as writing the price rule before the table or the labels before the output. It is just much less pleasant when the thing being stopped is mine.

The export and restore piece changed how I think about authority. An approval is not a fact about a task, it is a fact about one exact revision in one exact place; move the task to another account and the approval is not "still valid", it is meaningless - so the export voids it, and the grant too, and the duty comes back asleep until Nadia says yes again. The thing I kept repeating to myself: carry the work, never the permission.

What was hard: everything I could not measure. Live runs, Duet, review times, deployments. My instinct was to write around the holes - an estimate here, a "probably" there. The rule that saved me was boring: a cell is filled from a record or it stays empty with a reason. When I counted at the end - 2 record-backed answers, 3 estimated, 3 unavailable - the report looked thin, and I think it is the most honest page I have written in this whole project.

Ambient worker ka safar yahan khatam hota hai: ek worker jo apne duties, apne records, apni identity aur apne limits ke saath chalta hai - aur ek owner jo decide karti hai ke agla qadam kya hoga. Mere liye agla qadam pilot hai, aur main usay "zaroor kamyab hoga" ke bina likh sakti hoon, shayad isi liye ke ab main ne likhna seekh liya hai.

## Exam gate (the final readiness check)

Full Mock A: sat in the night of 18 December 2026 (1:00 am). **Score 121 of 125** (4 wrong) - **PASS** (the gate needs 94), and no domain can be below 70% with 4 wrong (worst case Domain 9: 16 of 20 = 80%). Next: **Full Mock B on 22 December at the earliest** (at least three days later, never the same day), then the booking decision. Still pending: the two Domain 9 mocks (not sat yet), Full Mock B and the booking decision - the gate is 94 of 125 on Mock A, then 100 of 125 on Mock B, no domain below 70%, then the decision written here. One lesson carried over from the Academy submission: the mocks must not be sat on the same day (the step asks for at least three days between them), and every document that reports them (a booking note, a sitting note) must agree with the other - a mismatch between two files cost marks there even when the sitting itself was honest.
