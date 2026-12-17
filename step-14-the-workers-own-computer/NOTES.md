# NOTES - step 14: The Worker's Own Computer

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Computer: model kya chalaye, files, idle, start-fail (revised after challenge) | (b) sirf fixed scripts, free-form tool list mein nahi. Params code ke maanay. Checks sandbox ke bahar Worker mein: workbook dobara parse, har row ka amount source document se alag reader se nikal kar verify (total se pehle), totals books se, formula neutralization (string cells; = + - @ tab CR newline leading-space; external links refuse), output par build-time script hash jo Worker likhe. Files: R2 prefix (Worker banata hai), manifest hashes se restore, mismatch par Imran ko item (retry nahi), repair documents store ki verified copy se approval ke baad. Idle: stop idempotent, hard max per run aur per machine, start/stop record se billed minutes reconcile, meter cap. Start fail: hadd wali retry, status check phir retry, phir saaf item + escalate_at. Duty active hone par hi start; script list activation ka hissa | Me | Row amount check total-offset galtiyan pakdta hai; machine lifetime limit background activity se nahi bachti; restore mismatch retry se theek nahi hota | SDK activity/billing ka source, records mein totals, CSV export, reviewed-commit list, step-05 lifecycle aur step-08 roles ka shape |

## Results| Machine | `src/computer/machine.ts` - one per company, active duty only, idempotent stop, run + lifetime limits, start/stop records, billing reconcile |
| Folder | `src/computer/files.ts` - prefix from the company, safe paths, manifest of hashes, restore refuses on mismatch, regular files only |
| Jobs | `src/computer/jobs.ts` - fixed-script registry with build-time hashes, no free-form job, inputs from the task record, execution ladder, empty host list, no key inside |
| Workbook checks | `src/computer/workbook.ts` - row amount from the Worker's own reader before totals, totals vs books, formulas only the script's, external links refused, script hash from the Worker |
| Fixed job | `scripts/jobs/reconcile-bank.ts` - reviewed code, cites every row's source location, writes the totals it computed |
| Duty | `fixtures/computer/prepare-close-duty@v1.yaml` - the script list is part of activation |
| `computer` suite | 24 cases / 26 tests pass (report in `evals/cases/computer/REPORT.md`) |
| Between wakes | the table is in `ARCHITECTURE.md` |
| Drills | `reports/computer-drills@v1.yaml` + `trace.png`: restart drill same workbook hash; idle drill 10 minutes billed |
