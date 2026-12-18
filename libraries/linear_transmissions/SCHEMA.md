# Linear transmissions: record format

Started 2026-12-17 from the owner's scope request (`to: gemini@gemini`). Drop envelope, sourcing rules, shared flags, coverage and tiers: `../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## What it is for

Select rotary-to-linear screw transmissions for robotic actuators, linear joints, and precision motion stages: compare dynamic and static axial load ratings against screw diameter and compact nut OD, lead/mechanical advantage, axial stiffness, and forward vs. backdrive efficiency across ballscrews, planetary roller screws, and high-efficiency leadscrews (> 60%).

## Levels (`../common/levels.py`)

| Level | Needs | Gets you |
|---|---|---|
| L1 | `screw_d_mm`, `lead_mm`, `nut_od_mm`, `Ca_kN` (or `F_rated_kN`) | a point on the core load vs. size charts |
| L2 | `C0a_kN`, `efficiency_pct`, `nut_L_mm`, `mass_nut_kg` | full load/efficiency/compactness trade-offs |
| price | `price_usd` | its own category; never blocks the levels |

Fill L1 for a maker's whole series before opening a new maker. One record per distinct screw diameter / lead / nut-style variant.

## Scope

- **In:** Ballscrew assemblies (`ballscrew`), planetary roller screws (`planetary_roller_screw`), inverted planetary roller screws (`inverted_roller_screw`), and high-efficiency leadscrews **strictly with published efficiency > 60%** (`high_eff_leadscrew`).
- **Out:** Standard/ACME/trapezoidal leadscrews with efficiency ≤ 60% or unpublished efficiency (**enforced by `build_linear_transmissions.py`** — low-efficiency leadscrews are rejected). Complete motorized linear actuators / electric cylinders and belt/gantry linear stages are out of scope (keep bare inverted roller screw nut/shaft assemblies).

## One record (JSON; synthetic example)

```json
{"id": "examplescrew_bs1605_fl", "vendor": "ExampleScrew", "maker": null, "vendor_id": "examplescrew", "seller_role": "maker",
 "name": "R16-05T3-FSIDIN", "family": "FSIDIN", "country": "TW", "category": "ballscrew", "nut_style": "flanged_round",
 "screw_d_mm": 16, "lead_mm": 5, "pitch_mm": 5, "starts": 1,
 "nut_od_mm": 28, "flange_od_mm": 48, "nut_L_mm": 40, "mass_nut_kg": 0.19, "mass_shaft_kg_m": 1.32,
 "Ca_kN": 12.6, "C0a_kN": 23.1, "F_rated_kN": null, "F_peak_kN": null,
 "efficiency_pct": 90, "backdrive_efficiency_pct": null, "backdrivable": true,
 "accuracy_grade": "C7", "preload_type": "oversize_ball", "axial_play_mm": 0.05, "stiffness_N_um": 280,
 "speed_max_rpm": 3500, "drag_torque_Nm": null,
 "price_usd": null, "price_route": "distributor",
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-17"}],
 "field_src": {"screw_d_mm": 0, "lead_mm": 0, "nut_od_mm": 0, "Ca_kN": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Who | `vendor`, `maker` (if reseller), `vendor_id` (`../vendors/data/vendors.json`), `seller_role` (`maker` / `reseller`), `country` |
| Kind | `category`: `ballscrew`, `planetary_roller_screw`, `inverted_roller_screw`, `high_eff_leadscrew` (> 60% eff. only), `other` |
| Geometry | `screw_d_mm` (nominal screw diameter `d0`), `lead_mm` (travel per revolution), `pitch_mm` (thread pitch), `starts` (number of starts), `nut_style` (`cylindrical` / `flanged_round` / `flanged_cropped` / `inverted_housing` / `other`), `nut_od_mm` (nut body OD), `flange_od_mm`, `nut_L_mm` (nut length), `mass_nut_kg` (or `mass_nut_g` converted at build), `mass_shaft_kg_m` |
| Load ratings | `Ca_kN` (ISO dynamic axial load rating `C` / `Ca`; `Ca_N` converted at build), `C0a_kN` (static axial load rating `C0` / `C0a`), `F_rated_kN` (continuous rated axial thrust), `F_peak_kN` (peak permissible thrust) |
| Efficiency | `efficiency_pct` (forward mechanical efficiency %; **must be > 60 for leadscrews**), `backdrive_efficiency_pct` (reverse efficiency % when published), `backdrivable` (`true`/`false` only when stated) |
| Precision, stiffness | `accuracy_grade` (`C0`..`C10`, `P0`..`P5`, `T5`..`T10`, `G5`, ...), `preload_type` (`none` / `oversize_ball` / `double_nut` / `offset_pitch` / `split_nut` / `standard`), `axial_play_mm`, `stiffness_N_um` (nut axial rigidity, N/µm), `speed_max_rpm`, `drag_torque_Nm`, `temp_max_C` |
| Commercial | `price_usd`, `price_unit` (`per_nut` / `nut_plus_shaft` / `per_assembly`), `price_route` (`card` / `distributor` / `rfq` / `marketplace`), `price_orig`, `price_currency_orig`, `price_date`, `buy` (`cc_direct` / `cn_only` / `rfq` / `discontinued`), `moq`, `lead_time_wk` |

## Derived (computed by `build_linear_transmissions.py`, never entered)

| Quantity | Formula |
|---|---|
| `ideal_N_per_Nm` | `2 * pi / (lead_mm / 1000)` [N per N·m] |
| `force_per_Nm` | `ideal_N_per_Nm * (efficiency_pct / 100)` [N per N·m] |
| `ca_per_nut_kg` | `Ca_kN / mass_nut_kg` [kN/kg] |
| `c0a_per_nut_kg` | `C0a_kN / mass_nut_kg` [kN/kg] |
| `nut_compactness` | `nut_od_mm / screw_d_mm` |
| `usd_per_kN_Ca` | `price_usd / Ca_kN` [USD/kN] |
