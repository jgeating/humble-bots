# extrusions: process notes, 2026-12-17

## extrusions / outer-size (collector brief)

Result: L0 99 -> expected 96 (3 filled). Target <= 70 not reached: the other 96 L0 records have no published outer size
or sit on a host that refused us. Drop: drops/claude/claude_n_outer-size_20261217.json (3 fills, 0 new).

### Filled
- Sinogar ADVU 16, 20, 25 (3): the maker's ADVU 16-80 table image (made-in-china image host, saved as advu_16_80_table.webp in the
  private store). Rows 16-25 use the small second drawing where A is the vertical and B the horizontal overall size: w=B, h=A
  (29x30, 36x37.5, 40x41.5), the convention of the same table's d32+ rows. Identical to Fangyuan ADVU 16/20/25. Flags `read_from_image`.

### Not published (do not search again)
- Özen 4950 (1): product page has no table (title and picture only); not in PNÖMATİK.pdf.
- Technomatic 61 AL (7): only bore x round OD and kg/m; the section picture is undimensioned (re-confirmed from existing flags).
- XCPC DNC/ADN/SI (3), East Ai (1), Sinogar DNC/CQ2B/SI series rows (3): series listings with no per-size geometry.
- CNC Electric TradeKey (1): letter drawing, table masked for non-members (login wall).
- Hengdong 1688 (1), AliExpress electric-cylinder profile (1): size codes only, meaning not stated.
- Erkan P1-P4 (26), Al-trion (12), Pneuparts ICP (7), WEIYINGSI 1688 rows (10): as in the 12-16 notes.

### Blockers
| site | why | unblock |
|---|---|---|
| wyspneumatic.com | 403 on 12-16 (not retried) | workstation browser; holds 17 DSBC/ADN rows |
| tradekey.com | table masked for non-members | login (LOGIN_QUEUE) |

### Slow spots
- Nothing slow; most of the time went to confirming that the remaining makers publish no dimensions.

### Proposals
1. The 6 `*_custom_terms` records (Chalco, Gabrian, Get It Made, HLH Rapid, HTS, Wellste) are quote-terms rows, not profiles:
   exclude them from the L0 count (7 of the 96 are not fillable by definition).
2. Retire Technomatic, XCPC, East Ai, Özen 4950 from the outer-size worklist as "maker publishes no outer size".
3. The 17 WEIYINGSI DSBC/ADN rows are the only sizable block left and need a person with a browser on wyspneumatic.com.


## vector-sections (collector brief, 2026-12-17)

Result: 67 new records, each with an exact section, all checked (kg/m within 1 %, max 0.96 %); target was 30+ (L2 142 -> >= 175). A dry build in a scratch copy
(the library agent's data at the time) gave 224 records with a vector section, +67, no `check:`, `conflict:` or `implausible:` flag on any of them.
Drop: drops/claude/claude_n_vector-sections_20261217.json (67 records, 0 fills). Source: Jindal PSC-JA.pdf, the cached copy in the private store
(jindal-aluminium-ltd/), PDF pages 1192-1226: "Pump body and actuator body" (57 filed) and "Motor body" (10 filed): bores, lugs and mounting ears of actuator, pump and motor housings.

### Recipe (all 1505 kg/m pages scanned in about 3 minutes, no network)
1. `page.get_text('words')`: each cell is an id word, a number and "kg/m" on one line; cell box = id x to kg/m x, y to the next row.
2. `page.get_drawings()`: fills of colour (1,0,1) (items are only `l`), assigned to a cell by centroid; each fill is a triangle of the tessellated section.
3. Union of the triangles (shapely, buffer +0.04 pt mitre then -0.04 pt, closes slivers). Keep cells with one component and at least one hole.
4. Scale scale-free first: s = sqrt(kg/m / 2.70e-3 / area_pt); the bounding box times s must match two printed numbers of the cell within 1.2 %; then the printed numbers
   become the envelope (x and y scaled separately; `doubt:section` when the two scales differ by more than 0.25 %) and kg/m is re-checked on that scale.
5. Printed `Ø` labels give `bore_mm` only when the one void is round (circularity > 0.985) and the label is within 1 % of its diameter (30 of 67).
Result of the scan: 5,599 cells, 1,839 closed hollow sections that match the printed numbers; 67 filed.

### Not filed (so nobody repeats it blind)
- Jindal 27111, S6299, 27150: outline and kg/m fine (within 0.8 %), but `build_extrusions.dup_key` (supplier + 'jindal' + outer width + bore) equals that of jindal_25850, jindal_s6532 and jindal_28360, so they would merge into those records. Needs a part number in the Jindal key.
- Everything outside the pump / motor body pages (about 1,700 closed hollow sections: windows, doors, display, architectural, solar, conveyor, textile, air grille, electrical, electronics, heat sink, tubes). Matching the scope of this library is the decision; the scan is repeatable on any page.
- Sections with several separate pieces (ncomp > 1) and solid sections: skipped by the scan.

### Slow spots
- None on the network. The only judgement was the dup_key collision above and checking that every printed Ø is the bore and not a width.

### Blockers
| site | why | unblock |
|---|---|---|
| none | cached PDF only | - |

### Proposals
1. Decide scope for the remaining 1,700 Jindal sections: file only the INDUSTRIAL / ELECTRONICS / TUBE groups (about 200), or none; the pump and motor bodies were the ones that match actuator housings.
2. Add the part number to `dup_key` for supplier slugs whose ids are all one series (Jindal, Özen), or give those records `#id` keys; three more Jindal sections wait on it.
3. Allow `vector_pdf` as a section basis (as proposed on 2026-12-16): all 67 are the maker's CAD fills; "traced_drawing" undersells them.
4. The drop's records carry `seller_role: reseller` (Premier is the dealer) and no `vendor_id`: Premier Sales Corporation is not in the vendor master; add it, then fill `vendor_id` on all 105 Jindal records.
