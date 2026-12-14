# Gemini Actuator Benchmark Drop — 2026-11-27 Global Multi-Space Expansion

- **Drop file**: `libraries/actuators/drops/gemini/20261127_gemini_global_multi_space_expansion.json`
- **Drop records emitted**: 928 (816 net-new, 112 completeness/cross-verification updates)
- **Dry-build merged dataset (`build_actuators.build(check=False)` to `/tmp/gemini_check_out`)**: 1214 rotary actuators across 64 vendors (`build(check=True)` rc=1, 0 problems in Gemini drops; pre-existing warnings only in `claude_f_bore_driver_g3.json`)
- **Cross-source conflicts guarded (>5% variance omitted)**: 68
- **Blocked URLs logged**: 73 (`shopify_blocked.json` HTTP-429 endpoints + login-walled CN marketplaces)
- **Open/Out-of-Scope leads logged**: 10

## Per-Space Yield Summary

| Space | New Records | New Fields | Saturated | Notes |
|---|---:|---:|---|---|
| `region-eu-us-other` | 52 | 612 | `False` | EU/US direct OEMs: Sensodrive (23 SensoJoint tables), MAB Robotics (MA-D, MA-H, storefront SKUs), igus ReBeL 105-70; Kollmorgen/Schaeffler/NEURA next |
| `region-jp-kr-tw` | 17 | 201 | `False` | KR/TW OEMs: HIGEN HFA (18), Neuromeka CORE500 + CORE100/200 completeness, Rainbow AROS D70..D110; SBB Tech RA & Japanese makers (Nabtesco/Nidec) open |
| `trade-shows` | 12 | 72 | `False` | Show brochures & robot-parts datasheets: ZeroErr 2026 Hannover eRob I/F/H/T (18 SKUs) and PHYBOT PhyArc WRC 2025 completeness |
| `open-boms` | 6 | 52 | `False` | Full open-source BOMs: BHL 6512/5010 (15:1 PLA cycloid + characterization), ODRI Core v1/v1.1, AgiBot PowerFlow R86-3/R86-2/R52 |
| `distributors` | 79 | 844 | `False` | Global Shopify distributors: 150+ MUWEIDU, JUXIE, ChangingTek, DAMIAO, CubeMars, MyActuator, SteadyWin, LKMTECH, Xiaomi SKUs; 70 HTTP-429 endpoints logged in blocked (refused; never retried per REQ-0159 rule 4) |
| `alibaba-mic` | 578 | 7485 | `False` | Deep CN OEM export catalogs: VEICHI, Laifual, TechSoft, Atarrobot, Honpine, Leaderdrive KAH, RealMan WHJ-Torque/WHG, ENCOS Eriksen, Ti5 PRO/PRO-S |
| `servo-class` | 72 | 870 | `False` | Smart/bus & HV industrial servos: FashionStar (UART/RS485/CAN + USD), Kpower (11 servos incl 420 kg.cm HB400T), DSSERVO (6 SKUs); Hiwonder/Dynamixel follow-up open |
| `completeness` | 0 | 60 | `False` | Cross-verification & field backfill across existing base rows: torque parity, winding R/L, Kt, voltage/speed bounds, and commercial USD/EUR/CNY pricing |
| `cn-taobao` | 0 | 0 | `False` | Direct Taobao scraping behind login wall (logged in blocked); RobStride CNY list pricing cross-recovered via CN catalog mirrors |
| `cn-1688` | 0 | 0 | `False` | 1688 factory HTML behind login/anti-bot wall; factory OEM specs harvested via official CN OEM portals instead |

## Vendor Breakdown in This Drop

| Vendor | Records Emitted | Primary Topology |
|---|---:|---|
| Atarrobot | 189 | cycloid, planetary, strain_wave |
| Honpine | 174 | strain_wave |
| Laifual | 58 | strain_wave |
| FashionStar | 55 | spur |
| MUWEIDU | 52 | direct, planetary |
| Ti5 Robot | 51 | strain_wave |
| VEICHI | 39 | planetary, strain_wave |
| TechSoft | 33 | strain_wave |
| DAMIAO | 29 | direct, planetary, strain_wave |
| MAB Robotics | 28 | direct, planetary, strain_wave |
| Leaderdrive | 27 | strain_wave |
| Sensodrive | 23 | strain_wave |
| HIGEN RNM | 18 | planetary |
| SteadyWin | 18 | planetary |
| ZeroErr | 18 | strain_wave |
| RealMan | 14 | other, strain_wave |
| JUXIE Intelligent | 13 | strain_wave |
| CubeMars | 12 | planetary |
| Kpower | 11 | spur |
| LKMTECH | 11 | direct, planetary |
| ENCOS | 10 | planetary |
| RobStride | 10 | planetary |
| DSSERVO | 6 | spur |
| PHYBOT | 6 | other |
| ChangingTek Robotics | 5 | direct, other |
| AROS | 4 | strain_wave |
| AgiBot | 3 | planetary |
| Neuromeka | 3 | strain_wave |
| Berkeley Humanoid Lite | 2 | cycloid |
| Unitree | 2 | planetary |
| igus | 2 | strain_wave |
| ODRI | 1 | other |
| Xiaomi | 1 | planetary |

## Post-Review Corrections (ANS-0166)
- **R2**: Removed all HTTP-429/login retry plans from coverage notes; refused sites stay logged in `blocked` and are never retried.
- **R3**: Moved Kpower stall torques (incl. HB400T 41.188 N·m @ 28 V, 12 A stall, 790 g official weight) into `T_stall_Nm`, flagging `aifitlab.com` reseller snippet discrepancy (755 g / 400 kg·cm @ 24 V).
- **R4**: Fixed Atarrobot `Arc47..Arc150` source URL from 404 `avatarroboticparts.com` to verified `https://www.atarrobot.com/cycloidal-robot/arc-serie/Arc-cycloidal-joint-actuators.html` (all values confirmed on maker table; cross-linked to PHYBOT PhyArc in lineage drop).
- **R5**: Replaced all 66 bare homepage URLs (`Sensodrive`, `HIGEN RNM`, `AROS`, `ZeroErr`, `ODRI`, `ChangingTek`) with verified subpage/catalog URLs.
- **R7**: Confirmed MAB `MA-D gl30 (290KV)` (56 g in MA-D PDF p.4 Table 2) and Honpine `HAG-14-81` (875 g, 16.5 N·m rated, 29 N·m peak on Honpine HAG-14 table).
