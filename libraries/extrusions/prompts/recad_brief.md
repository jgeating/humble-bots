# Brief: re-draw extrusion sections from the maker's drawing ("re-CAD")

For: any model agent (Gemini, ChatGPT, Claude), started by the owner's `/delegate` or the overnight runner. Self-contained.
Owner, 2026-12-16: "I just want you to work out the process, and then swap out images with these re-cadded views."

## What you make

For one profile record of the closed-profile library (`libraries/extrusions/data/extrusions.json`), one file
`libraries/extrusions/recad/<record id>.json`: the maker's dimensioned section drawing rebuilt as a small parametric
sketch (rectangles, circles, slots, polygons, added and cut, plus fillets), like a CAD sketch. The build turns it into
the profile's picture everywhere on the site (gallery, cards, hover, detail), drawn to scale in one house style, and
computes area, kg/m and stiffness from it. **Change nothing else**: no drop, no data file, no page, no other record.

## Inputs (per profile)

- The record: `id`, `outer_w_mm`, `outer_h_mm`, `bore_mm`, `corner_hole_*`, `mass_kg_m`, `drawing.url`, `notes`, `flags`.
- The maker's drawing at `drawing.url` (an image, or a page of a PDF). Fetch politely: 1 request per second per host,
  respect robots.txt, stop a host at its first 403 or 429, never log in. **Keep the drawing in your scratch folder,
  never in the repository** (the library agent can hand you the copies it already holds).
- Pick the work list with
  `python3 -c "import json;[print(r['id'],r['drawing']['url']) for r in json.load(open('libraries/extrusions/data/extrusions.json'))['profiles'] if not r['calc'].get('svg') and (r.get('drawing') or {}).get('url')]"`.
  Do first: records with a published `mass_kg_m` (they can be checked), then sizes whose die another maker prints with
  kg/m (see `reference` below), then one size per series.

## Tools (Python with shapely, numpy, scipy, Pillow: the geometry venv `.venv-cad` of the private checkout has them)

```bash
T=libraries/extrusions/tools
python3 $T/recad_overlay.py grid    <drawing.png> <W> <H> --out grid.png   # the drawing with a mm grid on it
python3 $T/recad.py libraries/extrusions/recad/<id>.json                 # compile + checks, writes "compiled"
python3 $T/recad_overlay.py overlay libraries/extrusions/recad/<id>.json <drawing.png> --out ov.png --save
```

`grid` finds the dark profile, prints px per mm in x and y, and draws a 1 mm grid (5 and 10 mm lines labelled, labels
centred on their line) whose origin is the **envelope centre**. `overlay` paints our section on the drawing: grey
where both agree, blue where only the maker has metal, red where only we do. Crop with `--crop x0 y0 x1 y1` when the
page holds several drawings.

## The file

```jsonc
{
 "id": "omar_tierod_pnm8932",                 // the record id, exactly
 "maker": "Omar",                             // short maker name, shown in the caption "re-drawn from Omar drawing"
 "source": {"url": "<the drawing>", "page": "<page or PDF it sits in, with page number if a PDF>",
            "kind": "image|pdf", "accessed": "YYYY-MM-DD"},
 "by": "gemini",                              // you; "checked_by" stays null (a different agent fills it)
 "checked_by": null,
 "reference": {"id": "<record id>", "why": "..."},   // optional: the same die from a maker that prints kg/m
 "params": {"D": [36, "dim"], "rf": [1.0, "scaled"], "L": ["E - B", "derived"]},
 "sketch": [ {"add": {...}}, {"cut": {...}, "sym": "xy"} ],
 "fillet": {"concave": "rf"},                 // optional
 "notes": "what is printed, what is scaled and at what px/mm, what is left out"
}
```

- **Units** mm. **Origin** at the bore centre (it need not be the envelope centre), y up.
- **params**: `[value, source]`, source one of `dim` (printed on the drawing), `table` (the maker's size table or
  text), `scaled` (measured off the drawing), `std` (a standard), `derived` (an expression of earlier params). A value
  may be an expression: `+ - * / **`, `sqrt`, `sin cos tan` (degrees), `asin acos atan2`, `min max abs`, `pi`.
  Name `bore` the main bore diameter: the wall check uses it.
- **shapes** (every number may be an expression):
  `{"rect": [cx, cy, w, h], "r": corner_radius}`, `{"circle": [cx, cy, d]}`,
  `{"slot": [x1, y1, x2, y2, width]}` (a stadium: round ends), `{"poly": [[x, y], ...]}`.
- **steps** run in order: `add` unions, `cut` subtracts. `"sym"` copies the shape before it is used: `"x"` mirror in
  the x axis, `"y"` in the y axis, `"xy"` both (4 copies), `"rot2"`, `"rot4"` (turns about the origin).
  `"rotate": deg` turns the shape first. Cut through an outer face with a shape that pokes 0.01 mm past it.
- **fillet** `convex` rounds every outward corner, `concave` every root and cavity corner, of the finished section.
  Use them for the small undimensioned radii only; give printed radii on the shapes (`rect` `r`, `slot`, `circle`).
- Leave the `compiled` block to `recad.py`. It holds the loops, a hash of the sketch and the checks; the build refuses
  a file whose sketch changed after it was compiled.

## Process

1. **Read the drawing.** List every printed dimension with what it spans. Which are the envelope? The bore? Hole
   pitch, hole diameter, slot widths, radii? Check them against the record's numbers; the record's envelope must
   equal the drawing's (the build refuses a section whose extent is more than 0.05 mm off).
2. **Is it to scale?** Run `grid`. Measure three printed dimensions on the grid. If they agree with their printed
   values within 3 %, the drawing is to scale and you may scale the rest off it. If not (e.g. Omar PNC32: printed
   18.5 and 39 measure 21 and 41), it is a schematic: take scaled values from the nearest printed feature's local
   scale and say so in `notes`; expect a larger overlay mismatch and keep the record unchecked.
3. **Sketch the solid like a CAD sketch**: the envelope body first, then lugs and ribs (`add`), then cavities, slots
   and holes (`cut`), the bore last. Printed numbers go in as `dim`; never round them. Use symmetry only where the
   drawing shows it. Measure with grid lines, not with the labels.
4. **Compile** with `recad.py`. It must print no `PROBLEMS`. Read its checks: `envelope` exact, `area_mm2`,
   `mass_kg_m` (at the alloy's density), `mass_vs_published` when the maker prints kg/m (must be within 3 %),
   `mass_vs_reference`, `min_bore_wall_mm` (must not be below a printed wall).
5. **Overlay** and look at the picture. Blue or red bands of even width along every edge are the maker's line weight:
   fine. A blue or red **block** is a wrong feature: move it, resize it, recompile, overlay again. Aim for
   `xor_beyond_tol` under 5 % and `dev_p99_mm` under 1.5 mm; on a schematic drawing (step 2) say why it is higher.
   Save the final overlay with `--save` (it is kept only while the sketch is unchanged).
6. **Look at the result** the reader will see: rebuild (`python3 libraries/extrusions/build_extrusions.py`) and open
   `libraries/extrusions/svg/<id>.svg` next to the maker drawing. Same shape, same features, nothing missing that
   changes the area by more than about 1 %?

## When the drawing is unclear

- A feature you cannot read (thread ribs inside a screw channel, a lip hook, a tiny chamfer): leave it out, name it
  in `notes`. Never invent a feature the drawing does not show.
- Two printed numbers disagree with each other or with the record: do not file; write one line in your report.
- The drawing is for a series with lettered dimensions (d, E, T, F) and a size table: you may draw one size per row of
  the table only when every feature that matters to the area is in the table; otherwise draw nothing for that series.
- No drawing, a photo only, or a drawing too small to read (under about 4 px per mm): skip, say so in the report.
- The maker prints kg/m and your section misses by more than 3 % after a careful overlay: keep the file, report the
  miss; do not tune scaled values just to hit the number.

## Worked example 1: tie-rod tube, Omar PNM8932 (simple, all main sizes printed)

Drawing prints tube OD 36, bore 32, lug width 10, envelope 57.5, and 39.5 / 53.2 across the slot ends; the PDF page
says the slots are A x B = 6.5 x 6.85. Root fillets about 1 mm on the grid.

```json
{"id": "omar_tierod_pnm8932", "maker": "Omar",
 "source": {"url": "https://www.omar-alluminio.it/images/PNM8932.jpg", "page": "https://www.omar-alluminio.it/Tubi-alluminio-calibrati-per-cilindri.pdf", "kind": "image", "accessed": "2026-12-15"},
 "by": "claude", "checked_by": null,
 "params": {"D": [36, "dim"], "bore": [32, "dim"], "E": [57.5, "dim"], "C": [10, "dim"], "A": [6.5, "table"],
            "rin": [19.75, "derived"], "rout": [26.6, "derived"], "rf": [1.0, "scaled"]},
 "sketch": [
  {"add": {"circle": [0, 0, "D"]}},
  {"add": {"slot": [0, 0, 0, "E/2 - C/2", "C"]}, "sym": "rot4"},
  {"cut": {"slot": [0, "rin + A/2", 0, "rout - A/2", "A"]}, "sym": "rot4"},
  {"cut": {"circle": [0, 0, "bore"]}}],
 "fillet": {"concave": "rf"},
 "notes": "rin = 39.5/2, rout = 53.2/2 (printed). Root fillet scaled."}
```

Result: envelope 57.50 x 57.50 exact, 469 mm², 1.27 kg/m, thinnest wall 2.0 mm; overlay 2.5 % beyond 0.5 mm, 99 % of
the mismatch within 0.7 mm. Omar prints no kg/m: unchecked.

## Worked example 2: square ISO 15552 barrel with sensor slots, Omar PNR9950 (printed outline, scaled slots)

Printed: envelope 60.3, R6 corners, bore 50, hole pitch 46.5, holes 7.525, 26 between the side slots. Scaled at
6.1 px/mm: T-slots (opening 3, lip 1.5, cavity 6.5 x 4), top groove 10 x 2.8, bottom slots at x = ±13. The first try
put the bottom slots at ±15.5 and the overlay showed a blue block outboard of each slot and a red block inboard: moved
to ±13, mismatch fell from 5.5 % to 1.3 %.

```json
{"id": "omar_square_pnr9950", "maker": "Omar",
 "source": {"url": "https://www.omar-alluminio.it/images/PNR9950.jpg", "page": "https://www.omar-alluminio.it/Tubi-alluminio-calibrati-per-cilindri.pdf", "kind": "image", "accessed": "2026-12-15"},
 "by": "claude", "checked_by": null,
 "params": {"W": [60.3, "dim"], "R": [6, "dim"], "bore": [50, "dim"], "B": [46.5, "dim"], "dh": [7.525, "dim"],
            "ys": [13, "derived"], "so": [3.0, "scaled"], "sl": [1.5, "scaled"], "sw": [6.5, "scaled"], "sd": [4.0, "scaled"],
            "tw": [10, "scaled"], "td": [2.8, "scaled"], "xb": [13, "scaled"]},
 "sketch": [
  {"add": {"rect": [0, 0, "W", "W"], "r": "R"}},
  {"cut": {"circle": [0, 0, "bore"]}},
  {"cut": {"circle": ["B/2", "B/2", "dh"]}, "sym": "xy"},
  {"cut": {"rect": ["W/2 - sl/2 + 0.01", "ys", "sl + 0.02", "so"]}, "sym": "xy"},
  {"cut": {"rect": ["W/2 - sl - sd/2", "ys", "sd", "sw"]}, "sym": "xy"},
  {"cut": {"rect": ["xb", "-W/2 + sl/2 - 0.01", "so", "sl + 0.02"]}, "sym": "y"},
  {"cut": {"rect": ["xb", "-W/2 + sl + sd/2", "sw", "sd"]}, "sym": "y"},
  {"cut": {"rect": [0, "W/2 - td/2 + 0.01", "tw", "td + 0.02"]}}],
 "fillet": {"concave": 0.3},
 "notes": "ys = 26/2. Slots scaled off the drawing at about 6 px/mm (+/-0.4 mm)."}
```

Result: 60.30 x 60.30 exact, 1254 mm², 3.37 kg/m, thinnest wall 1.6 mm (side slot to bore); unchecked (no kg/m).

## A `reference`

Makers often share dies. When another record prints the same main dimensions **and** a kg/m (e.g. Omar PNM9050 and
INOMETA ID57 d50: OD 55, pitch 46.5, ear 13.5, hole 7.4), add `"reference": {"id": ..., "why": ...}`. `recad.py`
reports `mass_vs_reference`; it is shown on the picture ("same-die kg/m -0.4 %") but does not tick the record.

## Report back (one block per profile, nothing else)

`id · printed dims used · scaled dims and px/mm · envelope ok · area · kg/m · vs published / reference · thinnest wall ·
overlay xor_beyond_tol and dev_p99 · to scale yes/no · left out`. Then the files you wrote. Then anything unclear.
