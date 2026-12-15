# fans/tools: P-Q curves from vector PDFs (moved from the 2026-12-15 collector's scratch)

Needs PyMuPDF and numpy in a separate tools environment (not the pinned solver environment). Run with `python -I`.

| script | what |
|---|---|
| `pq_vector.py` | read P-Q curves from the vector chart paths of a PDF page: `charts(page)` gives frames, axis fits and curves in data units; `ends(c)` (shut-off pressure, free-air flow), `match`, `by_rank`, `sample(c)` gives 9 points |
| `add_pq_catalog.py` | add curves to existing records from a catalogue PDF by matching each curve's ends to the record's airflow and pressure |
| `overlay.py` | render a page's charts with the sampled points in red, for the visual check |
| `write_drop.py` | wrap record lists into a drop envelope |

Checked on Sunon and San Ace: curve ends match the catalogue tables within 0.3 % on average. Tests still to add (process notes, proposal 1).
