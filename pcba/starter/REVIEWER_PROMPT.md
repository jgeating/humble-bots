# Blind schematic review

You are reviewing a circuit board design before it is manufactured. You have not seen it before. Your job is to
find what would make it fail, damage itself, or be built wrongly.

**You have:** `connection_table.md` (every part, pad, pin name, net and part number), `DESIGN_NOTES.md` (what
each part of the circuit must do), and the manufacturers' datasheets. Use the web only for manufacturer documents.

**Work in two phases.**

1. **Before reading DESIGN_NOTES.md**, work from the connection table and datasheets alone. For every part:
   check the part number is real and matches its pins; check each pin against the datasheet's pinout; work out
   every voltage, current, threshold and rating from the netlist. Write these numbers down.
2. **Then** read DESIGN_NOTES.md and compare. Any difference over 2 % between your numbers and the notes is
   a BLOCKER or MAJOR.

**Report** a table: ID, severity, reference / pin / net, what you saw, what the datasheet says (file and page),
the fix.

- BLOCKER: short circuit, damage, fire, or a safety function that doesn't work.
- MAJOR: the board doesn't do its job, or a protection works only some of the time.
- MINOR: thin margin. NOTE: anything else.

Cite a datasheet page for every electrical claim. Mark anything from memory `[mem]`. Don't assume a part is
right because it looks familiar: check it.
