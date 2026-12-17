# NOTES - step 11: Approval Bound to a Revision

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Where step 11's database lives | (a) delete an old Neon branch; (b) reuse the step-10 branch's database; (c) a separate database on the step-10 branch | Me | (c): the free plan holds 10 branches and none is deleted (the owner's order), so step 11 gets its own database, `ambient_step_11`, on the step-10 branch endpoint. The 29 tables, their rows, sequences, enums and all 27 RLS policies were copied and verified equal (exact count(*) per table, policy count 27 = 27) | If Neon allows an 11th branch, or the bootcamp insists on a branch per step, move it then |
| 2026-12-17 | Standing grants (revised after challenge) | Sirf supplier ko code-templated reminder. Limits: chase-missing, 1/invoice, 5/company/day, 07:00-22:00, 30d expiry. Use par check: feed ka as-of timestamp window ke andar aur due date ke baad ka, 2 sources match, no conflict, sources live, address unchanged. Supplier naam sirf Nadia ke confirm kiye supplier record se, escaped aur capped; shape na mile to approval. Intent record -> send (idempotency key) -> outcome record; intent ke bina send nahi, unknown result "unknown" ke taur par. Grant version claim aur send se pehle check; revoke ke baad queued sab ruke, in-flight message record hota hai. Cap hit par ek notice. Grant build OUTCOME.md ke dated change review tak flag off | Me | Late feed "live" hokar bhi purana ho sakta hai; supplier ka naam hukm na ban sake; crash par "bheja gaya" jhooth na ho | Freshness window aur cap numbers pilot data se. Do independent sources ka ek hi ghalat hona phir bhi gap hai. Review kahan record hogi, repo dekh kar tay |

## Results