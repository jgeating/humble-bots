# Night 2026-12-02 Actuator Search & Lineage Drop

| Space | Pages | New SKUs | New Fields | Status | Highlights |
| --- | ---: | ---: | ---: | --- | --- |
| `aliexpress` | 15 | 4 | 40 | Done | Search result cards load cleanly in Chrome; direct /item/ shells blocked without session. Page 4 harmonic + EYOU yielded zero relevant robot joint hits. Captured RMD-X8-120 EtherCAT $1000.39, ZeroErr 70T-170I, CubeMars AKE/AKH, SteadyWin GIM10015-9 $463.29, and NCZOBOE reseller SKUs (EduLite 05 $49.99 nulled per ANS-0218). |
| `cn-b2b-portals` | 16 | 7 | 31 | Done | Extracted Gearsway BK12L-BK25L cycloids (CNY 7k-10k), MyActuator RMD-X4/X6/X8/X12/X15 CNY quotes (2-3x lower than USD), Motorevo PA*, ENCOS EC-A8116/10020, and JUXIE CE-RB reselling. Verified Jingzida m.gys.cn URLs directly. |
| `cn-taobao` | 1 | 0 | 0 | Blocked | Blocked at login wall (亲，请登录); stopped per anti-bot rule. |
| `cn-1688` | 1 | 0 | 0 | Blocked | Redirected to login.taobao.com wall; stopped per anti-bot rule. |
| `cn-jd-xianyu` | 2 | 0 | 0 | Blocked | JD redirected to passport.jd.com login; Goofish returned 非法访问 anti-bot block. |
| `open-boms` | 14 | 0 | 16 | Done | Verified Duke V2 RS00/02/03/04/05/06 pricing, EduLite A3 EL05==EduLite05 alias, Berkeley Humanoid Lite 12/20 Nm 90% eff, Panthera-HT HT-6056-36/4438 BOM, and Unitree SDK framing. |
| `region-eu-us-other` | 11 | 14 | 170 | Done | Added MAKIINA Medium ($90, 240g, 22 Nm, Made in Finland) & Small, AeonDrive ADx50..ADx1500 (Germany), and Delta Line / Fulling DJB 046..120 (Switzerland/EU channel matching RobStride 1:1). |
| `cn-makers` | 22 | 12 | 80 | Done | Added DMK Motor (8 models -> 1:1 SigGear match), SigGear CPM-100-25D & CPB-072H + full GitHub specs, NiMotion NEAM7625 & PSMH6040B. Confirmed Readee reachgroup.cn catalog covers bare harmonic gearboxes (05/08/11) and braked harmonics rather than full motors. |
| `completeness` | 28 | 38 | 245 | Done | Extracted all 18 MOFLON PDFs (KCEFM new, KCEHM R48/R68/R120 + OD/W/I/encoder, KCERM OD/bore/W + R90/R142/R170 ratios + R110 587Nm typo flag). Resolved Yuejia WRC A213 lead (WRC A213 is Corenetic AI, not Yuejia) and LinkDynamics/ChangingTek rotary vs linear classifications. |
| `servo-class` | 8 | 6 | 62 | Done | Resolved HerkuleX DRS-0601 weight conflict from official Dongbu manual p.8 (145g, 202:1, Faulhaber motor, 7.6 Nm @ 14.8V). Added DSPower DS-R026/R026G/R006/R009D/R009F. Confirmed DYNAMIXEL-Q preview status (no public price). |
| `registries` | 10 | 0 | 0 | Done | Legal entities & manufacturing locations logged in 20261202_gemini_lineage_registries_browser.json. |
| `distributors` | 5 | 7 | 16 | Done | Classified TorqueMicro ChangingTek CTMS-* and LinkDynamics L10/L16 (linear) vs ZG11/ZG12 (micro rotary). |

## Key Hardware & Pricing Highlights

| SKU | Vendor | Gear / Ratio | Dims (mm) | Mass | Rated / Peak | Price / Route | Source |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Medium Actuator | MAKIINA (FI) | Cycloid 38:1 | 50.1x50.1x47 | 240 g | 10 / 22 Nm | $90 (maker direct) | makiina.com |
| ADx50..ADx1500 | Aeon Robotics (DE) | Cycloid | 40x40x41..113x113x66 | 110..1520 g | 2.5/3.5..55/95 Nm (stall 5..150) | RFQ | aeonrobotics.com |
| DMK-P/C (8x) | DMK Motor | Plan. / Cycloid | 67x25.6..100x42.6 | 298.5..791 g | 6/18..25/75 Nm | RFQ (1:1 SigGear) | dmkmotor.com |
| DJB 046..120 | Delta Line / Fulling | Plan. 7.75-10:1 | Ø46x45..Ø120x52 | 191..1420 g | 1.6/5.5..40/120 Nm | RFQ (1:1 RobStride) | fullingmotor.eu |
| NEAM7625 | NiMotion | Plan. 6:1 | 76x76x60 | 485 g | 3.4 Nm rated | RFQ (EtherCAT) | nimotion.cn |
| HerkuleX DRS-0601 | Dongbu Robot (KR) | Spur 202:1 | 56x35x46 | 145 g | 7.6 Nm stall @ 14.8V | Distributor | Manual p.8 |
| BK12L..BK25L | Suzhou Gearsway | Cycloid | Ø94x69..Ø157x99 | — | 25.8..115 Nm rated | CNY 7k-10k | gkzhan.com |
| KCEFM/KCEHM/KCERM | MOFLON | Strain-wave | Ø48..Ø170 | 280..11600 g | 3.1..382 Nm rated | RFQ (1:1 JUXIE) | 18x moflon.com PDFs |
| RS00..06 / 10P | RobStride | Plan. 7.75-25:1 | Ø46..Ø120 | 191..1420 g | 1.6/5.5..40/120 Nm | $108.39..$258.19 (EduLite 05 price nulled) | AliExpress / Duke BOM |
