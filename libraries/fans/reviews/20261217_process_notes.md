# fans: process notes, 2026-12-17


## l0-noise-frame (library agent brief)

Drop: `drops/claude/claude_n_l0-noise-frame_20261217.json` (space `makers-west`), 85 fill records, fields `size_mm`, `size_h_mm`, `depth_mm` only, all Pelonis Technologies blowers.
Result: fans L0 329 -> expected 244 (target <= 250 reached); `frame size` gap 104 -> 19. `noise` (219) and `max airflow` did not move.
Worklist by maker (329 L0 rows): Pelonis 206, ebm-papst 46, Micronel 43, Xinruilian 15, YS Tech USA 10, Wonsmart 6, Nidec 3.

### Filled
- 69 blower rows in 8 series (K5331-37, P1232-28, P1970-38, RB7530, RB1232, RB1881, RB5015, RD9733): each series' item page prints one header "W x H x D mm"
  (read on one item page per series, applied to the series members; 16 pages in all).
- 16 PTA mini-blower rows (PTA5025-A, 7050-A, 8060-A, 9725-A, 9725-B): header printed in each series datasheet PDF (text layer), PDFs saved to vendor-files/pelonis-technologies.
- Convention: size_mm = first number, size_h_mm = second, depth_mm = third, as printed (PTA9725-B prints 97 x 130 x 73 while its drawing's width is 130).

### Not published (do not search again)
- Pelonis crossflow noise (about 98 rows, 20 series pages read): the series tables print no noise column values, except JED-06030B (62 dBA, already filed).
- Pelonis crossflow JED/JE3/JF3-040A (13 rows) and JED-06030B (2): tables give Length B and C and size D, no Length A (the filed size convention), so size stays null.
- Pelonis AGA308 micro fan: size only in an image tab. RDH4028B2-2 and RDH4028B5: series table prints no voltage per row (filter 5/12/24 V only). EC axials RJL8038B1, RJM1238B2: 115 V / 230 V pairs, no single rated voltage.
- Pelonis AC/EC and PTA mini blowers noise: already filed (PTA noise is in the datasheets).
- ebm-papst 46 R1G/G1G/D1G centrifugal, 6312 TDH, W1G250HJ1402: no noise in the catalogue or the Solr record (see 12-16 notes).
- Micronel 43: spec sheets behind a registered account (LOGIN_QUEUE already lists it).
- Nidec U35G, U40G, V12E: product page 'Product's data' table has no noise row.
- Xinruilian RD9025 (15): airflow printed "---". YS Tech USA (10): noise printed only as "<17.0". Wonsmart (6): pages 403 / Crawl-delay 2200, not retried.

### Blockers
| site | why | unblock |
|---|---|---|
| catalog.pelonistechnologies.com | none today: 44 requests at 1 per second, all 200 | - |
| wonsmart.com.cn, micronel.com | not touched (earlier crawl-delay / login wall) | owner browser |
No LOGIN items added.

### Slow spots
- The 12-15 notes said the Pelonis catalogue was rate-limited (429); today it answered every request, so earlier "not refetched" gaps can be re-read.
- No PDF tools on this machine (no pdftotext, fitz); the Read tool returned the datasheet text layer and page image.

### Proposals
1. Mark the non-published rows `not_published: [...]` (crossflow noise, ebm-papst noise) so levels.missing() stops counting them as gaps; nearly all of the remaining 244 L0 rows are of that kind.
2. Pelonis noise: the PTA datasheets and some item pages hold noise for rows filed at other levels; no more L0 gain here.
3. Spotted while reading: RDH4028B2-2 is filed with airflow 0.31 m3/h taken from "0.31 ft3/min" on the series table (page lists the series as 8.25 to 24.76 CFM, so the table cell is probably a printing slip); review before relying on it.

## pq-curve (fans, space 'pq-curve')

Drop: `drops/claude/claude_n_pq-curve_20261217.json`, 963 fill records (pq_curve only). Gap: L2 missing 7,079 -> about 6,116; the +100 target is met nine times over.
Maker: Pelonis Technologies (1,392 rows without a curve before). Not done by any earlier drop.

### Result
- The "Brushless DC Axial Fans" brochure (Intelligent Motion series, 76 pages, 19 MB, https://catalog.pelonistechnologies.com/Asset/IM-Series-Brushless-DC-Axial-Fans--1-.pdf,
  stored in the private vendor-files under pelonis-technologies) has one vector chart per series: numbered speed curves, a load line and an airflow-efficiency curve.
  Run: `pq_fill.py Pelonis ... --catalog` (unchanged tools, RapidOCR for the outlined labels). 963 of 1,392 filled from 39 chart pages; 429 not within the gate (blowers, micro fans, crossflow, series not in the brochure).
- End error against the table: median 1.36 %, p90 3.05 %, max 4.89 % (gate 5 % on these multi-curve charts).
- Eye check: contact sheets of the 8 worst-end rows and 16 random rows; all points sit on a numbered speed curve, none on the load or efficiency curve.
- The 12 / 24 / 48 / 5 V variants of a speed code share the table numbers and so get the same curve (the chart is one per series).
- Not checked: that the matched curve number equals the "Curve" column of the table (matched by ends only).

### Not published (do not search again)
- catalog.pelonistechnologies.com item pages (AGA308 read): no chart, no datasheet link. Series pages link only the brochure.
- Wakefield Thermal DC blower datasheet (vendor-files, pages 7-15): charts are raster, 4 rpm curves per chart with hand labels; not traced (37 rows).
- ADDA product pages (adda.com.tw): table only, no chart. Noctua: publishes no curves. Protechnic: excluded by the brief.

### Slow spots
- The tools environment in the notes (PyMuPDF + RapidOCR + opencv) did not exist on this machine; built from the uv cache offline (uv venv + uv pip install --offline).

### Blockers
| site | why | unblock |
|---|---|---|
| catalog.orientalmotor.com | HTTP 429 on the 38th item page (1 request per 1.1 s); host stopped for the run | a slower stream (1 per 3 s) on another night; per-series raster chart `/Asset/air-md_420-24_.jpg` style, 210 rows |
No LOGIN items.

### Proposals
1. Pelonis blowers (K5331 Titan, RD9733) and crossflow have their own brochures on the same Asset path; find the names from the series pages' "ObjectName[...pdf]" JSON.
2. Oriental Motor: one air-flow image per series for 182 axial rows, via a slow stream.
3. Wakefield blowers: read the 9 raster charts by eye (rpm labelled).
