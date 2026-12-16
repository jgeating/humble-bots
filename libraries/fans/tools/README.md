# fans/tools: P-Q curves from vector PDFs (moved from the 2026-12-15 collector's scratch)

Needs PyMuPDF and numpy in a separate tools environment (not the pinned solver environment). Run with `python -I`.

| script | what |
|---|---|
| `pq_vector.py` | read P-Q curves from the vector chart paths of a PDF page: `charts(page)` gives frames, axis fits and curves in data units; `ends(c)` (shut-off pressure, free-air flow), `match`, `by_rank`, `sample(c)` gives 9 points |
| `add_pq_catalog.py` | add curves to existing records from a catalogue PDF by matching each curve's ends to the record's airflow and pressure |
| `overlay.py` | render a page's charts with the sampled points in red, for the visual check |
| `write_drop.py` | wrap record lists into a drop envelope |
| `pq_hybrid.py` | vector charts the reader above misses: frame from grid lines (dashed too), curves as stroked or thin filled subpaths, tick labels from text or OCR (outlined glyphs, CAD strokes) pinned to the grid; `pick()` takes the curve whose ends match a table row (10 %, 5 % on multi-curve charts) |
| `pq_fill.py` | fill records for one maker: each record's own datasheet PDF from the private vendor-files (or `--catalog FILE URL`: one catalogue, pages naming the model), `--ov DIR` writes overlays for the eye check, `--shard i/n` to run in parallel |
| `pq_color.py`, `pq_img_fill.py` | raster chart images with one colour per curve (maker web pages): axes from `pq_raster.py`, curves split by hue; `pq_img_fill.py map.json out.json` with `[{"id", "image", "url", "page"}]` |

Checked on Sunon and San Ace: curve ends match the catalogue tables within 0.3 % on average. Tests still to add (process notes, proposal 1).
Round 3 (2026-12-16, `pq_hybrid` + `pq_fill`): Xinruilian, Qualtek, Jamicon, Delta, Comair, Same Sky, Sunon, Nidec; worst-end error median about 0.2-1.3 % per maker.
Needs RapidOCR, onnxruntime, opencv-python-headless besides PyMuPDF and numpy.
