# NOTES - step 10: The Worker's Own Identity

## Decisions

| Date | Decision | Options | Who | Choice and why | Revisit if |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Worker identity (revised after challenge) | Ek address per company; signature code template, approval ki exact revision cite karti hai, body match na ho to message nahi jata; accountable person owner ke zariye badal sakta hai, named backup Nadia se tay; replies header link se attach, warna unattached event Nadia ko; limits ceiling ke andar tighten; teesri revision par model loop ruke lekin code figures chalte rahein, blocked + usi din notice; reservation lease ke saath, actual se settle; limit sirf model tokens rokti hai, code alerts dedupe + daily ceiling + meta-alert, payroll-fail bahar | Me | Approval reference jhooth na ban sake; guess se attach na ho; limit se safety chup na ho | Revision allowance aur lease/ceiling numbers pilot data se. Supplier contact source mein hai ya nahi sandbox check. Backup approver Nadia se |

## Results
| Worker address | `src/identity/addresses.ts` - one address per company, tenant from the recipient alone, plus-addresses reach the company never a duty |
| Signature | `src/identity/signature.ts` - code template, cites the approval's exact revision, body must match byte for byte, fail closed, no default "approved" line |
| Replies | `src/identity/replies.ts` - attach only through In-Reply-To/References; no header = unattached event for Nadia; cross-company header = no event |
| Vault | `src/identity/vault.ts` - key per company and service, resolved only where used, context checked, leak scan |
| Activity record | `src/identity/activity.ts` - one row per consequential action, "what did you do today?" from the rows |
| Spending meter | `src/identity/meter.ts` - reservation lease, settle to actual, task/duty-day/company-month limits, tighten-only inside the ceiling, code-alert ceiling with one meta-alert, payroll-fail outside it once per revision |
| Supplier contact | `src/identity/supplier-contact.ts` - cited contact or "isse zyada maloom nahi", never a number from the asking mail |
| `identity` suite | 25 cases / 27 tests pass: `evals/cases/identity/identity.yaml`, `test/evals/identity.test.ts`, report in `evals/cases/identity/REPORT.md` |
| Loop drill | `trace.png` from `scripts/make-identity-trace.ts`: the 08:30 loop stopped by the task limit before the call (attempt 3), reason with the real numbers |
| Full suite | typecheck pass; **1030 tests pass, 3 skipped**; GATE PASSED |
