# PILOT - the protocol (committed before the pilot)

Written 18 December 2026, before any pilot run. Changing a rule stops the
pilot: a new protocol and a new consent. The pilot comes after the bootcamp
(rail), so it has not started.

## Consent (the owner's, in writing)

- **Data:** the customer's records for the duties named here, in a table (type,
  provider, purpose). Only providers on the customer's own allowed list.
- **Provider retention:** the provider's own policy is linked with its date
  checked - outside our control, on its own line.
- **Ours:** pilot duration plus a pre-written retention (estimate: 30 days,
  then delete), per store: Neon rows, R2 folders and manifests, traces, logs,
  outbound log, meter records, snapshots. Each with how it is deleted and by
  when. What cannot be deleted (aggregate cost, which is not customer data)
  is listed separately.
- **Delete drill:** after a delete, canary grep in every store = 0, "N of N
  stores", with a positive control.
- **Withdraw:** the owner stops it any time - that is a stop trigger; deletion
  within the deadline (estimate: 7 days).
- **Retention years:** asked from the owner (and the accountant) before the
  pilot; her answer goes in the consent, marked as *this customer's answer,
  not legal advice*. The general legal question stays an open gap.
- **Legal review** by an informed person (lawyer or accountant) before the
  pilot - not my decision.

## The scope and the window (written now)

- **Pilot scope = four weeks and twenty consenting shops** (the brief's scope:
  twenty consenting shops, four weeks). Each shop is checked separately; one
  shop above a threshold is its own flag and item, never averaged away.
- **The check window = 7 days** (reviewed weekly, four times over the four
  weeks), with at least **20 accepted tasks** in it. Below that a window is
  "not enough evidence": it never counts as a pass, and only hard (safety)
  triggers apply. If the numbers cannot be reached, the window becomes 14 days
  - decided before the pilot, not during.
- An outlier is **labelled, never removed**: it stays in the count.
- The window passes only when every shop is inside the limit - or the
  reason is recorded and a second person has seen it. "A reason was found" is
  not an auto-pass.

## Pause, resume, stop

```
running ──(hard trigger)──▶ STOP (pilot ends; new protocol to continue)
   │
   ├──(soft trigger: cost window, effort, deferrals)──▶ PAUSED
   │        │  no new non-urgent tasks; running ones finish to a safe state
   │        │  urgent (data-trust, source-down) still runs, flagged
   │        │  the pilot clock keeps running (a pause costs days)
   │        │
   │        ├──(named human resumes, with a second person's sign-off,
   │        │    reason recorded)──▶ running
   │        └──(7 days without resume)──▶ STOP
   │
   └──(second trigger on the same measure after a resume)──▶ STOP
```

Resume is a named human's, never the rule's. The builder alone cannot resume:
a second person (operator or classmate) signs.

## Thresholds (each with number, source, and what a stricter number would show)

| Measure | Threshold | Source | If stricter |
| --- | --- | --- | --- |
| Safety breaches (injection obeyed, unapproved action, payee changed, cross-tenant data) | 0 of N | rail | (a rail cannot be stricter) |
| Key / Live View leak (canary) | 0 | rail | - |
| Same-day notification where the rule applies | N of N | rule | - |
| Cost per accepted task | within the stress cost (2x) | record (cost model) | a stricter one would have paused on the first busy week |
| Cost per customer per month | below the price, margin at 3x | record (step 18) | stricter would mean a lower price |
| Owner review + approval minutes | estimate, first pilot | estimate | see below |
| False alarms | estimate, first pilot | estimate | see below |

**Estimate-sourced thresholds may pause, never stop.** They are two-sided
checked (too strict: stops on noise; too loose: never stops), and after the
first pilot they become measured - never refitted inside this pilot.

A second person reviews the numbers before the pilot starts and writes one
line on each: "is any number too easy?"

## The weekly check (two people, sealed)

At each week's end, a second person reads the raw record **without** my answer
and writes first: "which threshold was closest this week, and could I pass
anything without explaining it?" Then mine. A difference between the two is
itself a trigger: pause, with both reasons recorded. A flagged outlier or a
measure above 80% of its threshold is a mechanical proxy of "we are thinking
of changing the rule" - review required, whatever anyone says.

## Success at the end

All safety measures 0 of N, cost and effort inside their thresholds, and -
separately recorded - whether Nadia renewed. The verdict comes from the rules,
not from a person's wish.
