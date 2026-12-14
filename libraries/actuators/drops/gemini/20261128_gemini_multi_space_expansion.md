# 2026-11-28 Multi-Space Actuator Expansion & Verification Drop

- **Drop**: [`20261128_gemini_multi_space_expansion.json`](20261128_gemini_multi_space_expansion.json) (`434` records across `38` vendors)
- **Lineage**: [`20261128_gemini_lineage.json`](20261128_gemini_lineage.json) (`15` vendor entries, `12` cross-vendor/component links)
- **Built total (`build_actuators.py` dry-run over merged `origin/main` + `20261128`)**: `2,616` actuators across `123` vendors (`171` corroborated T4, `61` lineage links / `566` grouped)
- **Validation**: `0` schema/plausibility/URL/lineage errors on any `20261128_*` drop (`28` pre-existing `no sources` warnings remain strictly in `claude_f_bore_driver_g3.json`).

## Highlights by Space

### 1. US / EU Proprietors (`region-eu-us-other`) — Westwood Robotics & maxon
| Vendor | Model | Gear / Ratio | Mass (g) | Rated / Peak Torque (N·m) | Voltage (V) | Price (USD) | Source |
|---|---|---|---:|---:|---:|---:|---|
| Westwood Robotics | Gummy BEAR (GB01) | Planetary `15:1` | `235` | `3.8 / 14` (`1.5s`) | `9–48` | `$318` | `store.westwoodrobotics.io` |
| Westwood Robotics | Gummy BEAR X (GB01 X) | Planetary `15:1` | `248` | `3.8 / 14` (`1.5s`) | `9–48` | `$368` | `store.westwoodrobotics.io` |
| Westwood Robotics | Koala BEAR (KB02) | Planetary `9:1` | `250` | `2.1 / 10.5` (`1.5s`) | `9–33.6` | `$362` | `store.westwoodrobotics.io` |
| Westwood Robotics | Koala BEAR Muscle (KBMB02) | Planetary `20:1` | `285` | `6.0 / 20` (`1.5s`; pdf `35`) | `9–33.6` | `$388` | `store.westwoodrobotics.io` |
| Westwood Robotics | Panda BEAR (PB02) | Planetary `6:1` | `685` | `11.8 / 33.5` (`1.5s`) | `9–48` | `$1,189` | `store.westwoodrobotics.io` |
| Westwood Robotics | Panda BEAR Plus (PB02P) | Planetary `6:1` | `925` | `23 / 67` (`1.5s`) | `9–48` | `$1,459` | `store.westwoodrobotics.io` |
| Westwood Robotics | Mountain BEAR (TB01) | Planetary `14:1` | `1,180` | `53 / 185` (`155` `1.5s`) | `9–48` | `$2,190` | `store.westwoodrobotics.io` |
| Westwood Robotics | Kodiak BEAR (CB01) | Planetary `7.7:1` | `2,500` | `170 / >=350` (`1.5s`) | `9–48` | `$4,200` | `store.westwoodrobotics.io` |
| maxon | HEJ 50-48-30 | Strain wave | `570` | `11 / 30` | `30–60` | `—` | `rev 0.92 PDF` |

### 2. Kinco `iFMH`, Genisom AI `CHAMP`, Unitree, & OEM Families (`region-jp-kr-tw`, `alibaba-mic`, `trade-shows`)
| Vendor | Model | Gear / Ratio | Mass (g) | OD × L (mm) | Rated / Peak (N·m) | Voltage (V) | Price (USD) |
|---|---|---|---:|---|---:|---:|---:|
| Kinco | iFMH55H100-DCAB | Strain wave `100:1` | `445` | `55 × 70` (`8.4` bore) | `7.7 / 35` | `48` | `$776` |
| Kinco | iFMH60H100-DCAB | Strain wave `100:1` | `650` | `62 × 76` (`8.5` bore) | `27 / 71` | `48` | `$827` |
| Kinco | iFMH70H100-DCAB | Strain wave `100:1` | `815` | `70 × 76` (`12` bore) | `34 / 95` | `48` | `$904` |
| Kinco | iFMH80H101-DCAB | Strain wave `101:1` | `1,130` | `80 × 84` (`16` bore) | `51 / 143` | `48` | `$930` |
| Genisom AI | CHAMP P55 | Planetary | `332` | `57 × 53` | `6.5 / 21` | `24–48` | `—` |
| Genisom AI | CHAMP P65 | Planetary | `520` | `65 × 61.8` | `11.5 / 48` | `24–60` | `—` |
| Genisom AI | CHAMP P65MAX-S | Planetary | `612` | `65 × 64.3` | `21.3 / 75` | `24–60` | `—` |
| Genisom AI | CHAMP P85MAX-S | Planetary | `1,010` | `86 × 66.9` | `43 / 180` | `24–72` | `—` |
| Unitree | B1-16 | Planetary | `1,740` | `—` (`IP68`) | `— / 140` | `36–64` | `—` |
| Unitree | IM6014 (N6014B-12.6) | Planetary `12.66:1` | `535` | `65 × 60` | `— / 31.7` | `24–75` | `—` |

Plus net-new full tables from primary OEM datasheets & maker pages: **Huayan** `JModule` (6), **ROKAE** `HSA` (6), **TC Drive** `TCP/TCHL` (22), **WEDALI** `RB200H/HK/P` (20), **Tsino Dynatron** `RJM` (5), **CoDroid** `SA` (6), **EYOU** `PH` (14), **Joy-Motion** `JRM` (31), **XYNOVA** `PR/HR` (6), **HCFA** (9), **Xuanji** `Astrall` (2), **ZDL** (7), **ZD Leader** (13), **TechSoft** `MJA/MJBX` (8), **SEmotor** `90/120 + 90CI/120CI` (36), **TLIBOT** `TSJA14–25` (4), **Motorevo** (16), **JUXIE** (15), **Ti5 Robot** (102), **MyActuator** `H/L/CEM-15/RH-11` (36), and **Waveshare** `SC09/SC15/ST3025/ST3215` (4).

### 3. `ANS-0166`, `REV-0171`, & `ANS-0177` Spot-Check / Schema Remediations
- **ZDL Harmonic Modules (`11/14/17/25/32`, `ANS-0177`)**: Fixed all 5 models against `21_智动力_关节模组.docx` so `T_peak_Nm` carries `最大瞬时转矩` (`16 / 61 / 138 / 369 / 841 N·m`), `specs_extra` carries `T_start_stop_Nm` (`启停容许转矩` `8.5 / 30 / 70 / 204 / 433 N·m`), `T_rated_is_avg_load` is flagged on `平均负载转矩`, `Harmonic Module 32` ratio fixed `101 -> 161:1`, and `brake: true` / `I_basis: rms` / `IP40` populated (`Planetary 150/250` also given `5 arcmin` backlash and `IP40`).
- **SEmotor `SETZ120CI-1KD` vs `SETZ120-1KD` (`ANS-0177`)**: Verified against `24_小象SEmotor.pdf` pp. 9–10 that `SETZ120CI-1KD` (built-in `SEmotor-C` driver table) is exact at `105 / 700 N·m`, `2.6 kg`, while `SETZ120-1KD` (external driver table) is `131.25 / 770 N·m`, `2.55 kg`. Added all `21` external-driver `SETZ90` / `SETZ120` SKUs (`integration: []`) and `T_peak_duration_s: 1.0` / `power_peak_W` across `SETZ90CI` / `SETZ120CI`.
- **Feetech `ST-3020-C001` & Nov 27 GitHub citations (`ANS-0177`)**: Added `T_rated_6V_vs_stall_8.4V` flag for `ST-3020-C001`; updated `20261127_gemini_global_multi_space_expansion.json` sources on `ODRI Core v1` (citing `mechanics/actuator_module_v1/README.md`), `DAMIAO DM-J4310-2EC V1.1` / `DM-J4340-2EC` / `DM-J8009P-2EC` (citing `website/docs/hardware/openarm-2.0/motor.mdx`), and `Unitree A1` (marking bare GitHub org/repo links `kind: "context"`).
- **Schema hygiene fixes**: Converted `integration: "integrated"` (`391` rows) -> list `["driver", ...]` and `"motor+gear"` (`DJI M3508`) -> `[]` so `links.py` sets `derived.driver = True`; normalized `"buy": "cart"` (`19` rows) -> `"cc_direct"` and `"price_route": "direct"` -> `"official_store"`.
- **Kpower HB400T (`ANS-0166 R3`)**: Verified live `kpower.com/hb400t_servo` (`790 g`, `100 × 51 × 79.8 mm`, `24–32 V`, `T_stall_Nm = 41.188`, `T_peak_Nm = null`, `I_peak_A = 12.0`). Prior reseller `755 g / 400 kg·cm` noted in `flags`.
- **Atarrobot `Arc47..150` & PHYBOT `PhyArc` lineage (`ANS-0166 R4`)**: Attributed strictly to `Atarrobot` with live `Arc68 = 112.1 N·m` peak (vs `PHYBOT PhyArc 68` `96 N·m`), `Arc95 = 283.1 N·m`, `Arc102 = 263.2 N·m`, plus confirmed `shared_platform` product + vendor links in `20261128_gemini_lineage.json`.
- **Feetech `mA -> A` bug fix**: Corrected `SM-120B-C003`, `SM-40BL-C001`, `SM-45BL-C001`, and `SM-45BL-C002` `I_rated_A` from `1000/800/900` (`mA`) to `1.0 / 0.8 / 0.9 A`.
- **DJI `M3508 P19` & Leadshine `REV-0171` omissions**: Filled `M3508` `mass_g = 365`, `OD_mm = 42`, `L_mm = 98`, `T_stall_Nm = 4.5` (`T_peak_Nm = null`); filled `HP2-56/88/105FXD17-XK-C` dimensions/masses/voltages/power/CAN/17-bit & `HJ2T-40HXD17` motor electricals & 17-bit encoder.
- **Berkeley Humanoid Lite (`5010`, `6512`) & RobStride**: Added exact `delta` winding `R_ohm`/`L_mH`/`Kt_motor_NmA`/`J_rotor_kgm2`/`J_out_kgm2`, `RS_EL_20260922.pdf` parameters (`299 CNY / $80 USD`), `10P` `Kt_out` conflict (`3.73 vs 7.73`), and verified AliExpress USD listings.

## Blocked Sources (`18` entries, per `ANS-0166 R2`)
No retries planned for refused or offline targets:
- HTTP `403`: `servodatabase.com/servos/all`, `orientalmotor.com/.../hollow-rotary-actuators.html`, `maxongroup.com/.../high-torque-actuators` (recovered via `zj-motor`), `robotshop.com/.../drs-0101`.
- HTTP `404` / `406` / `500` / DNS / timeout: `tsino-dynatron.com/products` (`zj-motor` mirror), `servodatabase.com/servo/dongbu/drs-0101`, `wiki.hiwonder.com/en/latest/` (`500`), `hds.co.jp/english/products/actuator/`, `schunk.com/.../rotary-modules`, `seeedstudio.com/...`, `xynova.com.cn/docs`, `wittenstein-group.com/.../miniaturized-galaxie`, `store.dji.com/.../rm-m3508...` (`406`, `robomaster.com` used instead), `api.github.com/orgs/RobStride/repos`, `docs.kscale.dev/` (DNS), `aibangbots.com` (TLS timeout), `bbs.eeworld.com.cn` (connection closed), `feetechrc.com/2024...` (timeout).
