---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-15]
---

# Schematic redraw for human review

**Use it when:** drawing or redrawing any schematic a person will review by eye.
**Result you get:** each function reads as a circuit; the netlist is unchanged and proven so.

## Steps

1. Lay out each function as a circuit: signal left to right, supply up, ground down; dividers, gate drives, filters and feedback wired together with real wires.
2. Keep net labels for rails, buses and links between blocks only.
3. Gate every redraw:
   - netlist equals design intent, pin by pin (compare against the intent file);
   - automatic drawing checks: no wire through a symbol, no unmarked crossing or overlap, no text collisions; each check proven by planted faults it must catch;
   - look at every rendered sheet yourself;
   - a fresh agent reads the circuit from the pictures alone and writes what it does; compare with intent.
4. Send the owner the rendered sheets, not the file.

## Check it worked

Netlist diff empty; drawing checks clean and catching their planted faults; the fresh reader's description matches intent.

## Known limits

- Auto-placed wires go wrong easily; expect several rounds on a dense sheet.
