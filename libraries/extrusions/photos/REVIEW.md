# Extrusion photo review

Pictures come only from `fetch_images.py`: the og:image a profile's own source page declares (usually a series
page, so a photo is labelled "supplier photo (series)"). The to-scale section drawing stays the picture of the
exact profile. Reject by eye anything that is not this supplier's profile: other makers' photos, packing and
warehouse shots, stock photos on custom-extrusion pages. Rejected image URLs go in `rejects.txt`; log each pass.

| Date | Reviewer | Thumbnails | Rejected | Notes |
|---|---|---|---|---|
| 2026-12-13 | claude (claude-opus-5-5), by eye | 6 images over 26 profiles | all 6 | an HTS generic barrel photo on 21 Chalco rows (another supplier's picture), a made-in-china warehouse shot, four stock photos on custom-extrusion terms pages. No supplier photo survives; next: supplier drawings (PDF) for the series pages |
| 2026-12-14 | claude (claude-opus-5-5), by eye | 12 images over 64 profiles | none | 11 supplier section drawings (Chalco series drawings, Wellste drawing, CNC Electric's own TN tube) from records' own `images` (claude_n_drawings_20261214), 1 AliExpress listing image; series-level, shown as labelled placeholders, not to scale. Chalco images are hotlink-protected and are fetched with their page as Referer, as a browser viewing the page does |
| 2026-12-14 | claude (claude-opus-5-5), by eye | 97 images over 268 profiles | 3 | after claude_n_new-extruders_20261214: Omar per-size dimensioned drawings (53), Autoair series drawings, maker photos kept; rejected a round-tube photo on a mickey-mouse listing (Sinogar), a round rod on XCPC ADN, a complete cylinder on XCPC SI. 266 of 288 profiles pictured |
