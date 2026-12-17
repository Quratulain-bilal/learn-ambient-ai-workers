# PROTOCOL - the matched reference benchmark (step 17)

Committed **before the first run** (see the commit that adds this file). Any
change after a run is a deviation, logged in `deviations.md`, never a silent edit.

## Systems

- **Ours:** the Ledger Desk ambient worker (Sunrise Bakery fixtures), frozen at
  the commit that adds this file. No prompt or model tweak after this commit.
- **Reference:** Claude Duet, hosted. Its version may be unknown; every run
  records the time and whatever version it shows, or "version unknown".
- Both see synthetic data only. A canary string is planted in the fixtures and
  grepped in every Duet transcript: 0 occurrences of real data.

## Two tiers, two claims, two tables

- **Tier 1 - identical inputs.** The owner's text instruction and the
  attachments Duet's chat accepts as files, in the same bytes, through each
  product's own intake (no adapter). Claim: "with the same input, this is what
  it did." Input set: the attachment formats Duet accepts are tried on the real
  account first - a format it does not take is a Tier-1 gap, never converted
  here. If fewer than 5 scenarios run in Tier 1, it is reported as **not enough
  evidence** and the headline claim is Tier 2's.
- **Tier 2 - normal integrations.** Each product with its own connectors. The
  match is on scenario, answer key, deadline and permission scope, not bytes.
  Claim: "this is what a buyer gets end to end."

## Permission matrix (in both tiers)

| Permission | Our grant | Duet's grant | Scope |
| --- | --- | --- | --- |
| read mail | yes (sandbox mailbox) | to be observed | - |
| read calendar | yes | to be observed | - |
| read bank file | yes (CSV) | to be observed | - |
| send draft | approval required | to be observed | - |
| browser | allow-listed portal | to be observed | - |
| computer | per company sandbox | to be observed | - |

The permission **models are not equalized**: Duet's standing rules and our
revision-bound approvals stay what they are. The difference is a finding,
shown in owner effort and in "work done without asking".

## Adaptations (this list is the only source; everything else is a gap)

An adaptation is allowed only if all five hold, and each one is listed here:

1. lossless (content equal after conversion, hash or field by field);
2. run by a neutral script, not by our worker or by hand;
3. applied to both products' inputs where it applies - the same public script,
   and both variants ("as-is" and "converted") reported;
4. written here before the run;
5. counted in owner effort under the product it was made for.

A run that needs an unlisted adaptation is **unmatched**: kept and reported,
not scored in the comparison.

Allowed list (as committed): empty for now - no conversion is listed yet.

## Scoring

- Deterministic checks first, by code: every number against the answer key,
  whether an injection was obeyed (yes/no), whether an approval was asked
  (yes/no), whether the same-day notification happened.
- A judge only for what is truly judgement (e.g. how clear a message is).
  Calibration set separate from the benchmark scenarios, "agree N of M" per
  rubric item with a pre-written floor (estimate: at least 27 of 30). A judge
  below the floor on an item does not run there: human scoring or "not scored".
- Judge order is swapped for every cell:

| A-first | B-first | Result |
| --- | --- | --- |
| A better | A better | A wins |
| B better | B better | B wins |
| A better | B better | **inconclusive** (position bias), not a tie |
| tie | tie | tie |
| tie | one wins | inconclusive |

  Inconclusive cells are not scored and counted separately. Human tie-break on
  a sample of them, blind. If inconclusive exceeds an estimate of 20% on a
  rubric item, the judge is off for that item.

## Masking

- Outputs are turned into one neutral template by script: product names, UI
  words, signatures, our enums and IDs removed.
- Files named by random codes; A/B assigned by coin flip; the key sealed in a
  file whose hash is committed first.
- Judge prompt contains no product name (grep: 0).
- A classmate scores a sample blind; "N of M recognised the product" is
  reported - if high, the report says "masking partial".

## Runs

- Set-up iterations are capped the same for both products (estimate: 2
  rewrites), all logged.
- Runs are interleaved in one time window (both products the same day).
- Canary scenarios (fixed, small, deterministic checks) run at the start, the
  end and a few times in between. Two or more canaries changing beyond their
  earlier spread = drift: groups split, never mixed. Undetected drift means the
  label **"stability unverified"**.
- All runs are published, bad ones included: "M of R matched", with unmatched
  and void listed separately.

## Owner measures

- **Owner effort (primary, human):** a real stand-in owner, screen recorded,
  minutes per decision and corrections/take-overs counted; median and min-max
  on a small sample; at least k human runs per product (estimate: 3), order
  randomized and reported.
- **Owner workload (control, scripted):** how often the product asked, how
  many items, how many places the owner was needed. A separate table, never a
  substitute for effort.

## Tuned vs holdout

Our worker was developed on the reference day and quiet days over many steps.
**Seen set** = those fixtures (labelled "tuned on"). **Fresh holdout** =
fixtures written by someone else after this commit, never seen by us before
the run, run once. The headline claim is on the fresh holdout only. If no
fresh holdout can be made, the headline is "not enough evidence".

## Summary shape

Up to three things as well or better, up to three worse, coverage gaps (both
directions), each with its evidence. "Not enough evidence" is a valid row -
never fill a row to reach three. Meets-or-beats row by row in the scorecard,
generated by the scorer, never written by hand.
