# Gates: the owner's checklist

Tick each before the agent moves to the next phase.

## 1. Intent, constraints, requirements
- [ ] I've read `BRIEF.md` and it says what I want.
- [ ] The outline and mounting holes come from my CAD (or I've given sizes).
- [ ] I know roughly what the fab charges for this kind of board.

## 2. Concept development
- [ ] The hub shows the schematic and I understand the main blocks.
- [ ] `check.py` passes and `seed_faults.py` catches every planted fault (both shown on the hub).
- [ ] I've commented on the architecture, and my comments are decisions in `BRIEF.md`.

## 3. Detailed design
- [ ] DRC: 0 errors, 0 unconnected, 0 parity issues, with the fab's rules.
- [ ] At least two fresh reviewers, one on another AI model; each found at least 80 % of package B's faults.
- [ ] No open BLOCKER or MAJOR in `FINDINGS.md`; `OPEN_ITEMS.md` is empty.
- [ ] Simulations for the risky parts are on the hub.

## 4. Gerbers, BOM, CPL and the quote
- [ ] BOM and CPL checked against the schematic and the fab's parts data.
- [ ] The quote tool's price, surcharges and placeable parts are what I expected.
- [ ] I've checked the pin-1 picture against the fab's placement preview.
- [ ] I've said go, in writing, and the release files are hashed.
- [ ] Placement confirmation is manual, and I'll watch my inbox for a day.
