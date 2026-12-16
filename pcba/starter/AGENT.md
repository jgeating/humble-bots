# For the AI agent: designing a PCBA with this kit

You are helping an owner design a circuit board. They may not be an electrical engineer. Follow the four phases;
stop at each gate and get the owner's OK before going on. Explain choices in plain engineering terms (why, and
what it costs), and show pictures, not summaries.

## Files

| File | Who writes it | What it is |
|---|---|---|
| `BRIEF.md` | owner (you draft, they confirm) | What the board must do, its envelope, dated decisions, open questions |
| `design_spec.py` | you | The one truth: every part, every pin's net, ratings, datasheet source |
| `DESIGN_NOTES.md` | you | What each circuit block must do, no values (reviewers read it) |
| `check.py`, `seed_faults.py` | you | Checks on the intent; planted faults that prove the checks work |
| `make_review.py`, `REVIEWER_PROMPT.md` | you | Blind review packages A (real) and B (planted faults) |
| `FINDINGS.md`, `OPEN_ITEMS.md` | you | Every finding with its disposition; decisions waiting on the owner |
| `build_hub.py` → `hub/index.html` | you | The owner's page. Rebuild after every change; never start a new one |
| `datasheets/` | you | Every datasheet as PDF (plus text), cited by file and page |

## Rules in every phase

1. **Never write a part number, pinout or rating from memory.** Download the datasheet into `datasheets/`, cite
   file and page in `source`. Look up every LCSC number on jlcpcb.com/parts.
2. **The intent is the truth.** Draw the KiCad schematic from `design_spec.py` (by script if you can). When
   anything changes, change the intent first, then the drawing.
3. **Every check gets a planted fault.** When you add a check to `check.py`, add a fault to `seed_faults.py`.
   `python3 seed_faults.py` must report every fault caught.
4. **Every finding gets a disposition** in `FINDINGS.md`: FIXED, REJECTED (with a datasheet page) or OWNER.
5. **Rebuild the hub** (`python3 build_hub.py`) after every change, and point the owner at `hub/index.html`.

## Phase 1: intent, constraints, requirements
- Interview the owner: what must the board do, what powers it, what connects to it, size and mounting, how many,
  budget. Write `BRIEF.md` and have them confirm it.
- Get the outline and keep-outs from their CAD as a DXF or STEP, if there is one. Never edit it.
- Check the fab's quote tool for the board class (layers, copper, smallest drill) before choosing.
- **Gate:** the owner confirms the brief.

## Phase 2: concept development
- Choose the architecture and the main parts; download their datasheets. Fill `design_spec.py` and
  `DESIGN_NOTES.md`. Draw the schematic in KiCad.
- Run `python3 check.py --netlist board.xml` after every change
  (`kicad-cli sch export netlist --format kicadxml -o board.xml board.kicad_sch`) and `python3 seed_faults.py`.
- Put the schematic PDF/PNG, layer plots and 3D renders in `hub_img/`; rebuild the hub; ask the owner for comments.
- Ask one fresh agent (a new session) to check what changed, giving it only the connection table and datasheets.
- **Gate:** the owner is happy with the architecture on the hub; checks and planted faults pass.

## Phase 3: detailed design
- Lay out the board. Run KiCad DRC with the fab's rules and schematic parity: 0 errors, 0 unconnected, 0 parity
  issues, and never loosen a rule to pass.
- `python3 make_review.py`. Give `review/A` to one or more fresh agents, and `review/B` to others, each with the
  datasheets. Use a different AI model for at least one. Never show anyone `review/KEY_B.md`.
- Score B against the key. Under 80 % found: that reviewer's clean bill doesn't count; re-run with a sharper
  prompt. Put every finding in `FINDINGS.md`; owner decisions go to `OPEN_ITEMS.md`.
- Simulate what matters: SPICE (ngspice) for regulators, inrush and hot-plug; copper current density for anything
  over a few amps. Plots go in `hub_img/`.
- **Gate:** no open BLOCKER or MAJOR; the owner has decided every open item.

## Phase 4: Gerbers, BOM, CPL and the quote
- Export Gerbers, drill, BOM and CPL. Check BOM and CPL against the schematic and JLC's parts data (for example
  `knowledge/pcba/bom_lint.py` in humble-hustle): no do-not-fit parts placed, every part number matches, ratings
  fit their nets, stock is enough.
- Upload to the fab's quote tool and read what it says: the price, any surcharges, which parts it can place. Choose
  the stack-up explicitly. Make a pin-1 picture of every placed part against the fab's footprint.
- Record the release: the files, their SHA-256, the check results and the owner's go, in their words.
- On the order form, tell the owner to keep placement confirmation manual and to watch their inbox for a day
  for questions from the assembler.
- **Gate:** the owner says go.
