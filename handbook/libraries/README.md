---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-26 to 2026-12-10, libraries/AGENT.md, libraries/common/]
---

# Parts libraries

How a benchmark library of bought parts is researched, built, reviewed and published.

## Best current method

1. **Real data only.** Every number is published by the maker or a cited source; derived values only from published numbers (e.g. Km from published Kt and R); no fitted or estimated values. `null` beats a guess.
2. **Completeness.** Collect every quantitative number the source gives, plotted or not; the schema's full field list plus a catch-all for the rest.
3. **Search agents write drops, the builder merges.** Never edit a value by hand; conflicting drops are flagged, never averaged ([agent rules](../../libraries/AGENT.md), [sweep rules](../../libraries/common/prompts/sweep_rules.md)).
4. **Depth comes from the user manual.** Product pages give torque, mass and price; the manual has the motor table and inertia. Find it yourself ([manual hunt](methods/manual-hunt.md)).
5. **Exhaustive, then stop.** Coverage spaces with an honest saturated verdict; nightly agents keep looking until every space is saturated, then tell the owner.
6. **Blind spot checks.** A different context checks each drop against its sources (5+ records per drop), plus every flagged or derived value.
7. **Bought parts only.** The owner's own designs never enter a library.
8. **Cost and sourceability sit next to performance** in every view.
9. **The explorer page is judged by trust and scan speed** ([explorer rules](methods/explorer-rules.md)).

## Methods

- [Manual hunt](methods/manual-hunt.md): finding the maker's user manual and reading the motor tables.
- [Explorer rules](methods/explorer-rules.md): fields, families, photos, colours and links on a library page.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Where this knowledge lives today

To be folded in here during the harvest:

- [`libraries/README.md`](../../libraries/README.md)
- [`libraries/AGENT.md`](../../libraries/AGENT.md)
- [`libraries/common/README.md`](../../libraries/common/README.md)
- [`libraries/common/prompts/sweep_rules.md`](../../libraries/common/prompts/sweep_rules.md)
- [`libraries/skills/library-start/SKILL.md`](../../libraries/skills/library-start/SKILL.md)
