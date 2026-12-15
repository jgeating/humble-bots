# PCBA starter kit

A small, working copy of the process in [`../PROCESS.md`](../PROCESS.md): design intent as code, checks that are
proven by planted faults, blind review packages, and a hub page for the owner. The example board is a 12 V
power indicator; replace it with yours.

Needs Python 3 (nothing else to install). KiCad 9 for the drawing; an AI coding agent (Claude Code or similar)
is the easiest way to drive it.

```bash
python3 check.py          # check the design intent; writes connection_table.md
python3 seed_faults.py    # plant 9 mistakes, confirm the checker catches all 9
python3 make_review.py    # blind review packages: review/A (real), review/B (planted faults), review/KEY_B.md
python3 build_hub.py      # the owner's page: hub/index.html
```

| File | What it is |
|---|---|
| `AGENT.md` | Instructions for an AI agent: the four phases, gates and rules. Point your agent at it. |
| `CHECKLIST.md` | The gates, as a checklist for the owner. |
| `BRIEF.md` | What the board must do, its envelope, dated decisions. |
| `design_spec.py` | The one truth: every part, every pin's net, ratings, datasheet source. |
| `DESIGN_NOTES.md` | What each block must do, for reviewers. |
| `check.py` | Checks: completeness, polarity, voltage ratings, TVS, LED current, resistor power; KiCad netlist vs intent. |
| `seed_faults.py` | Proves each check works by planting a fault it must catch. |
| `make_review.py`, `REVIEWER_PROMPT.md` | Blind review packages and the prompt to give each reviewer. |
| `FINDINGS.md`, `OPEN_ITEMS.md` | Every finding and what was done; decisions waiting on the owner. |
| `build_hub.py` | Builds `hub/index.html` from all of the above plus the pictures in `hub_img/`. |
| `example_netlist.xml` | A KiCad netlist of the example, to try `python3 check.py --netlist example_netlist.xml`. |

The checks are deliberately few. Add one for every mistake you find, and a planted fault for each check.
