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

Defence 4 (milestone 4) video: recorded draft at `D:\ambient_ai_workers\defence-4\defence-4.mp4` (slides + synthesized voice-over, 2026-12-18). Link pending: I upload it and paste the URL here.
