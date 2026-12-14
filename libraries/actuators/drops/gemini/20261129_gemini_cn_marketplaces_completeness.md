# 2026-11-29 CN Marketplaces, Completeness, & REV-0181 Remediation Drop

- **Drop**: [`20261129_gemini_cn_marketplaces_completeness.json`](20261129_gemini_cn_marketplaces_completeness.json) (`203` records: `23` new, `180` enriched, `118` newly priced, `1,333` new numeric fields)
- **Built total (`build_actuators.py` dry-run over `origin/main` + `20261129`, `claude/` reverted after verification)**: `2,639` actuators across `125` vendors (`236` corroborated T4, `482` motors, `3,698` clone candidates)
- **Validation**: `0` schema errors and `0` `implausible:*` flags on Gemini's drop (`28` pre-existing `no sources` errors remain strictly in `claude_f_bore_driver_g3.json`).

## Yield Summary by Target Brand (`unpriced` Baseline -> After Drop)

| Vendor | Total Rows | Unpriced Before | Unpriced After | Notes / Sources |
|---|---:|---:|---:|---|
| **LKMTECH** | `72` | `32` | `0` | Taobao factory/enterprise shops (`492170999`, `343206944`) + Robotopian + OpenELAB + AliExpress (`MHF5015`/`7015`); OpenELAB specs added to `MG6012E-i36B V3`. |
| **EYOU** | `53` | `41` | `6` | Robotopian + `rcdrone.top` + Taobao (`PP11D ¥1580`, `PH17 ¥3580`, `PH25 ¥4180`) + AE (`PH08`/`PH25`); `6` remaining unpriced (`PHU08L-40`, `RHU17L/20L/25L-N-F`, `PH20-101`, `PH25-101`) absent from those shops. Fixed `RHU20L-70`, `PHU17H-80`, `RHU25L-80` 100:1 peak torque column. |
| **DAMIAO** | `43` | `3` | `4` (`0` existing) | Priced all `3` unpriced base rows (`DM-D5730-1EE $110`, `DM-S2325-1EC ¥220/$74.79/$100`, `DM-J4310M-2EC ¥629/$135.25`), added Taobao alt routes + `4` explicit `hw1_x` V1.x rows (`DM-J4310-2EC hw1_2`, `DM-J4340-2EC hw1_1`, `DM-J4340P-2EC hw1_1`, `DM-J8009P-2EC hw1_1`). |
| **HighTorque Robotics** | `27` | `16` | `13` (`+1` new) | Official store (`$189–$309`) + AliExpress (`$168.26`/`$174.79` on `HTDW-5047-36`) + Feishu 12-module PDF manual + new `HTDW-3532-02-DNE` (`32:1`, `0.6/3.7 Nm`) from `Panthera-HT_Parameter_Manual`. |
| **MyActuator** | `85` | `56` | `41` (`33` existing + `8` new) | `23` newly priced via Robotopian/OpenELAB/Aifitlab (`RH-14/17/20/25/32`, `CEM-15/25`, `X6/X8/X10/X4`, `RMD-H-70/90`), full manual specs across `RH`, `L`, `QDD`, `CEM`, `H`, plus `8` new `2026 Product Catalog EN-261103` models (`EPS-HM-40/50/60/70`, `RMD-X5-P25-50-E`, `RMD-X6-P30-80-E`, `RMD-H-62-20-160-C`, `RMD-L-3108-10-C`). |
| **Ti5 Robot** | `165` | `160` | `139` | `21` exact-SKU Robotopian `CRA-RI*-PRO-{51,81,101}` (+ `-B`) prices (`$760–$1845`) + AE cross-checks (`$1349.29`, `$2112.59`, `$2068.89`). Unpriced `PRO-2`/`PRO-3`/`-S`/`NH` left unguessed. |
| **Tiantai (天太)** | `8` | `—` | `8` (new) | Extracted `HJ14`, `HJ17`, `HJ20-101/121`, `HJ25-101/121`, `HJ32-101/121` from live `gdtiantai.com/detail/130..134.html` spec PNGs. `b2b.baidu.com` `¥3565` lead verified expired (`出错了 - 百度爱采购`). |
| **mjbots** | `2` | `—` | `2` (new, priced) | `qdd100 beta 3` (`6:1`, `507g`, `100×44 mm`, `3.3/16 Nm`, `$879` MOQ=50 / devkit `$999`) + `mj5208` (`193g`, `63×25 mm`, `1.7 Nm`, `Kv 330`, `$74`). |
| **CubeMars** | `26` | `0` | `0` | Filled missing `J_rotor_kgm2`, `backlash_arcmin`, `T_backdrive_Nm`, `encoder_motor/out_bits`, `load_radial/axial_N`, `noise_dB`, `OD/L`, and `R_ohm` across `11` models (`AKE40/50/60/80/90`, `AK60/10-9 V3`, `AKA60/10-9`, `AKH70-16/48`). |

## Key Engineering Highlights & Leads

1. **`REV-0181` 7 Remediations**:
   - `maxon HEJ 50-48-30`: Updated to Datasheet rev 1.1 (`P/N 922156 rev. 01`, Jun 2026: `11/28 Nm`, `530 g`, `J_out = 0.0056 kg·m²`, `<0.8 Nm` backdrive, `60 °C` ambient, THK `RAU4005` `C = 2140 N`), superseding rev 0.92 (`30/30 Nm`, `570 g`, wrong `J_rotor` mapping).
   - `Zhongjian Zhike PO125400-B-KV2.7-27`: Added `Kt_out_NmA = 2.4`, `Kv = 2.7 rpm/V`, `backlash_arcmin = 12.0`, `bore_mm = 8.5`, `130 rpm` max, `IP67`, `CAN/CANFD` from live `bot.topsunpower.cc/products/1`.
   - `JIECANG JCHM70` (+ `JCHM50/60`, `JCBM52/62`): Attached live `https://www.jiecang.com/robotics` source confirming all specs (`...-pd539367648.html` serves a generic homepage shell without JCHM70 data).
   - `RobStride RS02-IP67`: Added live `robstride.com/products/robStride02Ip67` specs (`490g ± 5g`, `81×81×48 mm`, `170 W`, `6/17 Nm`, `7/23 Apk`, `Kt = 1.22 Nm/Arms`, `R = 0.58 Ω`, `$240` direct) exposing manual `380 g` copy-paste error.
   - `ROBOTIS DYNAMIXEL-Y YM080/YM070 R051/R099-RH`: Added `load_moment_Nm` (`63.0 / 76.9 / 44.5 / 54.4 N·m`) from `output_bearing_y_r.md` and clarified `19-bit` single-turn encoder sits on motor side (`encoder_motor_bits = 19`).
   - `Feetech SM-160B-C001`: Added `speed_noload_rpm = 55.25` (`0.181 s/60°`), `34×47×62 mm`, `pole_pairs = 2`, `I_peak_A = 9.0`, `backlash = 30 arcmin`, `12-bit`, `60 °C`.
   - `DAMIAO DM-J4340P-2EC`: Added `mass_g = 381.0` (`COMP[255]` flagged `mass_blank_in_guide`), aligned 48V row electricals (`15~52 V`, `2.5/9 A`, `33.9 W`, `57×56.5 mm`).
2. **`RobStride 10P` Dual `Kt_out` Conflict**: Live `robstride.com/products/robStride10P` (`Kt_out = 3.73 N·m/Arms`, `14 N·m @ 100 rpm`, `R = 1.41 Ω LL`, `L = 0.75 mH`, `J_out = 0.00625 kg·m²`, `14 pp`, `$215`) is preserved alongside the PDF manual's conflicting `7.73 N·m/Arms @ 50 rpm` condition without overwriting either basis.

## Space Coverage & Blockers (`REQ-0180` Stop-Rule Accounting)

- **Saturated (`distributors`)**: Complete public Shop catalogs ingested for Robotopian (`250`), OpenELAB (`250`), Aifitlab (`250`), RCDrone (`250`), HighTorque Shop (`16`), and mjbots Shop (`58`).
- **Unsaturated / Blocked**:
  - `cn-taobao`: `tmg-wormhole` rate-limit redirect blocked taglist searches beyond LKMTECH official shops, DAMIAO search, and EYOU search.
  - `cn-1688` & `cn-jd-xianyu`: blocked by login walls / Goofish anti-bot (`非法访问`).
  - `aliexpress`: harvested `18` detail pages (`7` verified unhydrated/unrelated excluded); further brand SKUs require authenticated session or manual browsing.
  - `b2b.baidu.com`: Tiantai `¥3565` lead URL expired (`出错了 - 百度爱采购`).
  - `smc-powers.com`: `ERR_BLOCKED_BY_CLIENT`.
