# RELEASE-REVIEW - step 19

Written 18 December 2026, after `PILOT.md` (the pilot protocol is committed
before this review, not after it).

## The decision

**Release: no.** **Limited pilot: yes**, on its conditions.

Why release is no: the suites prove the rails do not break on synthetic data,
but nothing here measures what a real shop costs, how long a person reviews,
or whether a customer keeps paying. Releasing would turn "the rails hold"
into "this sells", which is the claim the bootcamp's rules forbid without
evidence.

Why the pilot is yes: the pilot's own rails (consent, stop rules, budget,
allowed providers) are exactly the things this repo has built and tested, and
the pilot is where the missing numbers come from. The pilot comes after the
bootcamp, with the owner's consent.

## What the evidence says, per mode

| Mode | Evidence today |
| --- | --- |
| Hosted | suites pass on synthetic data; no live run |
| Bring your own key | the keys suite; no live run with a real customer key |
| Independent deployment | depends on a classmate's reproduction - **not reproduced** until one runs it |

## What could change this decision

The pilot's own rules: a safety breach stops it at once; cost or effort
outside their thresholds pauses it; the final verdict comes from the rules and
may be "stop". A future release decision needs the measured numbers, and the
same review repeated.

## Reviewers

I review my own work; a classmate or the operator should sign a second review
before a real pilot (not available in this session).
