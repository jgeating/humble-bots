# Second gearboxes sweep · 18 December 2026

Four 18 December 2026 drops (`harmonic-makers`, `planetary-makers`, `cycloid-rv-makers`, `robotics-shops`) expanded **gearboxes** from **737 records across 7 sellers** to **1,063 distinct records across 19 sellers (15 makers, 4 resellers)** — adding **326 new variants** across **12 additional sellers**.

- **Levels (`common/levels.py`):** **697 at L1+** (**130 L1**, **567 L2**, up from 3 L1 and 487 L2) and **366 at L0** (strain-wave and cycloidal units whose manufacturers publish multi-variable speed/load/temperature efficiency charts rather than a single nominal `%`, plus standalone hobby cartridges without published torque tables).
- **By architecture:** `planetary` **566**, `strain_wave` **240**, `cycloidal` **237**, `bevel_hypoid` **20**.
- **Public pricing:** **66 / 1,063** records carry live USD single-unit card-checkout prices (`price_route: card`), adding ServoCity (`goBILDA 5103` standalone planetary gearheads, `$34.99`), Pololu (`Tamiya 72001`, `$21.12`), and OZ Robotics (`Honpine FSG-II-32` `$555`, `FHG-IV-40` `$868`, and `Honpine Flange-Integrated RV-27` `$1,280`) alongside BaneBots and OMC StepperOnline.

## Existing-maker gap audit before adding makers

Before opening new makers, existing L0 gaps (`reviews/gaps.md`) were audited against primary documentation:
1. **Harmonic Drive Systems `CSD Ultra-Flat` (15 rows at L0) & Nabtesco `RV` (96 rows at L0):** Official engineering manuals publish efficiency only as multi-variable curves over input speed, load torque, ambient temperature, and lubricant (`SK-1A` / `SK-2` / `RV grease`), not a single scalar `%`. Left `efficiency_pct: null` (`null` beats a guess).
2. **Spinea `TwinSpin` (92 rows at L0, 22 at L2):** The 2025 TwinSpin catalog (`Fig. 3.17`) plots efficiency curves for one representative ratio per frame size (already ingested on 22 rows); unplotted ratios remain `null`.
3. **BaneBots `P6S` / `P7S` / `P8H` (16 rows at L0):** Manufacturer pages publish dimensions, ratios, masses, and max torques, while per-stage efficiencies (`~75–80%/stage` in third-party FRC design guides) are unprinted by BaneBots/Zebra Gearbox and left `null`.

## Coverage by space (2026-12-18 drops)

| Search space | Pages read | Added | Makers and variants added | Saturated |
|---|---:|---:|---|---|
| `harmonic-makers` | 24 | 60 | **Nidec Drive Technology** `FLEXWAVE WPU` housed & `WPC` component sets (38 across sizes 35–80, ratios 50–120), **Leaderdrive** `LHD` ultra-flat hollow (17 across sizes 14–32, ratios 50–120), **Honpine** `FHG` sealed-flange (5 across sizes 14–32) | No |
| `planetary-makers` | 38 | 222 | **Apex Dynamics** `AB042..115` & `PEII 050..090` (84), **WITTENSTEIN alpha** `NP 005S..035S` & `SP 075S` (57), **Nidec-Shimpo** `ABLE VRB-042..090` (36), **Ningbo Zhongda Leader** `ZB060..115` (36), **maxon** `GP 32 C` & `GP 42 C` ceramic-pin (9) | No |
| `cycloid-rv-makers` | 16 | 27 | **Sumitomo Drive Technologies** `Fine Cyclo F4CF-UA15..35` (17) & `E-Cyclo ECY-103..107` cobot hollow reducers (9), **OZ Robotics / Honpine** `RV-27` (1, `$1,280` card) | No |
| `robotics-shops` | 18 | 17 | **ServoCity / goBILDA** `5103` standalone planetary (8, `$34.99` card), **Matex** `LGU35` & `LGU75` QDD cartridges (6), **OZ Robotics / Honpine** `FHG-IV-40` & `FSG-II-32` (2, `$868` & `$555` card), **Pololu / Tamiya** `72001` (1, `$21.12` card) | No |

## Access limits & blocked hosts

No previously blocked host from `SEARCHED.md` (`aliexpress.com`, `amazon.com`, `andymark.com`, `ebay.com`, `files.omc-stepperonline.com`, `gobilda.com`, `harmonicdrive.net`, `laifualdrive.com`, `revrobotics.com`, `us.misumi-ec.com`) was retried. External non-restricted mirrors for **Laifual** (`LFS` / `LHD`) exposed only approximate size-band torque ranges rather than exact per-ratio cells, so Laifual remains queued until text-extractable factory tables are obtained via `LOGIN_QUEUE`.

## Top 5 gaps (`reviews/gaps.md`)

1. **Backdrive efficiency (`backdrive_efficiency_pct` missing on all 1,063 rows):** Industrial gearbox catalogs publish forward drive efficiency and no-load input running torque (`cNm`) or output backdrive starting torque (`T_backdrive_Nm`, present on 264 Harmonic Drive & Spinea rows), never reverse `%` efficiency.
2. **Scalar efficiency on strain-wave & cycloidal series (`efficiency_pct` missing on 357 rows):** Nabtesco `RV` (96), Spinea unplotted ratios (92), Nidec `FLEXWAVE` (38), Sumitomo `UA`/`ECY` (26), Leaderdrive `LHD` (17), and Harmonic Drive `CSD` (15) present speed/temperature/torque curve families rather than single scalar ratings.
3. **Public single-unit prices (`price_usd` missing on 997 / 1,063 rows):** Precision industrial reducers (Neugart, Harmonic Drive, Spinea, Nabtesco, Apex Dynamics, WITTENSTEIN, Nidec-Shimpo, Sumitomo, Leaderdrive, Zhongda) sell almost exclusively via distributor RFQ.
4. **Axial housing length (`L_mm` missing on 142 rows):** Modular servo-adapter gearheads (`Apex AB` 2-stage, `WITTENSTEIN NP`, `Zhongda ZB`) vary total housing length by motor-adapter flange code (`C1..C10` / `MF`).
5. **Input moment of inertia (`J_in_kgm2`):** Missing on several newly added catalog tables where inertia varies with input clamping hub bore diameter (`d1`).

## Checks

- `python3 libraries/gearboxes/build_gearboxes.py --check` -> **0 problems**, **0 conflicts**, **0 implausible flags**, **0 check flags**.
- `python3 libraries/common/linkcheck.py libraries/gearboxes/data/gearboxes.json gearboxes --strict` -> **0 offline problems**.
- `python3 libraries/common/gaps.py gearboxes` -> `libraries/gearboxes/reviews/gaps.md` updated.
