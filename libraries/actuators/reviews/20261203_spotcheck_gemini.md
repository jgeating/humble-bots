# Spot-check: Gemini drops 2026-12-02/03 (Claude, 2026-12-03)

Sample: `random.seed(20261203); random.sample(range(len(records)), 5)` per records drop; `random.sample(range(7), 3)` for lineage links.
Blocked from this cloud (ENOTFOUND, not retried): aifitlab.com, rovomotor.com. Used WebSearch snippets instead.

## 20261203_gemini_browser_saturation.json (idx 128, 45, 179, 317, 277)

| Record | Result |
|---|---|
| TC Drive TCHL-32-121-FL-DC48-X05-HISE-TH2 $1,550 | Not verifiable: snippet of [aifitlab tchl-32](https://aifitlab.com/products/tc-drive-tchl-32-motor) shows regular price $1,550, but cannot tie it to the 121:1 variant (page blocked) |
| ENCOS EC-A5020-P2-17H-B | Verified via snippet of [aifitlab](https://aifitlab.com/products/encos-ec-a5020-p2-17h-motor): 17:1, 72 V, 501 g (Model B), 42 Nm peak, $905. Flag `summary_hollow`: .md row says ENCOS adds are "non-hollow SKUs"; this record is `hollow: true` with `bore_mm: 4` (a 4 mm bore is not usable as a hollow shaft) |
| Leaderdrive KMF-060AL $180, OD 60 | Flag `inferred_OD`: OD 60 mm is inferred from the "060" size prefix (notes say so), yet it is stored as a measured `OD_mm` with no flag. $180 and 48 VDC match a reseller copy ([roboticscenter](https://www.roboticscenter.ai/store/product/leaderdrive-kmf-motor/)) |
| HighTorque HTDW-7256-35-NE OD 75 | Flag `square_as_OD`: the sources list a 75 x 75 mm square, 56 mm tall, 850 g ([rcdrone](https://rcdrone.top/products/high-torque-htdw-7256-35-ne-motor)). Storing 75 as `OD_mm` treats a square housing as round. The .md claims "HTDW mass/OD fixes", but the record has no mass, ratio or price |
| Honpine HPJM-RE80-97-PRO-161 $2,345 | Not verifiable: page blocked; snippets show only the 51:1+brake variant at $2,455 (aifitlab) and 101:1 at $1,790 (ozrobotics); no 161:1 price found |

Internal: units and currencies OK (all USD; the 3 price-only records carry no specs). The values match the .md vendor ranges.

## 20261202_gemini_marketplaces_boms_completeness.json (idx 32, 11, 44, 79, 69)

| Record | Result |
|---|---|
| MOFLON KCEFM-70 50:1 (68x49 mm, 340 g, 3.8/25 Nm) | Partly verified: an extract of a [MOFLON PDF](https://www.moflon.com/harmonic-gearbox/pdf/kcefm_r50_50_c.pdf) has a row "φ68x49 0.34", which matches OD, length and mass. Torque not verifiable. Flag `peak_rated_6.6x`: 25/3.8 = 6.6x is high for a strain-wave drive (usually about 2-4x). Together with Gemini's own `label_shifted` flag, the torque pair is suspect |
| DMK Motor DMK-P-80D (80 mm, 791 g, 16/50 Nm) | Not verifiable: dmkmotor.com has no indexed page for it; search returns only LinkDynamics P80 (810 g, 20/80 Nm), a different product. Internal checks OK (3.1x, plausible mass for 80 mm OD); ratio missing |
| MOFLON KCEHM-R83 51:1 | Partly verified: 48 V, 250 W, 19-bit dual encoder and EtherCAT/CAN at 50 kHz match the JUXIE CE-HM-R83 listing ([rcdrone](https://rcdrone.top/products/juxie-intelligent-ce-hm-r83-series-motor)). Flag `fields_in_name_only`: the ratio (51) and 48 V appear only in the name and notes, not in `ratio`/`voltage_V`. No mass or torque, though the twin lists 1.1 kg |
| MOFLON KCERM-R90 160:1 brake (1,650 g, 52/191 Nm) | Not verifiable: the [kcerm_r90.pdf](https://www.moflon.com/harmonic-gearbox/pdf/kcerm_r90.pdf) extract contains "160" and "191", but it is garbled and 191 could not be confirmed as torque. Internal checks OK (3.7x; 21 rpm x 160 = 3,360 rpm input) |
| MOFLON KCERM-R90 50:1 (1,550 g, 33/127 Nm) | Not verifiable (same garbled PDF). Internal checks OK (3.8x; 70 rpm x 50 = 3,500 rpm input; brake adds 100 g, consistent) |

## 20261203_gemini_lineage_browser.json (links 1, 0, 6)

| Link | Result |
|---|---|
| TTBOT <-> Tiantai | Verified against the registry: Tiantai HJ17/20/25/32 OD x L, masses and torques in `data/actuators.json` match the evidence digit for digit. Flag `relation_mismatch`: the JSON says `oem_rebadge`; the .md and ANS-0236 say `brand_alias` |
| CmdRob <-> Laifual | Flag `peak_conflict`: called "digit-for-digit" identical, yet the registry has CmdRob L70I-51 at 9/**23** Nm vs Laifual L70I-51 at 9/**46** Nm, and L170I-101 at 738 vs 1,400 Nm. "Peak" vs "stall" are mapped differently, and the build reported 0 conflict flags. Flag `vendor_split`: the link names `vendor:Laifual`, but this drop's 23 records use `Laifual Drive`; both names exist in the registry |
| I2RT <-> Rovomotor | Not verifiable: rovomotor.com is blocked and no search result mentions Rovomotor. I2RT prices match the .md ($229-$529) |

## AliExpress "0/0 saturation"

Backed by a coverage entry: `aliexpress`, 6 queries, `pages_read: 29` (5+4+7+6+4+3, which adds up), `new_records: 0`, `new_fields: 0`, `saturated: true`, and no record cites an aliexpress URL.
Flag `aliexpress_scope`: the queries are 6 brand-store searches only. The generic queries from 12-02 ("robot joint actuator harmonic", "cycloid joint motor robot", "exoskeleton joint motor 48V", NCZOBOE, LKMTECH, EYOU, ZeroErr) were not repeated, and that night reported `saturated: false` with 4 new records. Each query says "pages 1-N saturated" but does not say which page held the last find. Count this as saturation for those 6 brands, not for the whole `aliexpress` space, and so not as the first of the two nights the stop rule needs.
