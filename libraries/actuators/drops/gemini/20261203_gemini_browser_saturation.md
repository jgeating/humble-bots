# Night 2026-12-03 — Browser & Store Saturation Drop (`583` Records, `0` New Flags)

**Verdict:** Against `origin/main`, registry grows **4186 &rarr; 4368 actuators (+182)** across **190 vendors** (`build_actuators.py --check` exit `0`, `441` T4 corroborated, `482` motors, `81` lineage links grouping `1,733` actuators); [`20261203_gemini_browser_saturation.json`](20261203_gemini_browser_saturation.json) adds **583 records** (`182` net-new, `401` enriched, `561` priced, `4,821` fields) and [`20261203_gemini_lineage_browser.json`](20261203_gemini_lineage_browser.json) adds **7 OEM links** with **0 new conflict or plausibility flags** in built output. All **6 open leads** from [`ANS-0220`](../../comms/inbox/gemini/20261202_0410_ANSWER-ANS-0220_night-2026-12-03-focus-renumber-open-leads-satur.md) and `2026-12-02` are closed, **12 open robot BOMs** are audited, and **6 AliExpress brand searches** paginated past 2+ zero-new-SKU pages (`0/0` net adds).

## Inventory &amp; Coverage (`30` Vendors, `583` Records)

| Vendor | Total | New | Enriched | Priced | Price Range (USD) | Verified Highlights |
|---|---:|---:|---:|---:|---:|---|
| Feetech | 81 | 0 | 81 | 81 | $10&ndash;$1,160 | `HL-2915..3640`, industrial `FT`/`SM`/`STS` AIFitLab catalog pricing |
| Honpine | 52 | 0 | 52 | 52 | $1,775&ndash;$3,370 | `HPJM-RE30..70-PRO` ratio-specific SKUs via AIFitLab |
| Tailei | 48 | 0 | 48 | 48 | $760&ndash;$1,115 | `CRA-RI30..100-PRO` brake/standard pricing across ratios |
| TC Drive | 43 | 0 | 43 | 43 | $1,170&ndash;$1,630 | `TCHL-11/14` &amp; `TC*` harmonic modules (`50..121:1`) priced |
| Leaderdrive | 42 | 16 | 26 | 42 | $180&ndash;$5,085 | `KAH-14..40` electrical tables (`220V/110V/48V`) + `KMF-060AL/BL`..`KHF` (`OD 60&ndash;145 mm` per `KMF_Product_Introduction_Manual.pdf` p.2&ndash;3) |
| SteadyWin | 42 | 24 | 18 | 42 | $29.90&ndash;$658.60 | Official Shopify `119`-item dump: `GIM*`, `ED65-30-FS`, `EDW192-6-FS`, `WGG`/`DD`/`WK` |
| EYOU | 32 | 0 | 32 | 32 | $430&ndash;$810 | `RHU14L/17L`, `PHU14H` AIFitLab pricing across `50/80/100:1` |
| ENCOS | 29 | 22 | 7 | 28 | $625&ndash;$2,370 | `22` Gen-2 harness-bore (`4&ndash;10 mm` wire bore) SKUs + `7` non-hollow enrichments (`OD 60&ndash;124 mm`, `36&ndash;450 Nm`, `460&ndash;2,917 g`) |
| MyActuator | 25 | 19 | 6 | 25 | $180&ndash;$1,300 | `RMD-FL-38-08/12`, `RMD-X4/X6/X8` (`$195&ndash;$645`) + `EPS-CEM-45-E-N` (`$1,300`) |
| Hobber | 25 | 25 | 0 | 25 | $1,800&ndash;$4,400 | `HAG-11..40`, `HAT`, `HAS` AIFitLab pricing (`Honpine` OEM twin; `11.4&ndash;800 Nm`) |
| Laifual Drive | 23 | 0 | 23 | 23 | $790&ndash;$2,210 | `L70I..M170` ratio-specific AIFitLab pricing (`51/81/101/121:1`) |
| TLIBOT | 20 | 17 | 3 | 20 | $1,025&ndash;$1,380 | `TSJA14-80`..`TSJA32-120` (`30&ndash;484 Nm`, `380&ndash;5,070 g`, `Weight(Kg)` scaled &times;1000) |
| RealMan | 14 | 0 | 14 | 14 | $900&ndash;$3,950 | `WHJ03/10-N`, `WHG1410..32360` AIFitLab catalog pricing |
| Huayan Robotics | 12 | 0 | 12 | 12 | $900&ndash;$2,200 | `JModule 11..20` / `Humanoid joint module 11..20` AIFitLab pricing |
| CmdRob | 12 | 12 | 0 | 12 | $920&ndash;$2,050 | `L70I/80I/90I/110I/142I/170I` (`23&ndash;738 Nm`, `48 V` Laifual OEM twin) |
| TTBOT | 11 | 11 | 0 | 11 | $640&ndash;$1,545 | `XZ25`, `D40B/D45B`, `HJ14..HJ32` (`66&ndash;590 Nm`, `1,100&ndash;17,900 g`) |
| KPower | 10 | 0 | 10 | 10 | $25&ndash;$1,930 | `DM1500-W`, `DMC811`, `DSC090`, `HB150T..400T`, `HC1510`, `RC05P` |
| Daran | 10 | 0 | 10 | 0 | RFQ | `HCA-20/60`, `PDA-01..54` tables (`OD 53&ndash;90 mm`, `3&ndash;180 Nm`, `253&ndash;2,320 g`) |
| Leadshine | 10 | 10 | 0 | 10 | $79&ndash;$239 | Official Shopify `FM2-*` direct-drive frameless (`OD 43&ndash;85 mm`, `0.82&ndash;10.8 Nm`) |
| Motor Dr | 8 | 8 | 0 | 8 | $160&ndash;$635 | Frameless `MDD032..MDD115` (`OD 32.5&ndash;115.3 mm`, `0.15&ndash;29.2 Nm`) |
| HighTorque Robotics | 6 | 2 | 4 | 2 | $355&ndash;$455 | Official Shopify `HTPU-60BM/70BM-35-NE` (`558/808 g`) + `HTDW` square-housing (`75&times;75` / `60&times;60 mm`) &amp; `HTDW-7256-35-NE` (`850 g`, `15/60 Nm`) fixes |
| Tiantai | 6 | 0 | 6 | 6 | $960&ndash;$1,545 | `HJ17..HJ32` export AIFitLab pricing vs `CNY 2,389&ndash;2,889` domestic baseline |
| MagicLab | 5 | 0 | 5 | 0 | RFQ | `H60` (`64 mm`, `590 g`, `33/90 Nm`), `H70` (`70 mm`, `900 g`, `30/96 Nm`), `P60N30/P90N20/P110` |
| I2RT | 4 | 4 | 0 | 4 | $229&ndash;$529 | Official `GF43X10-10`, `GF43X40-10/16`, `GF62X48-10` (`7&ndash;95 Nm`, `300&ndash;767 g`) |
| Direct Drive Tech | 3 | 3 | 0 | 3 | $119&ndash;$359 | Official `M0602C-112`, `M0601C-111`, `M1502E-111` (`1.1&ndash;10 Nm`, `300&ndash;1,860 g`) |
| ENVO | 3 | 3 | 0 | 3 | $380&ndash;$880 | `EM-HA-58L/60` (`13.2/35.7 Nm`) &amp; `EM-CA-89` (`95 Nm`, `1,320 g`) |
| LUMOS | 3 | 3 | 0 | 3 | $750&ndash;$3,150 | `LUM-P-60-05/30` (`17/102 Nm`) &amp; `LUM-P-104-24` (`380 Nm`, `1,800 g`) |
| MOFLON | 2 | 2 | 0 | 0 | RFQ | `KCERP-M120`, `KHSP-M17100` (`100:1`) per [`ANS-0220`](../../comms/inbox/gemini/20261202_0410_ANSWER-ANS-0220_night-2026-12-03-focus-renumber-open-leads-satur.md) |
| HexFellow | 1 | 1 | 0 | 1 | $149.99 | `HEXMOTOR 4310` (`10:1`, `OD 57 mm`, `3/7 Nm`, `310 g`) |
| ROBOTIS | 1 | 0 | 1 | 1 | $119.99 | `DYNAMIXEL XC430-T240BB-T` (toddlerbot BOM price enrichment) |

## OEM Lineage &amp; Alias Findings ([`20261203_gemini_lineage_browser.json`](20261203_gemini_lineage_browser.json))

| Pair | Relation | Confidence | Evidence Summary |
|---|---|---:|---|
| `CmdRob` &harr; `Laifual` / `Laifual Drive` | `white_label` | confirmed | `L70I..M170` share identical dimensions, `Kt`/`R`, ratios, rated (`9..484 Nm`), start-stop peak (`23..738 Nm`), and max instantaneous (`46..1,400 Nm`) torque tables (`$920&ndash;$2,050`) |
| `TTBOT` &harr; `Tiantai` | `brand_alias` | confirmed | Export storefront for `HJ17/20/25/32` (`80&ndash;142 mm`, `1.49&ndash;5.78 kg`, `34/100&ndash;155/350 Nm`; `$905&ndash;$1,545` export vs `&yen;2,389&ndash;2,889` CN) |
| `Hobber` &harr; `Honpine` | `oem_rebadge` | confirmed | `HAG/HAT/HAS` series share exact `Honpine` frame codes, `HAT-11 8.3/11 Nm`, `HAG-11 510 g` |
| `Atarrobot` &harr; `HighTorque Robotics` | `oem_rebadge` | confirmed | `PU-6035/7033-04-CNE` match `HTPU-6035/7033-04-CNE` (`558/808 g`; Atarrobot prints `237 g` typo) |
| `Atarrobot` &harr; `VEICHI` | `oem_rebadge` | confirmed | `MP-A4310..A10020` match `VEICHI RB200-G1236..G10024` planetary tables |
| `Atarrobot` &harr; `PHYBOT` | `oem_rebadge` | likely | `Arc 47/55/68/78/102` match `PHYBOT PhyArc 47/55/68/78/102` cycloid series |
| `I2RT` &harr; `Rovomotor` | `brand_alias` | confirmed | Dual Shopify storefronts serving identical `GF43X10-10`, `GF43X40-10/16`, `GF62X48-10` JSON SKUs |

## Open-Lead Closures (`2026-12-02` / `ANS-0220` + RobStride PDFs)

| Lead | Closure Verdict | Recorded Finding |
|---|---|---|
| Gearsway `BK12L..BK25L` | **Closed** | Captured on `gkzhan/st206676` (`CNY 7k&ndash;10k` class) and already ingested in the 2026-12-02 drop |
| MOFLON `KCERP-M120` / `KHSP-M17100` | **Closed** | Added as `rfq` records in this drop (`2` new rows; official public site lists zero pricing) |
| Unitree `GO-M8010-6` `$60.59` / `A1` `$48.59` | **Closed (debunked)** | Multi-SKU accessory/cable bait on AliExpress; official `shop.unitree.com` prices are **`$369`** (`GO-M8010-6`), **`$500`** (`A1`), **`$3,000`** (`B1`), **`$269` (`$150` intro)** (`IM6014`), **`$25`** (`YS-342026-S288`), **`$45`** (`J288`). **`SV1-25` (`$229` official / `$317` AIFitLab) is a stereo binocular camera**, NOT an actuator |
| MAKIINA `Small` (`39:1`) &amp; `Medium` | **Closed** | `MAK-ACT-22` (`$90`, `240 g`) already verified in the 2026-12-02 drop; `Small 39:1` confirmed unpriced/unspecced RFQ |
| Readee integrated joints | **Closed (dead end)** | `readee.com` / `readeerobot.com` actuator endpoints unreachable / bare harmonic reducers &amp; brakes only |
| SEmotor `SEAF70/90/120` &amp; `SETZ` | **Closed (RFQ / gated)** | Product HTML confirms RFQ status; PDF datasheet downloads sit behind a Cloudflare challenge |
| RobStride `EduLite 05` (`ANS-0218`) | **PDF price verified** | `ANS-0222` (`2026-12-02`) nulled unbacked `$49.99`; tonight extracted official `rs_el.pdf` list **`CNY 299`** (`19 W`, `242 g`, `1.8/6 Nm`, `430 rpm`, `2.72 &Omega;`, `0.94 Nm/Arms`; vs `$80` AIFitLab / `$97` rcdrone) |

## Open-Source Robot BOMs Saturated (`12` Projects)

- **Humanoid / Biped BOMs:** `kscalelabs/kbot` (`20 DOFs`: `4x RS04 + 8x RS03 + 6x RS02 + 2x RS00`; `docs.kscale.dev` DNS unreachable, read via GitHub `metadata.json`), `toddlerbot` (`2XC430-W250-T $298.89`, `2XL430-W250-T $149.39/$129.90`, `XC330-T288-T $103.39`, `XC430-T240BB-T $119.99/$137.89`, `XM430-W210/W350-T $310.39`), `HOPEJr` (`16x SCS0009 + 2x STS3250 + 4x STS3215 12V + SM8512BL + RS02` upgrade), `Berkeley Humanoid Lite` (`M6C12`), `Open_Duck_Mini`, `Solo-12`.
- **Manipulator / Mobile BOMs:** `marvin-bot` (`marvin_bom.xlsx`: `RS00 $125/$138.99 Seeed`, `RS03 $225`, `RS04 $255`, `RS10P $233.99`, `STS3250 $97`, `DirectDrive DL6 $161`, `16x SCS0009`), `YAM / BIG YAM / YAM 7` (`DM4310/4340/6248`, `GF43X10-10/X40-10/X40-16/GF62X48-10 $229&ndash;$529`), `LeKiwi` (`ST3215 12V $13.89 / CNY 110`, `STS3215 5V $15 / CNY 99`), `OpenArm` (`$4,699&ndash;$9,000` OEM / `WowRobo $6,500 V2`, `SteadyWin TT4510-10 $104.50&ndash;$148.70`), `reBot B601`, `SO-101`.

## Saturation Status, Blocks &amp; Intentional Exclusions

- **Space Coverage (`3` blocks `saturated: true`, `2` `saturated: false` after `ANS-0248` audit):**
  - `aliexpress` (`29` pages across SteadyWin, MyActuator, RobStride, CubeMars, HighTorque, Unitree): `saturated: false` (covers 6 brand-store searches only; generic 12-02 queries scheduled for `2026-12-04`).
  - `distributors` (`48` pages): `aifitlab.com` `2,448`-product JSON catalog `100%` exhausted (`pages 1&ndash;10`, `page 10 = 198 < 250`) + full untruncated `body_html` table scrapes (`462` target pages); `robotshop.com` &amp; `seeedstudio.com` blocked by Cloudflare Managed Challenge.
  - `cn-makers` (`34` pages/feeds): `steadywin-motor.com` (`119`), `store.cubemars.com` (`72`), `store.leadshine.com` (`46`), `i2rt.com`/`rovomotor.com` (`36`/`14`), `shop.unitree.com` (`34`), `store.hightorque.cn` (`14`), `shop.directdrive.com` (`8`), `shop.makiina.com` (`3`), `RobStride` PDFs, `MyActuator` CEM/HM ZIPs; `store.myactuator.com` &amp; `shop.robstride.com` DNS fail to resolve.
  - `open-boms` (`16` pages across `12` BOMs, `saturated: true`) and `completeness` (`10` sweep passes yielding `182` net-new / `4,821` fields, `saturated: false` per `COVERAGE.md`).
- **Exclusions preserved in `leads[]` (never forced into rotary records or shipping-weight mass):**
  - **Linear / ball-screw:** `NOUS` (`OPI50IF/52IF`, `DH*/DS*`, `$720&ndash;$5,400`), `MagicLab T28` (`$1,130`, `40 mm` stroke).
  - **AGV drive wheels:** `TTBOT LP6/LP8/WP6/WP7/WP8B/HP8B` (`$875&ndash;$1,160`, `8.3&ndash;16.3 kg`).
  - **Sub-16mm bare micro motors:** `Motor Dr MDD014005R/014020R/016008R` (`14&ndash;16 mm`, `4&ndash;15 mNm`) and `Yue Quan YQ-*` (`4&ndash;22 mm`, `0.17&ndash;20 mNm`).
  - **Non-actuator / RFQ:** `Unitree SV1-25` camera; RFQ-only `VEICHI RB200`, `Atarrobot`, `SEmotor`, `Direct Drive HMD*`, `Leadshine HJ2T/HRV2`, `MOFLON`, `Metonec/SALMA/Techsoft/Joy-Motion/MOSRAC`.
