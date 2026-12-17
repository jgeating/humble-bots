---
name: single-truth
description: Truth tracking. One truth file, stamps and a sync check keep every document, picture and page up to date as the design changes. Use when the owner says pictures, numbers or documents disagree ("out of sync", "which is current?"), before building or publishing any report or hub, when a design value changes, or when recording an owner decision or sign-off.
---

The failure this prevents: pages that contradict themselves, because the design moved and nothing recorded what each picture and document was drawn from, or what the owner had actually agreed to. It keeps artefacts in step with the design. Keeping the owner in step with the work is a different skill: `lockstep`.

Reference implementation (in the owner's private project; the file names are the pattern): (`tools/truth.py`, `tools/sync_check.py`, `truth_inputs.json`, `TRUTH.json`, `review/sync_manifest.json`, `SYNC.md`). Copy the pattern to a new project; do not invent a second one.

## The rules

1. **One truth file, built, never typed.** `TRUTH.json` copies each design value from the file the solver reads, grouped into sections (envelope, cell, stack, winding …), each with a short hash. Only what no solver file holds (owner requirements, stage list, sign-offs) is kept by hand, in `truth_inputs.json`.
2. **Every picture and document carries a stamp.** A picture is listed in the manifest with the section hashes of what it shows. A document's first ten lines carry `Truth: v<N> <hash>` or a `SUPERSEDED` banner pointing at its replacement. A script that draws a picture stamps it itself; a stamp set by hand is labelled as such and the picture is redrawn when its stage is walked.
3. **The build refuses.** `sync_check.py` runs inside the page build. An unlisted, retired or old-stamped picture, or an unstamped entry document, stops the build. Never bypass it; fix the artefact or retire it. Only the listed entry documents are checked, not every file: say so wherever the count is shown. Picture and document entries in the manifest are written only by the stamping functions (`stamp()`, `doc()`), never by hand.
4. **Unvalidated until the owner signs.** Every block reads "unvalidated" until the owner has walked its stage. Solver checks and critic passes are evidence shown beside that label, never a replacement for it.
5. **A sign-off is tied to hashes.** It is stored with the section hashes of that day. Change a value and the stage reads "changed since sign-off" by itself.
6. **Decisions are written the day they are made**: next file in `decisions/`, the value into its source file, then rebuild the truth. A decision that lives only in chat or agent memory does not exist.
7. **External pictures say how they differ.** An owner's CAD screenshot or a vendor drawing gets `external` plus one written line: what in it differs from the truth.
8. **The critic compares artefacts to each other**, not only numbers to data: every picture and document on the page against the others and against the truth file. Put that sentence in every critic brief.
9. **The check cannot see.** It compares stamps and hashes, not what a picture shows or whether a sentence is true; two correctly stamped pictures can still contradict each other. Never write "in sync" off the check alone: rule 8, then the owner's eyes.
10. **A stamp pins the file too.** The manifest stores each picture's file hash; a hand stamp is frozen to the hash that was looked at, so an edited picture fails. Result files the page reads are fingerprinted in the truth, so a re-run lapses the stages that show them. The fingerprint does not cover the inputs of those files or the code that wrote them: list every file the page builder opens, and say what is left out.
11. **Draw from the solver's own geometry call.** Import the function the solve imports. A picture drawn from a parallel copy of the geometry will miss what the copy lacks (one project's motor: terminal pins, bosses, rim notches went missing).
12. **A file the code still reads is not superseded.** Banner it "SUPERSEDED in part" and name the keys still read and every module that reads them (grep for the loader, then for its callers). Graduate the study's values into the parameter files at the next stage so nothing stale is read.
13. **Neutral status words until the owner signs.** "Meets, self-checked", "redrawn, for you to check"; not "pass", "fixed", "locked". A failed critic pass stays on the page and in the record. A block where the owner decided some values and never decided others reads "decided in part" and names the undecided ones.
14. **A sentence is a claim.** What a solve models, how two pictures differ, how many predictions held: generate the sentence from the geometry and result records in one module that every page and caption imports, or trace it to the line of code and cite that line. Never write it from memory (one project, 21 Nov: the repair of a picture mismatch stated that the solve used A3's drawn artwork; the code used one ring for both options, and the critic failed the page a second time).

## Commands

```bash
python tools/truth.py --check && python tools/sync_check.py   # before any build, publish or claim of "current"
python tools/truth.py                                         # after a source value changed: rewrite TRUTH.json, then re-stamp
python tools/truth.py --sign 3 "the owner's words, quoted"    # only after the owner confirmed stage 3 in chat
```

Never run `--sign` on your own judgment, on a subagent's report, or on silence. The words are the owner's, from chat.

## Requirement or baseline

Every value the owner has spoken to carries a kind in `truth_inputs.json`, shown wherever the value is shown:

- **requirement**: held. A design that misses it is not a candidate, unless the owner agrees to move it. It may still be challenged: say what moving it would buy, with numbers, and let the owner decide.
- **baseline**: the value carried today so the work has one number. Open for trades; a design that misses a baseline is reported with the miss, not rejected.
- **not classified**: the owner has not said. Ask; never guess a kind.

Pages say "requirement" or "baseline" beside the value, never "need" or "must" for a baseline.

## Validating a stage with the owner

The truth is split into stages, walked in order with the owner at the pace the `lockstep` skill sets. For each stage:

1. **Brief**: one picture drawn by a self-stamping script, numbered badges, and one table: *value I carry · kind · what you decided, with date · open question*. Nothing else.
2. **Predict** before any solve: write the expected number and why, then compare.
3. **Record**: the owner's corrections go into the source files and `decisions/`; rebuild the truth; redraw anything whose stamp moved; then `--sign` with the owner's words.

## When sync is already lost

1. Stop adding content.
2. Trace every picture on the page to the code and data that drew it; audit every entry document against the solver's files.
3. Write the mismatches in `SYNC.md`: what disagreed, the truth, status (fixed · labelled · question for the owner).
4. Declare a new version in `truth_inputs.json`, with everything unvalidated.
5. Banner stale documents `SUPERSEDED`; retire wrong pictures in the manifest; write late records for decisions that were never written.
6. Rebuild the page from the truth, have the critic compare artefacts to each other and sentences to code, publish only on a pass, then validate with the owner from stage 1. After each repair the critic runs again on the repair: a fix is new content and can be wrong in a new way.

## Signs you are drifting

- A design value typed into a page builder or a caption instead of read from the truth file.
- A picture reused from an earlier date without checking which geometry module drew it.
- "Locked", "validated" or "final" on a page with no dated owner sign-off behind it.
- A study folder holding the real design while `params/` still holds an older one.
- Two copies of a project (branch and worktree) both being edited.
- A green "pass" or "fixed" chip on something nobody but the author has checked.
- A value typed into the page builder because no result file holds it (label it an estimate, list it in `SYNC.md`).
- A repair that adds an explaining sentence nobody traced to code.
- The same fact worded by hand in two places (a caption and a table row): one will drift.
