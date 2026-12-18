# Gearboxes and reducers: record format

Started 2026-12-17 from the owner's scope request (`to: gemini@gemini`). Drop envelope, sourcing rules, shared flags, coverage and tiers: `../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## What it is for

Select standalone gearboxes and speed reducers for robotic joints and mechanisms: compare efficiency across gear ratios, torque capacity against outer diameter, and forward vs. backdrive efficiency across planetary, strain-wave (harmonic), cycloidal/RV, compound planetary, and right-angle architectures.

Core plots:
1. **Efficiency vs. ratio** (`efficiency_pct` vs. `ratio`)
2. **Peak torque vs. diameter** (`T_peak_Nm` vs. `OD_mm`)
3. **Backdrive efficiency vs. forward drive efficiency** (`backdrive_efficiency_pct` vs. `efficiency_pct`)

## Levels (`../common/levels.py`)

| Level | Needs | Gets you |
|---|---|---|
| L1 | `ratio`, `OD_mm`, `T_peak_Nm` (or `T_rated_Nm`), `efficiency_pct` | a point on the core charts |
| L2 | `T_peak_Nm`, `mass_kg`, `L_mm`, `backlash_arcmin` | full mass/envelope torque density and precision comparisons |
| price | `price_usd` | its own category; never blocks the levels |

Fill L1 for a maker's whole series before opening a new maker. One record per distinct ratio / frame size / stage variant that changes a number (distinct names, e.g. `CSF-17-100-2XH` or `PLE060-010`).

## Scope

- **In:** Standalone gearboxes and reducers suitable for robotics: precision planetary gearheads, strain-wave (harmonic) gearsets and housed units, cycloidal and RV reducers, compound/split-ring planetary (Wolfram / 3K), bevel/hypoid wrist reducers, and compact spur gearheads. Both bare component sets (`component_set`) and housed bearing-supported units (`housed_unit` / `gearhead`) are in scope and tagged via `packaging`.
- **Out:** Integrated motor+gearbox+driver actuators (those belong in `../actuators/`), multi-kW industrial foot-mounted AC helical/worm gearmotors without robotics relevance, and loose unmounted gears. Keep borderline items only with flag `out_of_scope:<why>`.

## One record (JSON; synthetic example)

```json
{"id": "examplegear_eg060_010", "vendor": "ExampleGear", "maker": null, "vendor_id": "examplegear", "seller_role": "maker",
 "name": "EG060-010", "family": "EG060", "country": "DE", "category": "planetary", "packaging": "gearhead",
 "stages": 1, "ratio": 10, "OD_mm": 60, "L_mm": 59, "width_mm": 60, "height_mm": 60, "bore_mm": null, "hollow": false,
 "mass_kg": 0.9, "T_rated_Nm": 28, "T_peak_Nm": 45, "T_max_Nm": 80, "T_backdrive_Nm": 0.15,
 "efficiency_pct": 96, "backdrive_efficiency_pct": 93, "backdrivable": true,
 "backlash_arcmin": 5, "lost_motion_arcmin": null, "stiffness_Nm_per_arcmin": 2.8,
 "speed_in_rated_rpm": 4000, "speed_in_max_rpm": 8000, "speed_out_max_rpm": 800,
 "J_in_kgm2": 1.3e-5, "load_radial_N": 1150, "load_axial_N": 1100, "load_moment_Nm": null,
 "life_h": 20000, "noise_dBA": 58, "ip_rating": "IP54", "temp_min_C": -25, "temp_max_C": 90,
 "price_usd": null, "price_route": "rfq",
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-17"}],
 "field_src": {"ratio": 0, "OD_mm": 0, "T_peak_Nm": 0, "efficiency_pct": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Who | `vendor`, `maker` (if reseller), `vendor_id` (`../vendors/data/vendors.json`), `seller_role` (`maker` / `reseller`), `country` |
| Kind | `category`: `planetary`, `strain_wave`, `cycloidal`, `compound_planetary`, `bevel_hypoid`, `spur`, `worm`, `other` |
| Packaging | `packaging`: `component_set` (bare cup/flexspline/gearset), `housed_unit` (with output bearing), `gearhead` (motor-mount flange), `other`; `stages` (integer stage count), `hollow` (bool) |
| Envelope | `OD_mm` (housing or outer gear diameter), `width_mm`, `height_mm` (square flange if applicable), `L_mm` (axial length), `bore_mm` (through-hole diameter), `mass_kg` (or `mass_g` converted at build) |
| Torque | `T_rated_Nm` (continuous S1 output torque), `T_peak_Nm` (repeatable acceleration/start-stop peak), `T_max_Nm` (momentary/emergency-stop limit), `T_backdrive_Nm` (output starting torque to backdrive, when published) |
| Efficiency | `efficiency_pct` (forward drive efficiency % at rated load/speed), `backdrive_efficiency_pct` (reverse/backdrive efficiency % when published), `backdrivable` (`true`/`false` only when explicitly stated) |
| Precision, speed | `ratio`, `backlash_arcmin` (unloaded backlash / hysteresis), `lost_motion_arcmin`, `stiffness_Nm_per_arcmin` (torsional rigidity), `speed_in_rated_rpm`, `speed_in_max_rpm`, `speed_out_max_rpm` |
| Inertia, loads | `J_in_kgm2` (input-side inertia; `J_in_kgcm2` converted at build), `load_radial_N`, `load_axial_N`, `load_moment_Nm` |
| Life, env | `life_h`, `noise_dBA`, `ip_rating`, `temp_min_C`, `temp_max_C` |
| Commercial | `price_usd`, `price_route` (`card` / `distributor` / `rfq` / `marketplace`), `price_orig`, `price_currency_orig`, `price_date`, `buy` (`cc_direct` / `cn_only` / `rfq` / `discontinued`), `moq`, `lead_time_wk` |

**Peak vs. continuous torque:** Put repeatable acceleration / start-stop peak torque in `T_peak_Nm` and momentary / emergency-stop max torque in `T_max_Nm`. If only one peak is given without stating which, file in `T_peak_Nm` with flag `peak_basis_unknown`. Never guess `backdrive_efficiency_pct` from `efficiency_pct`; leave `null` unless a datasheet or published test gives it.

## Derived (computed by `build_gearboxes.py`, never entered)

| Quantity | Formula |
|---|---|
| `torque_density_Nm_kg` | `T_peak_Nm / mass_kg` [N·m/kg] |
| `rated_torque_density_Nm_kg` | `T_rated_Nm / mass_kg` [N·m/kg] |
| `torque_per_L_Nm` | `T_peak_Nm / volume_L` (cylinder from `OD_mm` or box from `width_mm * height_mm`, times `L_mm`) [N·m/L] |
| `size_mm` | `OD_mm` else `max(width_mm, height_mm)` [mm] |
| `backdrive_ratio_eff` | `backdrive_efficiency_pct / efficiency_pct` |
| `usd_per_Nm` | `price_usd / T_peak_Nm` [USD/N·m] |
