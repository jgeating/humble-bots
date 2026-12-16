# Brief: machine model catalog (specs, link, photo)

You get a JSON list of machine makers, each with the models that local job shops say they run (as the shops spelled
them). For each model, from the MAKER's own pages first (product page, spec sheet PDF, brochure; for discontinued
models the maker's archive, the maker's legacy spec PDF, or a reputable used-machine listing that prints the full spec
table), record:

```json
{"maker": "Haas", "model": "UMC-750", "model_page": "https://www.haascnc.com/machines/...", "image": "https://...jpg",
 "image_page": "page the image is on", "type": "cnc_mill_5ax", "axes": 5,
 "travel_mm": [762, 508, 508], "table_mm": [null, null], "spindle_rpm": 8100, "spindle_kw": 22.4, "taper": "CAT40",
 "tools": 40, "rapid_m_min": 30.5, "bar_mm": null, "swing_mm": null, "turn_len_mm": null,
 "laser_kw": null, "sheet_mm": [null, null], "tonnage_t": null, "bend_len_mm": null,
 "control": "Haas NGC", "status": "current | discontinued", "years": "2014-", "stated": "30 x 20 x 20 in",
 "spec_page": "https://... (where the numbers are)", "notes": "", "accessed": "2026-12-16"}
```

- Fill only the fields that suit the machine type; null beats a guess. Metric: convert inch values (x25.4), keep the
  original text in `stated`. Mill travels as X,Y,Z. Lathes: swing over bed, max turning length, bar capacity.
- `model` exactly as given (the builder matches on it); if the shop's spelling is a known model under another name,
  add `"canonical": "<maker's own model name>"`. If it isn't a machine model at all (a series name, a typo you can't
  place), set `"status": "unplaced"` with a note.
- `image`: a direct URL to the maker's own product photo (jpg/png/webp) as it appears on its page. No logos, no
  stock photos, no used-dealer photos of a worn unit unless nothing else exists (then say so in notes). Do not
  download images.
- Work maker by maker: find the maker's product index once, then fetch each model page. Prefer fetching over web
  search; the search budget is small and shared (about 1 search per 5 models at most).
- Never log in, fill forms or accept terms.

Write the drop as `{"drop": ..., "author": ..., "date": "2026-12-16", "space": ..., "searched": [...], "blocked": [...],
"models": [...]}` to the path you were given; write early and rewrite as you go; validate it parses.
Report: models done / given, how many with a photo and with full axis data, what was blocked.
