---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-08, 2026-11-10, 2026-11-29, 2026-12-09; project lessons 2026-11-22 to 2026-12-01]
---

# Critic gates and validation

**Use it when:** any engineering gate ends, or before any result reaches the owner.
**Result you get:** numbers that were independently re-derived, labelled honestly, at the depth the phase needs.

## Steps

1. **Independent critic at every gate:** a separate context (subagent or another model) that sees the code and data but not the author's conclusions.
2. **Never inherit a number** from another agent or an older run until it is independently re-derived. Report refuted and unverified items plainly.
3. **Match the phase.** In first-order sizing: correct physics and sizing only; no tolerance stack-ups, detailed fits or fab quotes, and critics don't raise detail-level findings.
4. **Don't stall on process.** If blind review, recusal or a missing clean session would stop work, do it anyway and label it ("non-blind", "unreviewed"); keep it honest with labels, not idling.
5. **Settled choices stay settled.** Steer critics away from re-litigating the owner's picks; one line per finding against a settled choice, a fix only for a real failure in use (breaks, clashes, can't be assembled).
6. **Tuning something the owner judges by feel:** find the physical cause first, score candidates on a scripted battery (with seeds), keep a baseline of what the owner last liked, never stack untested changes, and show only a version that clearly beats it, with before/after numbers.
7. **FEA claims** carry a mesh sensitivity study.
8. **Critic before reporting.** Milestone and headline numbers wait for the critic. Before it is back, send pictures and facts; if a number has to travel anyway, it carries "unreviewed" at every hop, and downstream sessions don't build on it.
9. **Verdicts rest on the as-built state.** A fix that is not yet decided is a switch labelled "assumed", never folded into the verdict. Name which fix removes which part of a problem.
10. **A sentence is a claim.** Prose about what a model or solve does is generated from the data or traced to a line of code, never written from memory; the critic checks sentences as well as numbers. Quote the code, not a summary of it.

## Why

Earlier work carried inflated safety factors, fudge-factor boundary conditions and loosened check thresholds that looked verified. Separately, three tweak-and-show rounds in a row got worse; one diagnose-then-battery round got "much better". A "provisional" number sent before the critic reached two readers within minutes and was wrong, and a page sentence written from memory about what a solve modelled was false.

## Known limits

- A critic from the same model family is weaker evidence than one from another model; see the evidence tiers in the protocol.
