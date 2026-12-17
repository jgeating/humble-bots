---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-08 to 2026-12-16]
---

# Process

How work moves through git: evidence tiers, single truth, PR rules, decisions; and how we pace design work with the owner.

## Best current method

1. **Pace to the owner.** Default is lockstep: one small step, one picture, one question, wait. When the owner hands over a block and steps away, run the whole block without asking and end with a decision log. See [lockstep-and-autonomous-blocks](methods/lockstep-and-autonomous-blocks.md).
2. **Explore laterally first.** 2-4 complete, buildable concepts side by side with first-order numbers before drilling into one; show what was screened out and why. See [explore-laterally](methods/explore-laterally.md).
3. **Label every value:** requirement, locked, baseline or exploration. An answer in a trade is exploration until the owner says otherwise; never push toward locking. See [value-levels](methods/value-levels.md).
4. **First order until told otherwise:** correct physics and sizing; no tolerance stacks, fits or quotes in early phases.
5. **Validate adversarially.** Every gate ends with an independent critic that sees code and data, not the author's conclusions; never inherit another run's numbers unchecked. Before showing the owner a tuned result, diagnose and score it on a scripted battery. See [critic-gates](methods/critic-gates.md).
6. **Progress over process.** If a process rule would stall work, do the work and label it ("non-blind", "unreviewed").
7. **Once the owner settles a choice, it's settled.** Report a finding against it in one line; push a fix only for a real failure in use.
8. **One truth.** Every picture, number and page names the truth version it came from; a new version regenerates or removes every picture. See [single-truth](methods/single-truth.md).
9. **Use the owner's documents first.** Every value a supplied document states is a fixed input, cross-checked against anything measured.
10. **Learning thrusts leave the project.** Reusable methods go to the shared handbook and skills; project numbers stay in the project.

## Methods

- [lockstep-and-autonomous-blocks](methods/lockstep-and-autonomous-blocks.md): pace with the owner, and when to stop checking in
- [explore-laterally](methods/explore-laterally.md): concept matrix before any deep dive
- [value-levels](methods/value-levels.md): requirement, locked, baseline, exploration
- [critic-gates](methods/critic-gates.md): validation, first-order phase, scripted batteries
- [single-truth](methods/single-truth.md): keeping pictures, numbers and pages in sync
- [node-graph](methods/node-graph.md): engineering as a graph of markdown node contracts (pilot)

## Where this knowledge lives today

To be folded in here during the harvest:

- [`protocol/PROTOCOL.md`](../../protocol/PROTOCOL.md)
- [`protocol/TIERS.md`](../../protocol/TIERS.md)
- [`skills/single-truth/SKILL.md`](../../skills/single-truth/SKILL.md)
- [`protocol/decisions/0001-protocol-v1.md`](../../protocol/decisions/0001-protocol-v1.md)
