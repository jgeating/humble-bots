# Linear transmissions spot-check, 2026-12-17 (independent blind reviewer)

**Verdict: geometry, load ratings, stiffnesses, drag torques, and unit conversions match primary catalogs cleanly; blind checking caught two real bugs — a `HIWIN FSH` `nut_L_mm` column swap (`58` vs `48` mm) and an 8x speed-limit formula error on `Ewellix SV` recirculating roller screws — both fixed in the drops and re-verified.** 25 records checked across all 5 non-empty drops (5 records per drop: 24 uniform random + 1 stratified TBI pick) directly against manufacturer PDFs, rendered page PNGs, and catalog text extracts without reading generator or builder scripts.

| | records | initial differ | after drop fix | fully verified (`checked: true`) |
|---|---|---|---|---|
| 5 drops x 5 records | 25 | 2 (`HIWIN FSH` `nut_L_mm`, `Ewellix SV` `speed_max_rpm`) | 0 | 25 |

Machine-readable: [20261217_spotcheck_flags.json](20261217_spotcheck_flags.json) (25 ids in `checked`, 8 provenance/convention `notes`).

## Sample & findings (25 records across 5 drops)

1. **Fixed & re-verified — HIWIN FSH `nut_L_mm` (`hiwin_fsh_16_16s2_d33`, `fsh_16_16s4_d33`, `fsh_15_20s1`):** Initial drop filed `nut_L_mm = 58.0` (flange `F = 58` instead of nut length `L = 48` on catalog p. 86). Corrected `nut_L_mm -> 48.0` on `16-16S2-D33` and `16-16S4-D33`, and `starts -> 1` on `15-20S1` (`Circuits 1.8x1`).
2. **Fixed — Ewellix recirculating roller screw speed limit (`ewellix_svf_80_x_4` and all 72 `SVC`/`SVF`/`PVU` rows):** Initial drop applied the planetary `SR`/`ISR` limit (`n * d0 <= 160,000`, giving `2000 rpm` on `SVF 80 x 4`). Ewellix catalog p. 23 defines `SV` recirculating cam limits separately as `n * d1 <= 30,000` (`d1 <= 25`) and `n * d1 <= 20,000` (`d1 > 25`), giving **`250.0` rpm** for `SVF 80 x 4`. Fixed all 72 `SVC`/`SVF`/`PVU` rows.
3. **HIWIN `speed_max_rpm` floor (`fsh_16_16s2_d33`, `r8_2t3_fsi`, `fsc_32_16k4`, `fsc_20_6k5`, `fsi_14_2_54t3`):** Uses conservative `floor(70000 / P.C.D.)` truncation (`4216` vs `4216.87`, `8536` vs `8536.59`, `2095` vs `2095.81`) so `Dm * N <= 70,000` is never exceeded.
4. **Rollvis optional flange dim on cylindrical rows (`rv_18_x_4`, `rvr_8_x_0_5`, `rvr_25_x_1`):** Primary geometry, loads, efficiencies, and `d0*n` limits match Rollvis catalog; seed rows set `nut_style: "cylindrical"` (with cylindrical `L1`) alongside optional flanged `D2` in `flange_od_mm` (`maker: null`). Flagged as `spotcheck:note`.
5. **Ewellix catalog theoretical efficiency & PRU complement (`src_8_x_4`, `src_64_x_36`, `pru_64_x_18`, `pru_15_x_8`, `svf_80_x_4`):** Catalog `eta`/`eta'` match rating tables verbatim (including `Ca1/C0a1 = 15.1/20.4 kN` on `PRU 15 x 8` p. 66); Ewellix p. 24 notes practical efficiency (`eta_p`) is ~5% below theoretical. Flagged as `spotcheck:note`.
6. **KGG, Bosch Rexroth, TBI MOTION:** `GT0610`, `GT0801`, `GT1006T`, `GT1210`, `GT1520`, `FLM-E-B 40x20/40x25/50x20`, `FFM-E-B 40x20/50x40`, and `OFU02505-4` match primary tables/drawings on every field checked.
