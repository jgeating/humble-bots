# extrusions: process notes, 2026-12-16

Evening run of the library agent: briefs and collector notes.


## Evening run, E2 (library agent brief)

Result: L0 117 -> expected 111 (6 filled). Target 85 not reached: the rest is not published or not reachable.
Drop: drops/claude/claude_n_fill-outer2_20261216.json (6 fills, 0 new).

### Filled
- Yee Young mickey 32-100 (6): own page table prints A and C; drawing prod_13.jpg shows A as tip-to-tip on the hole diagonal,
  so outer = A - C(sqrt2-1) (envelope_from_S, derived flags). Same numbers as the maker's YT T6A records.

### Not published (do not search again)
- Erkan P1-P4 (26): product page has three photos and prices, no dimensions anywhere.
- Al-trion profile/compact (12): inside-diameter tables only; the five page photos are group shots.
- Pneuparts ICP tubes (7): bore and length only, weight blank.
- Sinogar SI, SU, SC, DNC, dom-tube pages: description pictures are photos, no tables (SI checked).
- Hengdong, WEIYINGSI 1688 rows: market list has price only.

### Blockers
| site | why | unblock |
|---|---|---|
| wyspneumatic.com | 403 on first request (robots.txt, plain client) | workstation browser; holds 17 DSBC/ADN records |
| made-in-china.com (Sinogar) | refused by brief | tables for 6430mm (6), SI6431 (6), ADVU 16-25 (3) |

### Slow spots
- Most time went to confirming that makers publish nothing; no network slowness.

### Proposals
1. Keep the S -> A conversion for any mickey table; Yee Young was the only maker here with a usable table.
2. Retire the Erkan, Al-trion and Pneuparts rows from the L1 worklist as "maker publishes no outer size".
3. Someone with a browser should save the wyspneumatic and made-in-china table images into the private store.

### Follow-up (coordinator request): Sinogar description pictures
Opened all description/gallery pictures of the SU, SC, DNC and dom-tube pages on sedinoaluminium.com (host bsg-i.nbxc.com, 1 req/s, no refusals).
- SU page 63399186 carries the "6430 Mickey Mouse (SDA tapping)" table (d, D, T, S, E, 4-d): fills sinogar_6430mm_32..100 (6). T and hole d equal the existing values for all six; d32 and d100 flagged doubt (implied end radius disagrees with E).
- SI6431 (6): the same maker's 6431 SMC mickey table (page 63398161, already read) matches their bore, pitch and hole for every size; outer copied from the sinogar_sismc / sinogar_mickeysmc records, with their flags.
- No table for ADVU 16-25 anywhere; SC page holds only a round-tube table (out of scope, listed as lead); other pictures are photos or tables E1 already used (SDNC 6431, 6430 square, Type B).
Expected L0 117 -> 99.

## Evening run, E1 (library agent brief)

Claude (extrusions collector, brief E1, space `fill-sections-kgm`). Drop `claude_n_fill-sections-kgm_20261216` (75 fill
records, no new records). Worklist 121 L1 records (Özen 38, Punto 36, Jindal 38, INOMETA 9): 75 get a `section`, all
within 2 % of the published kg/m (71 within 1 %), so they should land L2 and checked together. Expected library: L2 65 -> ~140,
checked 75 -> ~145 (5 of the Jindal rows were already checked). Builder not run; gate and props run read-only per record.

### What I filled
- **Özen (19) and Punto twins (19).** Özen's PNÖMATİK.pdf is vector, not images: the outline is a stroked polyline (no
  text layer, 4 catalogue pages per PDF page). Faces of the stroked net (lines buffered 0.12 pt to close 0.1 pt joins),
  material faces picked by their hatch darkness, scaled by the printed envelope. Masses: -0.5 to +0.3 % (3532: -1.6 %).
  Punto JPGs are the same drawings; the Özen outline was overlaid on each (IoU 0.84-0.96) and filed mirrored where
  Punto draws it mirrored (P-2124 turned 180 deg; P-2125, P-2101, P-2102 flipped top to bottom).
- **Jindal (37).** PSC-JA.pdf is vector: each section is a magenta fill tessellated into triangles; their union is the exact
  section. Matched to records by aspect ratio, checked by overlay. -1.0 to +1.95 %. 43537 shares 43536's ØA drawing
  (drawn at A = 24): bore swapped for the table's Ø31, -0.2 % (flag `derived:section`).
- outer_h_mm filled: ozen_3504 and punto_2114 (85, printed), jindal_27101 (61 = printed barrel Ø, `derived:outer_h_mm`).
- Basis `traced_drawing` with `from_drawing:section`; where the drawing's aspect differed from the printed sizes by more
  than 0.25 % (x and y scaled separately) also `doubt:section`.

### Not filed (so nobody repeats it blind)
- Rail profiles 3245/3244/3444/3246 (+ Punto twins): outline matches kg/m within 0.1 %, but the records' outer_h excludes the
  dovetail rail while the drawings print it (42.3, 50, 56.6, 71.7); the gate refuses the extent. Needs an envelope decision.
- 2000-47/48/49/50, 2008-06-B, 3503: end tabs/dovetails drawn as fills only, outline open by ~2 pt; no face found.
- 4034-4038 hollow-corner squares: corner pockets not closed in the paths; +12 to +32 % (4035 -2.7 % with a wrong edge).
- 4950, 4170-4173: not in the PDF (product-page pictures only). Jindal 25773: -3.2 % with a clean overlay, left as a miss.
- INOMETA 9 (compact / short stroke): datasheet shows a rendered photo and D x H only. Not published.

### Slow spots
- Özen's outline is drawn in a different stroke width per profile (0.36-1.56 pt) and dimension leaders split holes; using
  only the profile's dominant width fixed the holes. The fill-path trick that works for Jindal fails on Özen (its hatch is fills).

### Blockers
| site | why | unblock |
|---|---|---|
| none | all three hosts served robots.txt-allowed files at 1 req/s | - |

### Proposals
1. **A `vector_pdf` section basis** (or `maker_cad` with `source.kind = pdf_vector`): these outlines are the maker's CAD lines,
   exact to the PDF's precision, not traces; "traced_drawing" undersells them and the 3 % check passes at ~0.3 %.
2. **Envelope over a rail**: decide whether outer_h includes a dovetail rail; 8 records (4 Özen/Punto pairs) and the
   rail rows in Sinogar/others wait on it. If included, a `supersedes` fill with a review file can file them at once.
3. **Read every maker PDF for vector paths first** (`page.get_drawings()`): two of tonight's three "image" catalogues were vector.
   Add to sweep_rules next to "Vector PDFs first", with the two extraction recipes (stroked net + hatch; fill-triangle union).
4. Jindal's catalogue (1517 pages) is vector throughout: every closed profile in it can get an exact, kg/m-checked section
   cheaply; worth a sweep of the remaining industrial/electronics pages for in-scope closed profiles.
5. Vendor master: Özen and Punto records carry no vendor_id; the vendor-files store now has `ozen-aluminyum/` and `punto-aluminyum/`.

## Library agent, after the evening build

Build: L0/L1/L2 117/844/65 -> 99/787/140, checked 75 -> 144; every fill merged, no new conflict. The 75 sections count as checked through
the kg/m rule only; a second reader has not compared them with the drawings.
- `build_extrusions.py --check` exits 1, as it did before tonight: 40 records of `claude_n_dxf-sections_20261215` and
  `claude_n_enclosure-extrusions-2_20261215` use kind `enclosure_profile`, which SCHEMA.md and the builder do not list, so they are filed as `other`.
  Needs a decision: add the kind, or keep `other`.
- The same WEIYINGSI company sits under two supplier names (17 + 10 L0 records); merge the names through the vendor master.
