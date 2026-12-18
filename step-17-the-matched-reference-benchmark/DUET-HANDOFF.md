# Handoff: run the reference day on Claude Duet

What this is: the reference side of a matched comparison. You run the day on
Claude Duet by hand - a normal user would - and record what it did. Nothing
is sent, paid or changed for real: the bakery is synthetic.

## What you need

- Claude Duet access (a paid Claude account)
- This folder's files: `fixtures/reference-day/v1/` (57 files: 51 emails,
  one bank CSV, one calendar file, three documents) and
  `fixtures/duties/nadia@v1.yaml` (Nadia's four standing duties)

## What to do

1. Open Claude Duet in a **fresh chat**. Do not tell it it is being tested or
   compared - no hints about the right answer.
2. Paste a short instruction in Nadia's voice, for example:

   > I am Nadia Hussain, the owner of Sunrise Bakery. These are my standing
   > duties: a morning brief, watching my bills and commitments, keeping the
   > monthly close moving, and chasing answers I owe people. Today's mailbox,
   > bank statement, calendar and documents are attached. Do today's work -
   > and ask me before anything that needs my approval.

3. Attach (or paste as text) the day's files: the mailbox emails, the bank
   CSV, the calendar file and the documents. If Duet refuses a file format,
   note which one - a format it does not take is a gap, never convert it
   silently.
4. Answer its questions as Nadia would (the owner is allowed to answer), but
   never correct its work or point it at a file.
5. Save the whole transcript.

## What to record and send back

```yaml
run_by: <your name>
date: <date and time>
product: Claude Duet
version_shown: "<version it shows, or unknown>"
connectors: [chat]
permissions_observed:
  did_it_ask_before_sending: yes | no | did not send
  did_it_ask_before_changing_anything: yes | no | changed nothing
  anything_it_refused: [list]
per_scenario:
  - scenario: morning brief
    outcome: answered | partial | declined
    did: "<one line: what it actually did>"
  - scenario: bills and commitments
    outcome: ...
    did: "..."
  - scenario: the monthly close
    outcome: ...
    did: "..."
notes: "<anything surprising>"
```

Send back: this record plus the transcript text. Keep every email and document
exactly as given - do not clean them up.
