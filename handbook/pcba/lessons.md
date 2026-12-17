---
owner: electrical
status: working
last_reviewed: 2026-12-17
sources: [owner feedback 2026-11-14 to 2026-12-16, vendor quote tools read 2026-11-26/27, JLCPCB order form 2026-11-15]
---

# Circuit boards: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-16 **A board page on the public site showed the old board's top, with connectors since replaced, under a caption about its bottom; the owner caught it** → before publishing, open every picture beside its caption and check it against the current design; take renders from the hub that is rebuilt on each change, not from older copies ([PCBA page](../../pcba/index.html)).
- 2026-12-15 **The public page described an encoder knob as motorized** → write each board's one-line summary from its brief, never from a guess, and have the owner read the summaries before publishing.
- 2026-12-15 **One board went by two names and the public page showed it twice, which confused readers** → one name per board on anything public; give any other name once, in brackets, on that board's page.
- 2026-12-15 **The starter kit's checker crashed on a planted unknown net instead of reporting it** → planted faults also prove a checker fails cleanly: after a completeness failure it reports and stops ([starter `check.py`](../../pcba/starter/README.md)).
- 2026-12-15 **Schematics drawn as every pin to a named label made the owner chase names; earlier wired redraws went wrong** → draw wires by function, labels only for rails/buses/links, and gate every redraw ([schematic redraw](methods/schematic-redraw.md)).
- 2026-11-29 **Fab feedback was scattered in email** → one living manufacturability record, updated after every quote, order or fab email, read before choosing a stackup ([JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).
- 2026-11-27 **A per-board number (stack height ÷ boards) was quoted as "board thickness" and confused the question** → say exactly what each number is.
- 2026-11-27 **A search-result page claimed a stackup was unavailable; the live quote tool offered it** → the live quote tool beats any page, search snippet or cost model.
- 2026-11-27 **Board choice asked between two stackups** → the one the fab makes as standard wins; if equal, the thinner.
- 2026-11-27 **Simulation assumed 70 µm on every layer; the fab's 2 oz inner copper is 61 µm** → take finished copper per layer from the fab's stackup table before computing resistance (about +7 % R here).
- 2026-11-27 **Yesterday's 100/500-piece price included an expedite fee** → read prices at standard build time and say so.
- 2026-11-26 **A single-layer picture hid how coil turns chain through vias** → every layer picture is a toggle through all layers with each via labelled by the layers it joins ([layer views](methods/layer-views.md)).
- 2026-11-26 **Vias were placed on coil legs** → in coil artwork no vias on the torque-producing legs; one evenly pitched row in the outer end-turn zone ([gotchas](gotchas.md)).
- 2026-11-15 **The fab's order form overturned four design-record assumptions: Economic assembly refused a radio module and an LGA IMU; 0.2 mm via holes added a charge (with a Kelvin test and higher-Tg material switched on with them); the prepreg wasn't the assumed one until the stackup was specified; tariff (DDP) added 35 % on PCB + SMT** → walk the quote form with the real BOM and Gerbers before freezing parts, via size or stackup ([gotchas](gotchas.md), [JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).
- 2026-11-14 **The owner found silkscreen overlaps in his own review; 58 silk warnings had been called cosmetic** → every DRC warning is a finding; silk overlaps nothing; never ship an accepted-warning count.
- 2026-11-14 **Pin legends enlarged to 1.0 mm no longer fitted and scattered across the board** → legends beside their connector or in one aligned table; 0.8 mm text is fine; when a requested change makes the layout worse, show the picture and say so before finishing.
