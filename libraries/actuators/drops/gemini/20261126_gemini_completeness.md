# 2026-11-26 Gemini Actuator Completeness Drop (`ANS-0156`)

Companion note for [20261126_gemini_completeness.json](20261126_gemini_completeness.json).

## Coverage

- **Records**: `96` matched enrichments across `17` maker families (`19` exact `vendor` strings in [registry.json](../../../claude/benchmark/actuators/data/registry.json) / prior Gemini `2e06786` drop, `0` schema validation issues under `build_actuators.clean()`).
- **Match breakdown**:
  - `80 / 96` match existing rows in `claude/benchmark/actuators/data/registry.json` (`63` registry-only + `17` also in `2e06786`), filling **`148`** missing top-level numeric fields directly (plus `voltage_min/max_V`, `encoder_motor_bits`, `encoder_out_bits`, `temp_max_C`, `width/height_mm`, `bore_mm`, `J_rotor_kgm2`, `J_out_kgm2`, `stiffness_Nm_per_arcmin`, `control_rate_kHz`, `speed_max_rpm`, and text/basis fields).
  - `16 / 96` enrich net-new rows submitted in the unmerged 17:40 ET drop (`2e06786` on `origin/gemini/tick-20261126`: VEICHI `RB200-G*`, Ti5 `CRA-RI*`, SigGear `CPM-*`/`SG-*`, Spinea `DriveSpin *`, Harmonic Drive `RSF-14B-50`, ROBOTIS `YM070/YM080-*`).
  - `0` unmatched rows; total populated numeric fields: **`1,610`** (`16.8` avg/record) + **`243`** `specs_extra` entries.

| Maker (`vendor` keys) | Records | Primary Official Sources Inspected |
| --- | ---: | --- |
| ZeroErr (`ZeroErr`) | 5 | `ZeroErr Product Brochure.pdf` (pp. 6–7) |
| VEICHI (`VEICHI`) | 3 | `20240911043137_124451.pdf` (pp. 1–2) |
| Ti5 Robot (`Ti5 Robot`) | 5 | `ABUIABA9GAAg24i9wwYo7_Da7wM.pdf` (p. 5) |
| EYOU (`EYOU`) | 12 | `20260722104013000459_20260722104013A241.pdf` (pp. 1–12) |
| MyActuator (`MyActuator`) | 8 | `My-actuator社2024年カタログ.pdf` (pp. 20–27) & `myactuator.us/products/cem-series/cem-{25,45}` + CAD PDFs |
| DAMIAO (`DAMIAO`) | 17 | `damiaokeji.com` product pages & official spec posters (`id=102,103,109,118,120,126,127,128,142,143,144,148,149`) |
| SigGear (`SigGear`) | 6 | `siggear.cn/product/{341,344,400,402,407,428}.html` |
| HighTorque (`HighTorque`, `HighTorque Robotics`) | 4 | `hightorque.cn/product?id={115,210,2937,2938}` + official spec PNGs (`_13`..`_16.png`) |
| Spinea (`Spinea`) | 3 | `Catalogue-SPINEA-2021.pdf` (pp. 162–174) |
| Harmonic Drive (`Harmonic Drive LLC`, `Harmonic Drive Systems`) | 5 | `fha-c-miniature-spec-sheet-24v_0909.pdf` (pp. 2–8), `RSF-Bmini_manual.pdf` (pp. 2–8) |
| Synapticon (`Synapticon`) | 5 | `actilink-jp-datasheet_20260610_web.pdf` (pp. 1–13) |
| Kinova (`Kinova`) | 4 | `KIMA_Actuators_Technical_Sheet_R.05.pdf` (p. 1) |
| Rozum Robotics (`Rozum Robotics`) | 5 | `RDrive_50-110.pdf` (pp. 1–5) |
| RealMan (`RealMan`) | 5 | `develop.realman-robotics.com/en/joints/parameter/WHJ{03,10,30,60}/` |
| ROBOTIS (`ROBOTIS`) | 5 | `emanual.robotis.com/docs/en/dxl/{y/ym070-210-r051-rh,y/ym070-210-r099-rh,y/ym080-230-r051-rh,y/ym080-230-r099-rh,p/pm54-040-s250-r}/` |
| Unitree (`Unitree`) | 2 | `unitree.com/{go1,A1}/motor` |
| igus (`igus`) | 2 | `igus.com/info/rebel-gearbox-system` + official CAD ZIPs (`RL-SE-80.pdf`, `LCA_DB_RL-SE-105_Dokuzeichnung.pdf`) |

## Key Primary-Source Findings & Discrepancies

- **Numeric agreement vs `registry.json`**: **`0`** numeric conflicts (`>5%` tolerance under `build_actuators.AGREE = 0.05`) across all `80` matched registry rows.
- **ZeroErr Brochure vs Website (`3` intentional conflicts vs `2e06786`)**: `ZeroErr Product Brochure.pdf` (p. 6–7, with-brake `SHD`/`SHG` builds) lists `eRob 70F (flat)` at `67.7 mm / 830 g` (`61.4 mm / 770 g` no-brake) vs `51.0 mm / 630 g` on `zeroerr.cn`; `eRob 70I-100` at `75.3 mm / 930 g` (`870 g` no-brake) vs `71.0 mm / 820 g` on `zeroerr.com/preview`; and `eRob 80I-100` at `84.2 mm / 1250 g` (`1190 g` no-brake) vs `64.2 mm / 1030 g` on `zeroerr.cn`. Brochure also confirms `speed_max_rpm = 30 rpm` for `100:1` `eRob 70F` (`60 rpm` is the `50:1` ratio).
- **Synapticon phase inductance**: `actilink-jp-datasheet_20260610_web.pdf` explicitly specifies phase inductance in `µH @ 1 kHz` (`80/80/70/61/40 µH` → `0.08/0.08/0.07/0.061/0.04 mH`), resolving prior H-vs-mH ambiguity.
- **SigGear verbatim values & page discrepancies**:
  - `siggear.cn` prints `相位阻尼：224uΩ` (`CPM-80-25`, `SG-6010C`, `SG-6010D`) and `240uΩ` (`SG-8021`) — likely a maker `uΩ` vs `mΩ` unit typo, recorded verbatim (`0.000224` / `0.00024` Ω) with `flags`.
  - Official `siggear.cn/product/407.html` lists `SG-8021` mass as `671 g` (vs `305 g` on third-party `b2bwiki`).
  - `siggear.cn/product/400.html` (`SG-6010D`) prints `15-20 arcmin` in the summary card and `15-30 arcmin` in the spec table below; `backlash_arcmin = 20` is retained and `backlash_table_max_arcmin = 30` is stored in `specs_extra`.
- **HighTorque `Kt_out` checks**: Official spec PNGs match `T_rated / I_rated` for `HTDW-102020-03-CYC` (`2.308`) and `HTCW-120023-06-CYC` (`6.716`, `Kt_basis = out_dc`), whereas `HTCP-4531` (`0.272` vs `2/0.7`) and `HTCP-5031` (`0.54` vs `4/2`) do not match — preserved verbatim with `Kt_basis = unknown` and `flags`.

## Blocked URLs (Recorded Without Retry)

1. `https://store.hightorque.cn/products/htcp-4531-06-cyc` — HTTP 429 rate-limited (resolved via official `hightorque.cn/product?id=2937` + PNG `_13`).
2. `https://store.hightorque.cn/products/htcp-5031-06-cyc` — HTTP 429 rate-limited (resolved via official `hightorque.cn/product?id=2938` + PNG `_14`).
3. `https://rcdrone.top/products/tlibot-tsja17-motor` — HTTP 429 rate-limited; skipped.
4. `https://www.leading-robotics.com/products_detail5/53.html` — HTTP 430 refused; skipped.
5. `https://s3.ap-northeast-2.amazonaws.com/landing.neuromeka.com/upload/Neuromeka_catalog_EN.pdf` — TLS connection reset by peer.
6. `https://www.harmonicdrive.net/_hd/content/documents1/fha_mini.pdf` — 25 s timeout (resolved via official `fha-c-miniature-spec-sheet-24v_0909.pdf`).
