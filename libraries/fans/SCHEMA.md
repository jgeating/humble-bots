# Cooling fans and blowers: record format

Started 2026-12-15 from the owner's decisions (`../HANDOFF-library-agent.md`). Drop envelope, sourcing rules, shared
flags, coverage and tiers: `../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields.
Metric only.

## What it is for

Pick a fan for a robot's electronics or motors: how much air a frame size moves, and how loud it is. Chart: max
airflow vs frame size, coloured by noise. Later: enter a duct area and read the air speed.

## Levels (owner 2026-12-15; `../common/levels.py`)

| Level | Needs | Gets you |
|---|---|---|
| L1 | `size_mm`, `voltage_V`, `noise_dBA` or `noise_LwA_dB`, `airflow_max_m3h` | a point on the main chart |
| L2 | `pq_curve`, at least 3 points read off the maker's P-Q curve | the operating point against a duct or heatsink |
| price | `price_usd` | its own category; never blocks the levels |

Fill L1 for every fan of a maker before adding more makers. One record per variant that changes a number (speed,
voltage, bearing).

## Scope

In: DC and EC axial fans, centrifugal blowers, crossflow (tangential) fans sold as components, 15 to 250 mm frames.
Out: AC mains fans over 250 mm, ventilation and HVAC units, PC fans with RGB-only differences (keep one; flag
`variant_of:<id>`), fans built into a product (keep with flag `out_of_scope:integrated`).

## One record (JSON; synthetic example)

```json
{"id": "examplefan_ef8025_12h", "vendor": "ExampleFan", "maker": null, "vendor_id": "examplefan", "seller_role": "maker",
 "name": "EF8025-12H", "family": "EF8025", "country": "TW", "category": "axial",
 "size_mm": 80, "size_h_mm": null, "depth_mm": 25,
 "voltage_V": 12, "voltage_min_V": 6, "voltage_max_V": 13.8, "current_A": 0.18, "power_W": 2.16,
 "speed_rpm": 3000, "airflow_max_m3h": 64.9, "pressure_max_Pa": 52.3, "noise_dBA": 33.5,
 "pq_curve": [[0, 52.3], [20, 41], [40, 26], [64.9, 0]],
 "bearing": "ball", "control": "pwm", "connector": "3-pin", "life_h": 70000, "temp_max_C": 70, "ip_rating": null, "mass_kg": 0.08,
 "price_usd": null, "price_route": "distributor",
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-15"}],
 "field_src": {"airflow_max_m3h": 0, "noise_dBA": 0, "pq_curve": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Who | `vendor` (who sells it), `maker` (who makes it, when the seller is not the maker), `vendor_id` (id in `../vendors/data/vendors.json`), `seller_role` (`maker` / `reseller`) |
| Kind | `category`: `axial`, `blower`, `crossflow`, `other` |
| Form factor | `form_factor` (derived at build): Square / Round / Rectangular / Counter-rotating axial, Blower, Mixed-flow, Impeller only, Crossflow, Other; `form_basis` says how: `stated` (maker's words), `frame` (the two frame sides; 172 x 150 is round with flats), `assumed` (axial with no word: square) |
| Frame | `size_mm` (square side; blower: housing width), `size_h_mm` (blower housing height), `depth_mm` |
| Electrical | `voltage_V` (rated), `voltage_min_V`, `voltage_max_V`, `current_A`, `power_W`, `control` (`2-wire`, `pwm`, `analog`), `connector` |
| Air | `airflow_max_m3h` (free air), `pressure_max_Pa` (shut-off static), `speed_rpm`, `pq_curve` |
| Sound | `noise_dBA`: sound pressure as the maker states it, with `noise_distance_m` when given; `noise_LwA_dB`: sound power, for makers that publish only that (ebm-papst, most blowers). Either counts for L1; never convert one into the other |
| Life, other | `bearing` (`sleeve`, `ball`, `fluid`, `maglev`, ...), `life_h` and its basis in notes (L10 at °C), `temp_max_C`, `ip_rating`, `mass_kg` |
| Commercial | `price_usd`, `price_route` (`card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

Units: makers publish CFM and inches of water. File `airflow_max_cfm` / `pressure_max_inH2O` as given; the builder
converts (1 CFM = 1.699 m³/h, 1 inH2O = 249.09 Pa) and flags `converted_units:<field>`. `pq_curve` points are read off
the maker's chart: flag `from_drawing:pq_curve`, and give the curve's own axis units in notes.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `m3h_per_W` | airflow_max_m3h / power_W |
| `airflow_per_area` | airflow_max_m3h / frame face area, m/s |
| `usd_per_m3h` | price_usd / airflow_max_m3h |
