# Closed aluminium profile library: record format

Owner request 2026-12-13: a sourced library of closed rectangular or square aluminium hollow profiles with
longitudinal bores or screw channels in the corners, built the way the actuator library is (`../actuators/`).
Contributors write **drops**; only `build_extrusions.py` merges them into `data/extrusions.json`. Metric only.

## Scope

In: pneumatic cylinder barrel profiles (ISO 15552 / ISO 6431 / VDMA 24562, ISO 21287 compact, ISO 6432 is round
and out), tie-rod or corner-hole profiles, closed structural profiles whose corners carry a bore or screw channel.
Out: open T-slot / 80/20-style profiles (keep a borderline closed-face slotted tube only with flag
`borderline:slotted`), round tube without corner features, plain rectangular tube with no corner bores.

## One record (JSON)

```json
{
  "id": "examplealu_cyl40",                  // supplier_partnumber, lowercase, [a-z0-9_]
  "supplier": "ExampleAlu", "maker": null,   // who sells it; who extrudes it if different and stated
  "part_number": "CYL-40-ISO", "name": "ISO 15552 barrel, bore 40",
  "country": "DE",
  "kind": "cylinder_barrel",                 // cylinder_barrel | tie_rod_profile | corner_hole_structural | other
  "standard": "ISO 15552",                   // or null
  "outer_w_mm": 52, "outer_h_mm": 52,        // outer envelope (square: both equal)
  "bore_mm": 40, "bore_shape": "round",      // main longitudinal bore (cylinder barrels) or null; round | rect | other
  "inner_w_mm": null, "inner_h_mm": null,    // rectangular inner cavity, when that is the main hollow
  "wall_mm": 3.0,                            // thinnest published wall; say where in notes
  "corner_hole_d_mm": 5.0, "corner_holes": 4,
  "corner_thread": "M6",                     // thread size it takes, or null
  "corner_hole_type": "tap_ready",           // threaded | tap_ready | clearance | screw_channel | unknown
  "corner_hole_pitch_mm": 38,                // centre-to-centre spacing of corner holes, if published
  "alloy": "6063", "temper": "T5",           // 6061 | 6063 | 6060 | 6082 | 6005 | other; temper as written
  "area_mm2": null,                          // published cross-section area; the builder computes its own
  "mass_kg_m": null,                         // published mass per metre; the builder checks it
  "Ix_mm4": null, "Iy_mm4": null, "Wx_mm3": null, "Wy_mm3": null,   // published only
  "bore_finish": "anodized, honed",          // text
  "lengths_mm": [500, 1000, 2000, 3000],     // stock lengths; "cut_to_length": true when sold cut to order
  "cut_to_length": true,
  "price_usd_m": null, "price_orig": null, "price_currency_orig": null, "price_unit": "per_m",
  "price_date": "2026-12-13",
  "purchase_route": "credit_card",           // credit_card | rfq | both | distributor
  "moq": null, "moq_unit": "m",
  "ship_region": ["EU", "US"],
  "drawing": {"url": "...", "kind": "pdf|image|cad"},   // the supplier's section drawing, if any
  "sources": [{"url": "...", "kind": "datasheet|catalog|store|drawing|marketplace|forum", "accessed": "2026-12-13"}],
  "field_src": {"outer_w_mm": 0, "price_usd_m": 1},     // index into sources for each number
  "flags": [], "notes": ""
}
```

**Synthetic example**: numbers above are made up to show the format.

Rules: every number cites a source and access date (`field_src`); copy the supplier's number and convention, never
"fix" it, put doubt in `flags`; `null` beats a guess. Dimensions read off a drawing: flag `from_drawing:<field>`.
Imperial-only pages: convert, show the conversion in `notes`, flag `converted_units`. Prices: quantity 1 at the
smallest stock length, normalised per metre in `price_usd_m`, with the listed price and currency kept in
`price_orig` / `price_currency_orig` and `price_unit` (`per_m`, `per_piece_<L>mm`). FX: CNY ÷ 7.2, EUR × 1.08,
GBP × 1.27, JPY ÷ 150, INR ÷ 84 unless the drop says otherwise.

## Exact sections only (owner rule, 2026-12-13)

Josh: "only draw exact profiles. Nothing approximate or made up." A section is drawn, and area, mass and stiffness
computed, only from a `section` block that passes `section.gate()`; nothing is idealised, traced from a photo or
estimated. With no such block a record plots on its published dimensions only.

```jsonc
"section": {
  "basis": "maker_cad",               // or "maker_dimensioned_drawing": every coordinate read off a fully dimensioned maker drawing
  "source": {"url": "...", "file": "DNC-50_profile.dxf", "accessed": "2026-12-13"},
  "by": "gemini", "checked_by": "chatgpt",   // transcribed by one agent, re-derived from the same source by another
  "outer": [[x, y], [x, y, bulge], ...],     // mm, closed loop; bulge = tan(arc angle / 4) of the segment starting there (DXF convention)
  "holes": [[[x, y], ...], {"circle": [cx, cy, d]}]
}
```

The gate refuses any other basis, a missing source URL, a missing or self check, and an outer loop whose extent
differs from `outer_w_mm` x `outer_h_mm` by more than 0.05 mm. A published area, mass or Ix is checked against
the exact section (`check:<field>` beyond 10 %). A supplier drawing with no transcription goes in `drawing` and is
linked, not drawn.

## Derived (computed by `build_extrusions.py`, never entered)

| Quantity | Formula |
|---|---|
| `area_mm2_calc` | exact section only (arcs integrated to sagitta < 0.0001 mm) |
| `mass_kg_m_calc` | area × density (6061: 2.70, 6063/6060: 2.69, 6082: 2.70, other: 2.70 g/cm³) |
| `Ix_mm4_calc`, `Iy_mm4_calc`, `Wx_mm3_calc`, `Wy_mm3_calc` | from the same section about its centroid |
| `EI_x_Nm2` | E × I, E = 69 GPa for 6xxx alloys (68.9 for 6063, 68.9 for 6061 per MMPDS; 69 used) |
| `EI_per_kg_m` | EI_x / mass per metre |
| `sourceability` | 3 card + price, 2 price via distributor, 1 RFQ, 0 none |

## Notes added at the first build

- 2026-12-13: idealised sections (outer rectangle − bore − corner circles) removed on the owner's rule; see above.
- Spot-check findings are flags (`spotcheck:missed|unsupported|differs|doubtful:<field>`), never edits to the drops.
- Records of one supplier table read by several drops merge on supplier + series + outer size + bore.
