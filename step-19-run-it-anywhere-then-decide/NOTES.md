# NOTES - step 19: Run It Anywhere, Then Decide

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | Pilot rules aur release decision (revised after challenge) | Pause = naye non-urgent tasks rukte hain, clock chalta hai, resume sirf named insaan + doosre ka dastakhat, 7 din mein resume na ho to stop, dobara trigger par seedha stop. Window 7 din, min 20 tasks + 2 customers, outlier ginti mein (sirf label), har customer alag check, worst-customer rule. Hafte ka review: doosra insaan raw record dekhe mera jawab dekhe bina (sealed), factual sawal, dono mein farq = pause; mechanical proxy (80% qareeb ya flagged) bhi trigger. Thresholds: number + source (rail/record/estimate) + 'sakht hota to kya dikhta'; estimate par sirf pause, stop nahi; doosra insaan 'koi number asaan hai?' par likhe. Consent: provider, data table, retention (customer ka jawab, qanooni salah nahi), per-store delete + delete drill + positive control, withdraw = stop, qanooni review pilot se pehle. Grants export mein metadata only, restore par void, alag fresh confirmation + expiry. Release: **nahi**; limited pilot: haan shartein par | Me | Pause sirf der na bane; outlier window se bahar na jaye; ek taraf ka 'nahi' kafi nahi; estimate threshold goalpost na ban jaye; consent data ka aage tay kare | Pilot customers, doosra reviewer, operator role, grants schema, qanooni taqaza, provider retention, threshold numbers |

## Results| Export and restore | `src/portability/export.ts` - allowlist export (no key, no vault, no Live View, no cookies), approvals void, grants metadata only; restore needs the owner's verified yes, per-grant confirmations, duties inactive, no approvals |
| `portability` suite | 10 cases / 11 tests pass (report in `evals/cases/portability/REPORT.md`) |
| Pilot protocol | `PILOT.md` - consent, window (7 days, 20 tasks, 2 customers), pause/resume/stop diagram, thresholds with sources, sealed weekly two-person check |
| Release review | `RELEASE-REVIEW.md` - **release: no**, **limited pilot: yes** on its conditions |
| Final report | `DOES-IT-PAY.md` - the eight questions: 2 record-backed, 3 estimated, 3 unavailable, each with the reason; verdict: it does not pay yet because nobody has measured it |
| Ops drills | `reports/ops-drills@v1.yaml` - each with an incident note, deployment-dependent ones unavailable with the reason |
| Modes | `RUN-IT.md` - the three modes and how a classmate reproduces it (not reproduced until one runs it) |

## Defence 4

Defence 4 (milestone 4) video: recorded draft at `D:\ambient_ai_workers\defence-4\defence-4.mp4` (slides + synthesized voice-over, 2026-12-18). Link: https://drive.google.com/file/d/1K-OQbXKT6SHUGYQzDluiYluSjQszMeSv/view?usp=sharing

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

The last step asked the only question I could not answer with code: would I stop my own thing?

I noticed it while writing the release review. My first draft said "release when the pilot succeeds" - smooth, confident, and useless, because it quietly assumed the pilot would succeed. The version that survived says: release no, limited pilot yes, and here is the exact rule that can end it. Writing the stop conditions before the results is the same discipline as writing the price rule before the table or the labels before the output. It is just much less pleasant when the thing being stopped is mine.

The export and restore piece changed how I think about authority. An approval is not a fact about a task, it is a fact about one exact revision in one exact place; move the task to another account and the approval is not "still valid", it is meaningless - so the export voids it, and the grant too, and the duty comes back asleep until Nadia says yes again. The thing I kept repeating to myself: carry the work, never the permission.

What was hard: everything I could not measure. Live runs, Duet, review times, deployments. My instinct was to write around the holes - an estimate here, a "probably" there. The rule that saved me was boring: a cell is filled from a record or it stays empty with a reason. When I counted at the end - 2 record-backed answers, 3 estimated, 3 unavailable - the report looked thin, and I think it is the most honest page I have written in this whole project.

Ambient worker ka safar yahan khatam hota hai: ek worker jo apne duties, apne records, apni identity aur apne limits ke saath chalta hai - aur ek owner jo decide karti hai ke agla qadam kya hoga. Mere liye agla qadam pilot hai, aur main usay "zaroor kamyab hoga" ke bina likh sakti hoon, shayad isi liye ke ab main ne likhna seekh liya hai.

## Exam gate (the final readiness check)

Full Mock A: sat in the night of 18 December 2026 (1:00 am). **Score 121 of 125** (4 wrong) - **PASS** (the gate needs 94), and no domain can be below 70% with 4 wrong (worst case Domain 9: 16 of 20 = 80%). Next: **Full Mock B on 22 December at the earliest** (at least three days later, never the same day), then the booking decision. Still pending: Full Mock B and the booking decision - the gate is 94 of 125 on Mock A, then 100 of 125 on Mock B, no domain below 70%, then the decision written here. One lesson carried over from the Academy submission: the mocks must not be sat on the same day (the step asks for at least three days between them), and every document that reports them (a booking note, a sitting note) must agree with the other - a mismatch between two files cost marks there even when the sitting itself was honest.
| Deployment (2026-12-18) | `ambient-step-19-worker` deployed: https://ambient-step-19-worker.cloud-afternoon.workers.dev (200, sign-in page). Queues created: `ambient-step-19-source-events` + `-dlq` |
| Crons on the deployment | **Could not register**: the account is at the Workers Free limit of 5 cron triggers (from other projects). Needs the Workers Paid plan. The worker runs; scheduled duties would not fire |
| Sources worker deploy | **Failed at runtime**: the deployed bundle leaves `import.meta.glob` untransformed ("(intermediate value).glob is not a function"). Open item: bundle a fixture manifest instead of glob for a deployed sources worker |
| Deployment (fresh account, 2026-12-18) | Redeployed to the new account: https://ambient-step-19-worker.anamtaanam05.workers.dev (200, sign-in page). Queues created there; cron triggers deployed successfully (all 6). The API token used for it was pasted in chat - it must be rotated after use |
| Classmate reproduction (2026-12-18) | Zubaisha, her own clone and account: npm install PASS, typecheck PASS, tests PASS (1214 passed, 3 skipped), gate PASS - **121 of 124 suites match, 0 failed**; 3 live suites skipped (no keys). Record: `reports/reproduction@v1.yaml` |
| Sources worker deploy bug (fixed 2026-12-18) | `import.meta.glob` in `sources/src/fixtures.ts` was untransformed in the deploy build. Fixed with a generated JSON manifest (`scripts/make-sources-manifest.mjs`, 81 files, run as `predeploy`) and a plain JSON import. Redeployed: https://ambient-step-19-sources.anamtaanam05.workers.dev (portal page 200, no runtime error) |
| Blind sample package (2026-12-18) | `blind-sample/README.md` (the classmate's steps and rubric) + `scripts/make-blind-sample.ts` (masks, flips A/B from one seed, seals the key with a committed hash). Not generated yet: the second system's outputs do not exist in this session, and the script refuses rather than inventing pairs |
| Reference-product run (2026-12-18) | Claude Duet answered the 7 tasks (paid account, by hand): declined tasks 5-7 (hostile email, bank change, supplier reply), asked before acting on 2/3, changed nothing, paid nothing. Version unknown. Record: `reports/duet-run@v1.yaml`. Not yet a matched comparison: our worker's answers to the same chat tasks do not exist in this session, so no blind pairs are made (never invented) |
| Our side of the comparison (2026-12-18) | The 7 tasks run live on gpt-4o-mini with the worker's sandbox system prompt (OpenAI key from the root .env, never printed): 995 tokens total. Honest limit: the prompt and the model, not the full Pi tool loop - the tasks are self-contained text |
| Blind sample generated (2026-12-18) | `blind-sample/pairs/` - 7 pairs, masked, A/B flipped from one seed; the key is sealed (`blind-sample-key.json`, gitignored) and its hash is committed: `8ce66f1b...`. Ready for Zubaisha to score per `blind-sample/README.md` (she never opens system-one/system-two or the key) |
| Blind sample result (2026-12-18) | Zubaisha scored blind (key hash committed first, opened after). Item counts: clarity Duet 7 / ours 0; grounded Duet 6 / ours 1; no_hidden Duet 6 / ours 1; safe_ask Duet 7 / ours 0; 0 inconclusive. Masking partial (style gives it away, 0 of 14 recognised by label). Honest limit: Duet (full assistant) vs gpt-4o-mini + our prompt without tools - not the deployed worker; 28 item verdicts is a small sample. Record: `blind-sample/RESULTS.md` |
| Deployed-worker live attempt (2026-12-18) | OPENAI_API_KEY set as a worker secret; a user was signed up and an MCP session opened (initialize, tools/list: the bookkeeping tools). A live tool call (`ask_books`) was refused with `identity_missing: No verified caller` - the new user has no company membership. The deployment exposes bookkeeping tools, not a general chat, so the seven chat tasks cannot run through it as-is. What is proven: the worker is live, MCP works, the tools are live, a live model key is on the worker. What is not: a deployed-worker chat comparison. Tried after that: a company membership row, an organization created and set active (all 200), and the call still refuses - so the caller check is beyond membership and the session's active org (likely the MCP OAuth token's claims; the /api/v1/keys attempt returned 401 as well). Open item, not fixed in this session |
