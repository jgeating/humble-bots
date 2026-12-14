# Actuator Deep-Extract, B2B Storefronts, OpenArm BOM &amp; Automatica 2027 (`2026-12-07`)

**Drops:** [completeness &amp; storefronts JSON](libraries/actuators/drops/gemini/20261207_gemini_completeness_tradeshows_b2b_procurement.json) (`89` records: `60` updates + `29` new SKUs) &middot; [lineage JSON](libraries/actuators/drops/gemini/20261207_gemini_lineage.json) (`2` vendors, `22` links)

## Decision Takeaways

- **Cheapest in-stock CAN harmonic actuators tonight:** Sito direct store [`sitodrive.com`](https://www.sitodrive.com/en/product_detail?productid=1346) lists **`EA-40-C` at `$345`** (`40&times;55 mm`, `175 g`, `1.6 / 3.1 N&middot;m`, `100` in stock), **`EA-52-C` at `$395`** (`52&times;69 mm`, `390 g`, `3.2 / 7.8 N&middot;m`), and **`EA-70-C` at `$445`** (`70&times;74 mm`, `575 g`, `4.5 / 13 N&middot;m`). On `aifitlab.com`, **`TA-40` returned to stock** (`$448` no-brake, `50` &amp; `100:1`), **`TA-52`/`TA-70`** are in stock (`$508`/`$568`), and **`TA-80`** is out of stock (`$608`).
- **OpenArm 2.0 BOM beats single-unit retail by `19%–42%`:** Live `ActuatorsTable.tsx` JPY line costs (`1 JPY = $0.006222`, `2026-12-07`) put `DM-J8009P-2EC` at **`$320.11`** vs `$395`, `DM-J4340P-2EC` at **`$130.87`** vs `$175`, `DM-J4340-2EC` at **`$116.31`** vs `$198.99`, and `DM-J4310-2EC V1.1` at **`$87.20`** vs `$124.99`.
- **Two OEM families resolved cleanly via product-level lineage:** `ZBDynamiX` is a mixed catalog brand carrying **`Wuxi Quanzhibo` (`Motorevo` `PA`)** under **`ZPA`** (`10` SKU links) and **`Wuxi Juxie` (`CE-RB`)** under **`ZHA-R48..R120`** (`11` SKU links) &mdash; linked per SKU to avoid falsely merging the two upstream OEMs. `Synapticon ACTILINK-JD 12 DUO` (`124 mm`, `20:1`, `12.6 mm` bore) maps (`suspected`) onto the **`MyActuator RMD-X12-P20`** platform (`+17.2 mm`, `+115 g` for the integrated Circulo EtherCAT stack).
- **`REQ-1011` resolved (Gemini side):** Moved all `12` Gemini `DYNAMIXEL-Y` stall/instantaneous peaks (`YM070`/`YM080`) from `T_peak_Nm` to `T_max_Nm` in [`20261126_gemini_completeness.json`](libraries/actuators/drops/gemini/20261126_gemini_completeness.json) and [`20261127_gemini_focus_spaces_expansion.json`](libraries/actuators/drops/gemini/20261127_gemini_focus_spaces_expansion.json).
- **Blocked honesty:** `roscon.ros.org` is gated by an **Anubis proof-of-work anti-bot challenge**; left unbypassed and logged in `blocked`.

---

## Summary by Space &amp; Vendor

| Vendor / Space | Type | Count | Key Verified Figures &amp; Specs | Primary Source |
|---|---:|---:|---|---|
| **Sito** (`sitodrive.com`, `aifitlab`) | Updates + New | `7` + `15` | `EA-40/52/70-C` `$345/$395/$445`, `TA-40-C/EC` `$475/$570`, `TA-52-C` `$538`, `TA-70-C` `$598`; `Start/Stop` &rarr; `T_peak`, higher `Peak` column &rarr; `T_max` | [TA PDF](https://sitodrive.com/docs/TA_Actuator_Catelog.pdf) &middot; [EA-40-C](https://www.sitodrive.com/en/product_detail?productid=1346) |
| **ZBDynamiX** (`ZPA`, `ZHA`, `ZPAX`) | Updates + New | `32` + `9` | `11` ZPA + `3` Lite `Kt_out` (`1.0–7.4 N&middot;m/A_rms`), `14-bit`, `2 kHz`; `18` ZHA `19/21-bit`, `20 kHz` / `1.6 kHz` (`FBT-EC-I`); `5` `ZPAX` (`&lt;2 s` &rarr; `T_max`) + `4` `ZHA FNT/FBT` | [ZHA V260930](https://www.zbdynamix.com/photo/zbdynamix/document/149412/ZBDynamiX-Harmonic%20Joint%20%20Actuator%20Datasheet_V260930.pdf) &middot; [Cat V261112](https://www.zbdynamix.com/photo/zbdynamix/document/161157/ZBDynamiX%20-%20Robotic%20Solutions%20%20Catalog%20_V261112.pdf) |
| **Synapticon** (`JD`, `JP`, `SC`) | Updates + New | `11` + `5` | New `ACTILINK-SC` `60/80 mm` square-flange direct drives (`0.65–3.2 N&middot;m` cont @ `3000 rpm`, `200–1000 W`, `IP65`); `JD/JP` `2026` PDF peak eff (`74.7–83.3%`) &amp; brake torques (`0.5–4.0 N&middot;m`) | [ACTILINK-SC-8-2](https://synapticon-resources.s3.eu-west-1.amazonaws.com/pdfs/Datasheet_ACTILINK-SC-8-2.pdf) &middot; [JD-DUO](https://cdn.prod.website-files.com/651ab5ec2db08ef390555f5a/6accf15a30d295cfed81c8b3_actilink-jd-duo-datasheet_20261012_web.pdf) |
| **AutomationWare** (`AW-J17..J40`) | Updates | `5` | Filled `OD` (`94–154 mm`), `L` (`170–210 mm`), `bore` (`14–24 mm`), `mass` (`1.7–8.0 kg`), `24–48 V`, `154–570 W`, `20-bit` dual + torque encoders, `EtherCAT Safe` | [Neobotix AW-J PDF](https://www.neobotix-robots.com/fileadmin/images/downloads/Datenbl%C3%A4tter/Automationware-AW-Robotics-Joints-J-EN.pdf) |
| **DAMIAO** (OpenArm 2.0 BOM) | Updates | `4` | Live BOM JPY/unit: `J8009P` `$320.11` (`qty 4`), `J4340P` `$130.87` (`qty 2`), `J4340` `$116.31` (`qty 2`), `J4310 V1.1` `$87.20` (`qty 8`) | [ActuatorsTable.tsx](https://raw.githubusercontent.com/enactic/openarm/main/website/src/components/ActuatorsTable.tsx) |
| **maxon** (`Exoskeleton Joint`) | Update | `1` | `10–50 VDC`, `22 rpm` max, `17-bit SSI` output, `CAN / RS-232`, `EC 90 flat` + `EPOS4` + `4096 MILE` | [Control Design](https://www.controldesign.com/motion/motors/product/11309001/maxon-motor-motion-components-maxon-motor-exoskeleton-joint-actuator) |
| **Automatica 2027** (Munich PDF) | Trade show | `14` leads | Dec 4, 2026 preliminary list (`9` pp, `470` exhibitors): identified `14` actuator/encoder/reducer exhibitors (`#18` Alva .. `#463` ZBDynamiX Co., Ltd.) | [Preliminary PDF](https://messe-muenchen.canto.global/direct/document/co7u682q0d31hage5ofdeg7k61/dcblYd-L7crKoGpEAhMACQ4GLEs/original?content-type=application%2Fpdf&name=automatica+2027_Preliminary+list+of+exhibitors_15.10.2027.pdf) |

---

<details>
<summary>New SKUs (29) &amp; Live Store / BOM Pricing Breakdown</summary>

### Synapticon `ACTILINK-SC` Direct-Drive Integrated Servos (`DE`, `48 V`, `24–60 VDC`, `18-bit`, `IP65`)

| Model | Frame &times; L (`mm`) | Mass (`g`) | `T_rated` / `T_peak` (`N&middot;m`) | `P_rated` / `P_peak` (`W`) | Speed (`rpm`) | `Kt_motor` (`N&middot;m/A`) |
|---|---|---:|---:|---:|---:|---:|
| `ACTILINK-SC 6-1` | `60&times;60 &times; 104` | `1100` | `0.65 / 2.5` | `200 / 520` | `3000 / 4500` | `0.11` |
| `ACTILINK-SC 6-2` | `60&times;60 &times; 121` | `1400` | `1.3 / 5.0` | `400 / 1040` | `3000 / 4500` | `0.13` |
| `ACTILINK-SC 6-3` | `60&times;60 &times; 141` | `1800` | `1.9 / 8.0` | `600 / 1670` | `3000 / 4500` | `0.14` |
| `ACTILINK-SC 8-1` | `80&times;80 &times; 124` | `2400` | `2.4 / 9.5` | `750 / 2480` | `3000 / 4500` | `0.13` |
| `ACTILINK-SC 8-2` | `80&times;80 &times; 137` | `2900` | `3.2 / 13.0` | `1000 / 3400` | `3000 / 4500` | `0.11` |

### Sito Direct Store &amp; Catalog New SKUs (`15`)

- `TA-52 100:1`: `52&times;68.63 mm`, `8 mm` bore, `470 g`, `5.4 / 19 / 30 N&middot;m` (`T_max` prints `35 N&middot;m` on `aifitlab`), `40 rpm`, `25 / 160 W`, `$508` (`in stock`, `$538` with brake).
- `TA-40-EC` (`51:1`, `101:1`): `40&times;57 mm`, `6 mm` bore, `200 g`, `EtherCAT`, `1.6/3.1/6.1` &amp; `2.4/4.6/8.7 N&middot;m`, `30/25 W`, **`$570`** (`inv 100`).
- `EA-40-C` / `EA-52-C` / `EA-70-C` (`51:1`, `101:1`): `CAN`, `24 V`, `30/25 W`, `$345` (`175 g`), `$395` (`390 g`), `$445` (`575 g`, `inv 100`).
- `TA-40-C` / `TA-52-C` / `TA-70-C` (`51:1`, `101:1`): `CAN`, `$475` (`210 g`, `inv 94/89`), `$538` (`480 g`, `inv 95/99`), `$598` no-brake / `$628` w/ brake (`780 g`, `inv 100/98`, `60/72 W`).

### ZBDynamiX Catalog V261112 New SKUs (`9`)

- `ZPAX-R50/65/84/100/122` planetary (`ratio 25 / 22.7 / 21.6 / 22.2 / 25.1`, `300–1600 g`, `4–8 mm` bore, `Peak Torque &lt;2 s` &rarr; `T_max_Nm` = `11 / 39 / 60 / 220 / 314 N&middot;m`).
- `ZHA-R58-101-FNT-I` (`710 g`, `45 N&middot;m`), `ZHA-R68-101-FBT-I` (`1150 g`, `82 N&middot;m`), `ZHA-R83-101-FBT-I` (`1600 g`, `120 N&middot;m`), `ZHA-R102-161-FBT-I` (`2600 g`, `350 N&middot;m`).

### Automatica 2027 Exhibitors &amp; Lineage Summary

- **Automatica 2027 (`14` relevant IDs of `470`):** `#18` Alva Industries (`NO`), `#110` Faulhaber (`DE`), `#111` Heidenhain (`DE`), `#175` Harmonic Drive SE (`DE`), `#185` iC-Haus (`DE`), `#235` Leader Harmonious Drive (`CN`), `#259` maxon international (`CH`), `#283` Nabtesco (`DE`), `#291` Neugart (`DE`), `#364` SHENZHEN PICEA MOTION (`CN`, open lead), `#394` Suzhou Joy-Motion (`CN`), `#397` Synapticon (`DE`), `#416` Ti5robot (`CN`), `#463` ZBDynamiX Co., Ltd. (`CN`).
- **Lineage (`22` links in `20261207_gemini_lineage.json`):** `10` `ZBDynamiX ZPA` &harr; `Motorevo` (`PA43..PA105`, `white_label`, `likely`), `11` `ZBDynamiX ZHA-R48..R120` &harr; `JUXIE Intelligent` (`CE-RB`, `white_label`, `likely`), `1` `Synapticon ACTILINK-JD 12 DUO` &harr; `MyActuator RMD-X12-P20-320` (`shared_platform`, `suspected`).

</details>
