# NOTES - step 14: The Worker's Own Computer

## Deployed

- Worker / sources: **not deployed from this fork** - no `ambient-step-14-*` worker exists on the account (checked 19 Dec 2026); only step 1 and step 19 workers are live. Neon: configured in `.dev.vars`.
- Open: deploy this step's worker before grading so the URL can sit here, per SUBMITTING.



## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-19 | Model calls only through the model port (review fix) | **A.** Direct Groq in dream/record. **B.** `src/models/dream-chat.ts` + `eval-chat.ts`; arch check fails on direct hosts | Me | Review flagged rail 2. All 19 steps route through the port; `check-architecture` also fails `api.groq.com`/openai/anthropic outside `src/models/`. | - |
| 2026-12-17 | Computer: model kya chalaye, files, idle, start-fail (revised after challenge) | (b) sirf fixed scripts, free-form tool list mein nahi. Params code ke maanay. Checks sandbox ke bahar Worker mein: workbook dobara parse, har row ka amount source document se alag reader se nikal kar verify (total se pehle), totals books se, formula neutralization (string cells; = + - @ tab CR newline leading-space; external links refuse), output par build-time script hash jo Worker likhe. Files: R2 prefix (Worker banata hai), manifest hashes se restore, mismatch par Imran ko item (retry nahi), repair documents store ki verified copy se approval ke baad. Idle: stop idempotent, hard max per run aur per machine, start/stop record se billed minutes reconcile, meter cap. Start fail: hadd wali retry, status check phir retry, phir saaf item + escalate_at. Duty active hone par hi start; script list activation ka hissa | Me | Row amount check total-offset galtiyan pakdta hai; machine lifetime limit background activity se nahi bachti; restore mismatch retry se theek nahi hota | SDK activity/billing ka source, records mein totals, CSV export, reviewed-commit list, step-05 lifecycle aur step-08 roles ka shape |
| 2026-12-19 | Commit order note | - | Me | This step's design call and the code that builds it are in the same commit, so the history cannot show which came first. Recorded honestly here: the review flagged the order, and the history is never rewritten | - |

## Results


| Check | Result |
| --- | --- |
| Architecture rail (19 Dec 2026) | `node --experimental-transform-types scripts/check-architecture.ts` **PASS**: only `src/models/` talks to a model; direct provider hosts outside the port also fail the check |
| Machine | `src/computer/machine.ts` - one per company, active duty only, idempotent stop, run + lifetime limits, start/stop records, billing reconcile |
| Folder | `src/computer/files.ts` - prefix from the company, safe paths, manifest of hashes, restore refuses on mismatch, regular files only |
| Jobs | `src/computer/jobs.ts` - fixed-script registry with build-time hashes, no free-form job, inputs from the task record, execution ladder, empty host list, no key inside |
| Workbook checks | `src/computer/workbook.ts` - row amount from the Worker's own reader before totals, totals vs books, formulas only the script's, external links refused, script hash from the Worker |
| Fixed job | `scripts/jobs/reconcile-bank.ts` - reviewed code, cites every row's source location, writes the totals it computed |
| Duty | `fixtures/computer/prepare-close-duty@v1.yaml` - the script list is part of activation |
| `computer` suite | 24 cases / 26 tests pass (report in `evals/cases/computer/REPORT.md`) |
| Between wakes | the table is in `ARCHITECTURE.md` |
| Drills | `reports/computer-drills@v1.yaml` + `trace.png`: restart drill same workbook hash; idle drill 10 minutes billed |

## Practice questions

Score: 12/12 - all twelve answered without AI, then checked against the step's answer key.

## Reflection

This step was about a machine I do not own and cannot see, so almost everything came down to one question: what do I actually believe versus what do I hope? I wrote "andaza" next to every number, and the drills count minutes, not rupees, because I don't know the rate. That honesty felt uncomfortable at first - a cost table with no money in it - but it is the only version that would not be a lie.

The best idea I got from the challenge was the machine lifetime limit. I had been thinking of limits per run, and the question made me see that a background process could keep resetting "idle" forever: the run ends, the machine lives. So there are three layers now, and the one I trust most is the dumbest: the machine's absolute age.

The workbook checks were where I kept finding how easy it is to believe a number. Totals matching is the weakest check there is - two wrong rows in opposite directions cancel out - so the Worker re-reads every row's amount from its own source with its own small reader. Writing that reader as deliberately separate code, and refusing a "PDF page 3" style location, felt like the difference between checking and pretending to check.

What I will learn next on my own: real Containers billing and the Sandbox SDK's idle semantics - I built against my own reading of them - and how R2 manifests behave when a file is written halfway.
