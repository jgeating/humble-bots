---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-21 to 2026-12-09]
---

# Process: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Version chips that track edits, not truth

**Symptom:** every block looks current, but pictures show different designs.
**Cause:** the stamp records when a block was edited, not which truth version it was drawn from.
**Workaround:** stamp the truth version on every picture and fail the build on a mismatch ([single-truth](methods/single-truth.md)).

## Critic scoped to numbers only

**Symptom:** the critic passes, yet two pictures show different shapes.
**Cause:** it compared numbers with stored data, never pictures or documents with each other.
**Workaround:** give the critic the cross-picture consistency check explicitly.

## Answers turned into decisions

**Symptom:** the owner stops answering questions.
**Cause:** each answer got formalised (truth bump, sign-off request) faster than the design settled.
**Workaround:** treat answers as exploration ([value-levels](methods/value-levels.md)).

## Auto-detection over known values

**Symptom:** a tool's detected parameter is wrong and nothing flags it.
**Cause:** the value the owner's document gave was never passed in.
**Workaround:** pass every documented value as a forcing flag and compare measured values against the document.
