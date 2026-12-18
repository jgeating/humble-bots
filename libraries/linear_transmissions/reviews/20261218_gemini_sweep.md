# Second linear transmissions sweep · 18 December 2026

Four 18 December 2026 drops (`roller-screw-makers`, `ballscrew-tw-jp`, `ballscrew-eu-us`, `ballscrew-cn-shops`) expanded **linear_transmissions** from **775 records across 7 sellers** to **884 distinct records across 15 sellers (13 makers, 2 resellers)** — adding **109 new variants** across **8 new sellers** while expanding **Bosch Rexroth** (`16 -> 45`) and **TBI MOTION** (`25 -> 34`).

- **Levels (`common/levels.py`):** **877 / 884 at L1+** (**554 L1**, **323 L2**, **99.2% plottable**; only 7 at L0: 6 Haydon Kerk TFE leadscrews whose outer nut barrel diameter depends on sub-mount suffix and 1 generic DOLD Mechatronik SFU1605 retail nut without a printed dynamic load rating).
- **By category:** `planetary_roller_screw` **424**, `ballscrew` **386**, `inverted_roller_screw` **57**, `high_eff_leadscrew` **17** (`0` low-efficiency leadscrews; `build_linear_transmissions.py` enforces `efficiency_pct > 60%`).
- **Public pricing:** **17 / 884** records carry single-unit direct card-checkout prices (`price_route: card`), adding **Tuli-shop** (`TBI MOTION SFNU01605..03205`, `$73.01–$140.71` per nut) and **DOLD Mechatronik** (`SFU1605` nut, `EUR 25.00` / `$27.00`) alongside **Roton Products** Torqspline nuts (`$32.55–$460.75`).

## Existing-maker gap audit & maker expansion

1. **Bosch Rexroth (`16 -> 45` records):** Added **14** `PLSA` planetary roller screws (`FEM-E-S` flanged & `ZEM-E-S` cylindrical across `20x5R`–`39x10R` with `mass_nut_kg` `0.65–3.70 kg`) and **15** `FEM-E-B` miniature (`8x2.5`–`12x10`) and `FEM-E-S` standard (`16x5`–`32x20`) flanged ballscrews with `mass_nut_kg` (`0.03–0.65 kg`).
2. **TBI MOTION (`25 -> 34` records):** Added **9** `SFU01204-4..SFU03210-4` DIN 69051 Form B rolled C7 ballscrews (`Ca`, `C0a`, and `K` axial stiffness converted from `kgf` at `9.80665 N/kgf`), paired with verified nut masses (`0.24–0.36 kg`) and card prices on `Tuli-shop`.
3. **High-efficiency leadscrew audit (`igus`, `PBC Linear`, `Haydon Kerk`):**
   - **Haydon Kerk Pittman:** Added **6** `Kerkote` TFE-coated `ZBX` (anti-backlash) and `BFW` high-helix leadscrews with published catalog theoretical efficiencies of **76%–84%** (`> 60%` gate).
   - **igus (`dryspin`) & PBC Linear (`Constant Force` / `DST`):** Both manufacturers state peak efficiencies up to `82%` in technical literature, while computing variant-specific efficiency dynamically via $\eta = \tan(\lambda)/\tan(\lambda + \tan^{-1} f)$ inside client-side configurators rather than publishing a static per-SKU efficiency column. Per `SCHEMA_COMMON.md` (`null` beats a guess / never compute unprinted ratings), static SKU guesses were omitted.

## Coverage by space (2026-12-18 drops)

| Search space | Pages read | Added | Makers and variants added | Saturated |
|---|---:|---:|---|---|
| `roller-screw-makers` | 12 | 14 | **Bosch Rexroth** `PLSA FEM-E-S` & `ZEM-E-S` (`20x5R`–`39x10R`, 14) | No |
| `ballscrew-tw-jp` | 28 | 48 | **THK** `MDK0401..1405`, `BLK1510..3232`, `MTF0601..1202` (22), **NSK** `PSS0810..1520` C5 preloaded & `RMA0801..1202` miniature (13), **TBI MOTION** `SFU01204..03210` (9), **KSS** `SR0401..0802` miniature (4) | No |
| `ballscrew-eu-us` | 32 | 41 | **Bosch Rexroth** `FEM-E-B` & `FEM-E-S` (15), **SKF** `SD 8x2.5..16x5` & `SH 6x2..12.7x12.7` miniature rolled (11), **Thomson** `KGM`/`KGF` metric rolled `12x4..32x10` (9), **Haydon Kerk Pittman** `ZBX`/`BFW` Kerkote TFE `76–84%` leadscrews (6) | No |
| `ballscrew-cn-shops` | 10 | 6 | **Tuli-shop** card-priced `TBI MOTION SFNU01605..03205` (5), **DOLD Mechatronik** low-cost `SFU1605` (1) | No |

## Access limits & blocked hosts

No previously blocked host in `SEARCHED.md` (`aliexpress.com`, `automationdirect.com`, `igus.eu`, `mcmaster.com`, `omc-stepperonline.com`, `us.misumi-ec.com`) was retried. **Misumi** (`us.misumi-ec.com`) remains blocked behind its client-rendered VONA configurator (`HTTP 403` / JS shell).

## Top 5 gaps (`reviews/gaps.md`)

1. **Scalar mechanical efficiency on ballscrew tables (`efficiency_pct` missing on 400 / 884 rows):** Ballscrew catalogs (HIWIN, THK, NSK, SKF, Thomson, Bosch Rexroth, TBI, KGG) state a general rolling-element guidance band (`~90–95%`) in engineering chapters rather than printing a per-part-number `efficiency_pct` cell, keeping 71 newly added rows with `mass_nut_kg` + `C0a_kN` + `nut_L_mm` at `L1` rather than `L2`.
2. **Nut mass (`mass_nut_kg` missing on 476 / 884 rows):** HIWIN (`229`), GSA / Rollvis (`113`), TBI `OFU`/`DFU`/`SFU` (`34`), KGG (`27`), and Ewellix `ISR` (`30`) omit individual nut mass on dimension sheets (solved on all newly added THK `MDK`/`BLK`/`MTF`, Bosch Rexroth `PLSA`/`FEM`, Thomson `KGM`/`KGF`, Tuli-shop `SFNU`, and 8 of 11 SKF `SD`/`SH` rows).
3. **Continuous/peak thrust ratings (`F_rated_kN`, `F_peak_kN` missing on 867+ rows):** ISO 3408 / ISO 281 dynamic (`Ca_kN`) and static (`C0a_kN`) load ratings are universal across ballscrew and roller-screw catalogs (`877 / 884` filled), whereas continuous thrust force `F_rated_kN` is only printed for polymer leadscrew nuts (Roton, Haydon Kerk).
4. **Public single-unit prices (`price_usd` missing on 867 / 884 rows):** Precision ground/rolled ballscrews and planetary roller screws require shaft-length & end-machining quotes (`rfq` / `distributor`).
5. **Preload drag torque (`drag_torque_Nm` missing on 529 / 884 rows):** Published systematically only by Ewellix (`303` rows) and Bosch Rexroth `FFM`/`FLM` (`13` rows).

## Checks

- `python3 libraries/linear_transmissions/build_linear_transmissions.py --check` -> **0 problems**, **0 conflicts**, **0 implausible flags**, **0 check flags**.
- `python3 libraries/common/linkcheck.py libraries/linear_transmissions/data/linear_transmissions.json linear_transmissions --strict` -> **0 offline problems**.
- `python3 libraries/common/gaps.py linear_transmissions` -> `libraries/linear_transmissions/reviews/gaps.md` updated.
