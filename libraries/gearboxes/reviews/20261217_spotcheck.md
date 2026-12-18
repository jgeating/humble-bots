# Gearboxes spot-check, 2026-12-17 (independent blind reviewer)

**Verdict: table dimensions, torque ratings, stiffness/backlash specs, unit conversions, and shop prices match primary catalogs cleanly; an initial blind check caught a +2.8 to +4.5 pp Graph 047 efficiency offset in Harmonic Drive CSG/CSF and `maker` attribution on BaneBots, both fixed in the drops and re-verified.** 25 records checked across all 5 non-empty drops (5 records per drop: 23 uniform random + 2 stratified vendor picks for BaneBots & OMC) directly against manufacturer PDFs, rendered page PNGs, and live product pages without reading generator or builder scripts.

| | records | initial differ | after drop fix | fully verified (`checked: true`) |
|---|---|---|---|---|
| 5 drops x 5 records | 25 | 3 (Graph 047 eff.) | 0 | 22 (3 OMC partial due to live Cloudflare 403) |

Machine-readable: [20261217_spotcheck_flags.json](20261217_spotcheck_flags.json) (22 ids in `checked`, 7 provenance/convention `notes`).

## Sample & findings (25 records across 5 drops)

1. **Fixed & re-verified — Harmonic Drive CSG/CSF Graph 047 (`csg_58_100_2a`, `csf_80_80_2a`, `csf_90_50_2a`; plus `csf_100_50_2a`, `csg_45_120_2a`):** Initial drop filed `78.0%` (ratio 80/100) and `76.0%` (ratio 50) for 20°C / 2000 rpm. Pixel-calibrated measurement against Graph 047 70%/80% gridlines measured **73.2%** (047-5, r=50) and **73.5%** (047-6, r=80/100) at 20°C / 2000 rpm. Updated all 132 CSG/CSF Graph 047 rows (`69.0/72.0/72.0/69.5%` sizes 8–14; `72.0/73.3/73.5/73.5/71.0/66.0%` sizes 17–100); blind re-check confirmed all 5 sampled CSG/CSF records match within 0.2 pp.
2. **Fixed & re-verified — BaneBots `maker` (`banebots_p6s_4_s`, `banebots_p7s_3_s`):** Live BaneBots pages state `"manufactured by Zebra Gearbox"`. Updated `maker` to `"Zebra Gearbox"` with `vendor: "BaneBots"`, `seller_role: "shop"`; live specs & USD prices confirmed.
3. **Spinea TwinSpin (`ts_170_h_h46_69`, `ts_225_g_55`, `ts_200_tc_125`):** All tabular geometry, torques, loads, backlash (`<1.0` arcmin stored as 1.0 upper bound), and `life_h` match the 2025 catalog. Chart efficiencies sit within 1.3–1.4 pp of linear 2000 rpm interpolation between 500 and 3000 rpm curves (TS 225 G at 3000 rpm floor). Flagged as `spotcheck:note`.
4. **Harmonic Drive `speed_in_rated_rpm` convention (`csf_11_30_2uh_ulw`):** Stores Allowable Average Input Speed (`3500 rpm`) whereas CSG/CSF siblings store torque-rating speed (`2000 rpm`); efficiency (`62.4%` vs p. 8 chart `62.5%`) and all dimensions pass. Flagged as `spotcheck:note`.
5. **OMC StepperOnline (`hht_25_100_iv_d14`, `hss_40_100_i_d19`, `hhd_17_50_i_d8`):** Cached series HTML (`HHT17`, `HSS14`, `HHD14`) verifies ratio, OD, length, `T_rated`, avg input speed, backlash (`0.333` arcmin), IP65, and USD prices; live HTML/PDF URLs return Cloudflare 403 so 5 model-specific detail fields (`T_peak`, max input speed, radial/axial loads, `life_h`) could not be re-verified directly online and remain **unchecked** (`checked: false`).
6. **Nabtesco, Neugart, FAULHABER (`rv_1500e_65`, `rv_120c_36_75`, `wple040_i20/i40`, `wple080_i5`, `psnpro115_i7`, `psnpro090_i100`, `22gpt_474_1`, `42gpt_6_6_1/72_1/131_1`):** All tabular dimensions, torques, stiffnesses, backlash, loads, IP ratings, and temperatures match primary PDFs cleanly (rounding note on `RV-120C` `15 * 36.75 = 551.25 -> 551 rpm`; `makers-seed` `FAULHABER`/`ULW` carry `maker: null`).
