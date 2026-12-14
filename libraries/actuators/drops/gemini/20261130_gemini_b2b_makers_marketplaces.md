# 2026-11-30 Browser Spaces, CN Makers, B2B Portals & AliExpress Drop

- **Drop**: [`20261130_gemini_b2b_makers_marketplaces.json`](20261130_gemini_b2b_makers_marketplaces.json) (`142` records: `91` new models across `7` new vendors + existing makers, `51` enriched rows, `8` newly priced models, `1,285` new numeric fields + `2` JZD CN B2B frame quote extras, `15` datasheet conflict flags verified across sources)
- **Built dry-run total (`build_actuators.py --check`, `claude/` reverted afterward)**: `3,704` actuators across `157` vendors (`+91` actuators, `+7` vendors vs `3,613` / `150` baseline; `420` corroborated T4, `+1`; `482` motors; `8,563` clone candidates)
- **Validation**: Exit code `0`; `0` schema errors and `0` `implausible:*` flags on Gemini's drop (`claude/` kept completely unmodified).

## New Makers & Models (+91)

| Vendor | New | Enrich | New Fields | Source / Highlights |
|---|---:|---:|---:|---|
| **Aerospace Kaite (`成都航天凯特`)** | `27` | `0` | `347` | WRC 2026 `A724.pdf` (`4` planetary `LJJM-D-*` 7.75–33:1; `23` harmonic `LJJM-R-*` frames 70–170 mm, ratios 51–121:1, 17-bit ST + 16-bit MT). Flagged `LJJM-R-8081-121` print anomaly (`112 Nm` &lt; `143 Nm` @ 101:1). |
| **Haozhi (`昊志机电`)** | `27` | `0` | `405` | Official PNG table (`haozhihs.com`, sizes `14/17/20/25/32/40` across `50/80/100/120/160` ratios, `48 V`, EtherCAT, 18-bit out, friction-damper brake, stiffness `1.1–41 Nm/arcmin`, start-stop `T_peak` + momentary limits in `specs_extra`). Flagged `17-120` `112 Nm` &lt; `143 Nm`. |
| **CoMotion (`科盟创新`)** | `10` | `0` | `102` | `HP106` PDF (`9` planetary `KM-BP/RP` 12-bit + Hall non-hollow and `KM-VP/HP` dual-21-bit hollow) + `komorobot.com/api/products` `32#` cycloid (`Ø164×90 mm`, `5 kg`, `108~305 Nm`). |
| **Inovance (`汇川技术`)** | `6` | `0` | `114` | Official KCB manual `19012925-SC_A00` (`KCB-70P22-30E/80E`, `95P10-100E`, `95P25-100E/160E`, `125P24-300E`: exact tooth ratios `10.38–25.50`, 23-bit + 18-bit, `&lt;10'`, EtherCAT, `non-hollow` per CAD pp.23–24). |
| **KOFON (`湖北科峰`)** | `6` | `1` | `98` | Official CN pages (`kofon.com.cn/products_detail/{88..91,1430478512256126976..1430480168641302528}.html`): adds `KR060-22`, `KR070-25`, `KR080-19`, `KR095-23`, `KR110-23`, `KR128-22` + fills missing rated torque/power/currents/`Kt_motor`/`2,170 g` on `KR090-25`. Distinct from bare reducer pages (`87, 92–95, 1430477106942623744`). |
| **Direct Drive Tech (`本末科技`)** | `5` | `0` | `51` | Official HTML JSON-LD + CAD (`HMD045044-P`, `HMD061061-P` hollow `Ø4.0`, `HMD085066-P`, `HMD100057-P`, `HMD108090-P`; `CANFD`, dual magnetic encoders). |
| **JUXIE Intelligent (`无锡巨蟹`)** | `4` | `15` | `61` | Resolved WRC 2026 `A042.pdf`: adds `CE-RB-R58-101-FNT-I`, `R68-101-FBT-I`, `R83-101-FBT-I`, `R120-161-FBT-I`, fills `speed_rated_rpm`/`power_rated_W`/`20 kHz` on `9` `CE-RB` rows, plus `J_rotor=5e-4 kg·m²` / `bore=13 mm` / `19-bit` from WRC 2025 `A058.pdf`. |
| **AliExpress New SKUs (`6`)** | `6` | `—` | `20` | PDP-verified: `SteadyWin ED86-39-FS` (`$662.12`, IP67, 52/220 Nm, 39:1, CANFD), `Sito TA-52` (`$525.29`, 50:1 no-brake, RS485, hollow), `Shop1105202795 Store RD53-RR10-D2` (`$239.09`, 10:1, 24V), `JxPneumatic E20-H08-50` (`$589.10`), `E30-H11-100` (`$1,006.52`), `SigGear CPM-105-45` (`$1,352.29`). |

## Completeness & Price Audits (+51 Enriched Rows)

1. **`Hangzhou Turui` (`TR-4010-50`..`TR-7025-100`, `+46` fields)**: Decoded WRC 2024 `1aazv5.pdf` ToUnicode streams (`pp.3–5`) + CAD images (`img_21..26`), unlocking `OD/L/bore` (`55×56 Ø6.5` to `110×110 Ø11`), `mass_g=1400` on `TR-7015-100`, `24–48 V`, `30–350 W`, `ratio 50/100`, speeds, `CAN`, brake, and `img_25` harmonic exploded view (flagging that base rows still carry `gear='other'`).
2. **`ZeroErr` (`eRob142I`, `eRob170I`) & AliExpress Routes**: Priced unpriced `rfq` rows `eRob142I` (`$2,423.59`) and `eRob170I` (`$3,639.29`) via verified AE PDPs + filled `bore=18 mm`, `48 V`, `1000 W`, `IP54`, `J_rotor` from official eRob XLSX + logged JZD `m.gys.cn` uniform-frame CN quotes (`¥8,500`/`¥12,000`, ratio unstated). Also logged AE `price_alt` reseller PDPs for `CubeMars` (`AKH70-16 $788.89`, `AK60-39 V3.0 $800.79`, `AK45-36 bare $230.69`) and `MyActuator` (`RMD-X15-P20-450 $2,842.19`, `RMD-X8-P20-120 $903.85`). Caught `4` accessory/cable default selector traps (`AKH70-16 $12.39`, `RMD-X4-36 $60.69`, `RMD-X6-60 $73.79` vs `$726.99` unit, `GIM8108-48 $34.39` GDS68 board).
3. **`CoDroid`, `Genisom AI`, `DEEP Robotics`, `RealMan`, `TechSoft MJBX`**: Filled `CoDrive SA14–40` missing `OD_mm` (`76–176 mm`), `19-bit` motor encoder, `4 kHz`, `IP54`; Sept 2026 `Genisom` voltage ranges & delta flags (`P55`, `P65`, `P65MAX-S`, `P85MAX-S`, `W150/190`); `DEEP J60-6/10` `14-bit` out + `12–36 V` / `30 A` phase conflicts; `RealMan WHJ120-S-D88-100-E` (`857 W`, `16/18-bit`, `J_rotor=1.26e-4`); `TechSoft MJB14B..25T` XLSX allowable bending moment conflict (`20–80 Nm` vs `80–420 Nm`).

## `cn-b2b-portals` Debunks & Space Coverage

- **Placeholders & reseller debunks on `m.gys.cn`**:
  - `Ti5 ¥2998/¥2999` (`5437803079`, `5437802547`) & `GK ¥16k–18k` (`4911824870`) from `北京高控立德` (`goldkongmotion`): storewide boilerplate prices & concatenated Synapticon/Celera copy.
  - `JZD 精自达` (`jingzida`): confirmed multi-brand Beijing reseller (`Renishaw`, `Kollmorgen`, `Synapticon`, `Rozum`, `ZeroErr`); previously ingested `5445679251.html` (`JZD-GJMZ-14`) now returns **`404` (`页面不存在`)**; `5445708525.html` lists an unframed `10 kW 48V ¥6500` generic item; eRob listings quote flat per-frame CNY without ratio selection.
  - `EYOU` (`yiyoujiqiren`: unmodelled `¥1000/¥2000` deposit/placeholders), `SEmotor SETZ120` (`4807295276`: `¥999.99` bare-motor custom `0.4–100 kW`), `TechSoft MJX` (`5354372706`: `面议`), `Hobbywing P50M` (`400 V` drone propulsion, dead end).
- **Coverage & Saturation (`COVERAGE.md`)**:
  - `aliexpress`: **`saturated: true`** (`40` pages across `5` queries, every query `>=2` trailing zero-yield pages past last new joint actuator find).
  - `cn-makers` (`54` new, `770` fields), `trade-shows` (`31` new, `454` fields), `completeness` (`39` fields), `cn-b2b-portals` (`2` `specs_extra` + debunks): **`saturated: false`**; `m.gys.cn` rate-limited with `访问异常` after `p28`.
  - **Blocked (not bypassed)**: `b2b.baidu.com` (CAPTCHA), `alibaba.com` (Captcha), `made-in-china.com` (HTTP 403), `s.taobao.com` (login gate), `taileisz.com` (429), `chietom.com` (conn reset), `globalspec.com` (403), `haozhihs.com/show.php?id=814` (403), `thefastfile.com` KOFON OSS PDF (403), `select.kofon-motion.com` (`ERR_BLOCKED_BY_CLIENT`).
  - **Open leads preserved**: `Liangzhi 600 Nm`, `Fourier FSA` (SDK/URDF lack SKU tables), `Motorevo CA`, `Chietom CT-CHR`, `Tailei`, `BDI StrideCore-125-24-48` (`zj-motor` lacks primary datasheet), WRC 2026 `A194/A107/A423/A213/A185/A241`.
