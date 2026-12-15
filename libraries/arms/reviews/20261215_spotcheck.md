# Arms spot check 2026-12-15

Checker: a separate Claude context (claude-opus-5-5) that did not collect the data. Seed **20261215**
(`random.Random(f"20261215:{vendor}")` per maker, `"20261215:flagged"` for the flag pool). Findings ride on the
records through `20261215_spotcheck_flags.json`; no drop or value was edited.

## Sample and method

- **Sample: 262 records.** 6 per maker for the 15 largest makers among today's 1,550 new records (ABB, FANUC, Efort,
  KUKA, Yaskawa, Epson, Estun, Kawasaki, Hyundai, Nachi, Chaifu, Comau, Yamaha, Peitian, Rokae): 90. Then 3 per maker
  for the other 53 new makers: 132. Then 40 of the 110 records touched today that carry an `implausible:` or
  `conflict:` flag: 40, 3 of them already drawn.
- **Fetch.** The cited `field_src` URL of each compared field, plus a second cited source when the first was
  unreadable: about 260 pages. One curl stream per host, 1.1 s apart, a host stopped at its first 403/429/503. Stopped
  hosts: kawasakirobotics.com, efort.com.cn, pdf.directindustry.com, directindustry.com, robotshop, knoxlabs,
  stemfinity, openelab, wlkata.com, yahboom.store. efort-overseas.com did not answer. Nothing was retried.
- **Compare.** I wrote my own text extraction (HTML parser and pdfplumber), not the collectors' tools. Pass 1 is a
  script: is the value on the page, and is the right label near it? Pass 2 is by hand for every record. Where a
  page lists several models, I read the column header and the row (Dobot, Delta, Doosan, Hiwin, Neura, Agile,
  Han's, Shibaura, Inovance, Chaifu, Estun, QJAR, Epson LS-B manual appendix). Compared fields: reach_mm,
  payload_kg, payload_max_kg, repeatability_mm, mass_kg, dof.
- **Pictures.** Each sampled record's explorer thumbnail was put on contact sheets (220 pictures, 30 per sheet) and
  checked by eye. A perceptual hash over all 1,533 thumbnails then found the same picture used under other ids.

## Result

| | records | fields read | value errors | records with a value error | wrong picture | family picture, no flag |
|---|---|---|---|---|---|---|
| maker sample (random) | 222 | 1000 | 2 fields | 2 of 201 read (1 %) | 12 | 24 |
| flag sample | 40 | 191 | 16 fields | 11 of 33 read (33 %) | 0 | 4 |
| **all** | **262** | **1,053 matched, 18 differ, 3 unsupported, 117 unreadable** | | **13** | **12** | **28** |

- **178 records checked.** Every compared field and the picture matched. They are listed in `checked`, and 10
  `implausible:` flags now clear: Chaifu 2-6 t payloads, Hitbot ±1080° R axis, Waveshare ±4-5 mm, Trossen 5 mm,
  Fashion Star 5-8 mm, FANUC delta J4 3500-4000°/s. `conflict:` flags stay open by rule. 13 checked records still
  carry one, though the value matched the cited source: Doosan A0509/H2017/M1013, FAIRINO FR3, Elite EC63, Epson
  LS3-B401S and LS20-B804S, Kassow KR1410, Kinova Link 6, ABB IRB 1100, FANUC M-20iD/25, Trossen ViperX 300, Seeed
  SO-ARM101. A reviewer has no way to settle a conflict as "cited source is right" (proposal 3).
- **28 unreadable.** Efort ×7 and Kawasaki ×7 (hosts refused). AUBO E3/iS7/iS10: the specs load by script from an
  endpoint the drop did not cite. Techman ×3: the cited catalogue is an image-only PDF. RobotAnno EA612: values
  read off a spec image the host refused. Also Yahboom DOFBOT Ultra, SO-ARM100 Pro, WLKATA MT4, and UFactory Lite 6,
  Unitree Z1 Pro and Denso HSR055A1 in part (one cited source refused, or a merged table cell). Meca500 R3: fields match, but the implausible
  J6 range (72,000°) is not on the cited brochure. 3 hobby records (ArmPi mini, miniArm, DOFBOT Pro) have no
  numbers filed at all, only a picture.

### Error rate by field (readable fields)

| field | matched | differs | rate | all errors from |
|---|---|---|---|---|
| reach_mm | 221 | 7 | 3.1 % | wrong variant (FANUC 200iD/7L), diameter as reach (Yaskawa MPP3H), aggregator (Borunte ×2), wrong half-diameter (Waveshare AI kits ×2), docs vs product page (Niryo Ned2) |
| payload_kg | 230 | 0 | 0 % | |
| payload_max_kg | 28 | 0 | 0 % | |
| repeatability_mm | 187 | 3 | 1.6 % | reseller (AUBO i5/i16 via Knox Labs), FANUC CRX-10iA 0.04 vs page 0.05 |
| mass_kg | 184 | 4 | 2.1 % | wrong variant (FANUC), reseller (AUBO ×2), third party (RealMan RM75-B) |
| dof | 203 | 4 (+3 unsupported) | 1.9 % | gripper counted as an axis (Waveshare ×3, SO-ARM101 BOM from servo count); STEP dof taken from the series name |

### Per maker

| maker | sampled (flag-picked) | unreadable | checked | fields read | value errors | which | wrong picture | family photo unflagged |
|---|---|---|---|---|---|---|---|---|
| FANUC | 11 (5) | 0 | 8 | 55 | 3 | reach_mm 1, mass_kg 1, repeatability_mm 1 | 0 | 1 |
| Epson | 8 (2) | 0 | 5 | 47 | 0 | - | 0 | 3 |
| ABB | 7 (1) | 0 | 7 | 35 | 0 | - | 0 | 0 |
| Chaifu | 7 (1) | 0 | 7 | 25 | 0 | - | 0 | 0 |
| Efort | 7 (1) | 7 | 0 | 0 | 0 | - | 0 | 0 |
| Kawasaki | 7 (1) | 7 | 0 | 0 | 0 | - | 0 | 0 |
| Waveshare | 7 (4) | 0 | 3 | 31 | 5 | dof 3, reach_mm 2 | 0 | 2 |
| Comau | 6 (0) | 0 | 5 | 30 | 0 | - | 0 | 1 |
| Estun | 6 (0) | 0 | 6 | 18 | 0 | - | 0 | 0 |
| Hyundai Robotics | 6 (0) | 0 | 3 | 30 | 0 | - | 0 | 3 |
| KUKA | 6 (0) | 0 | 0 | 12 | 0 | - | 6 | 0 |
| Nachi | 6 (0) | 0 | 6 | 18 | 0 | - | 0 | 0 |
| Peitian | 6 (0) | 0 | 6 | 30 | 0 | - | 0 | 0 |
| Rokae | 6 (0) | 0 | 5 | 30 | 0 | - | 0 | 1 |
| Yamaha Motor | 6 (0) | 0 | 6 | 30 | 0 | - | 0 | 0 |
| Yaskawa | 6 (0) | 0 | 4 | 30 | 1 | reach_mm 1 | 0 | 1 |
| AUBO | 5 (2) | 3 | 0 | 10 | 4 | repeatability_mm 2, mass_kg 2 | 0 | 0 |
| Borunte | 5 (2) | 0 | 1 | 25 | 2 | reach_mm 2 | 0 | 2 |
| Doosan Robotics | 5 (3) | 0 | 5 | 25 | 0 | - | 0 | 0 |
| Trossen Robotics | 5 (2) | 0 | 5 | 20 | 0 | - | 0 | 0 |
| Elite Robots | 4 (1) | 0 | 4 | 20 | 0 | - | 0 | 0 |
| Hitbot | 4 (2) | 0 | 4 | 22 | 0 | - | 0 | 0 |
| Kassow Robots | 4 (1) | 0 | 4 | 17 | 0 | - | 0 | 0 |
| Niryo | 4 (1) | 0 | 1 | 19 | 1 | reach_mm 1 | 2 | 0 |
| Realman | 4 (1) | 0 | 2 | 20 | 1 | mass_kg 1 | 0 | 1 |
| Seeed Studio | 4 (2) | 1 | 3 | 13 | 0 | - | 0 | 0 |
| Agile Robots | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Brooks Automation | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| DUCO | 3 (0) | 0 | 1 | 16 | 0 | - | 1 | 1 |
| Delta Electronics | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Denso | 3 (0) | 1 | 2 | 9 | 0 | - | 0 | 0 |
| Dobot | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Elephant Robotics | 3 (0) | 0 | 0 | 15 | 0 | - | 3 | 0 |
| FAIRINO | 3 (1) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| HSR (Huashu) | 3 (0) | 0 | 2 | 15 | 0 | - | 0 | 1 |
| Han's Robot | 3 (0) | 0 | 3 | 16 | 0 | - | 0 | 0 |
| Hanwha Robotics | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Hiwin | 3 (0) | 0 | 1 | 16 | 0 | - | 0 | 2 |
| Hiwonder | 3 (0) | 2 | 1 | 1 | 0 | - | 0 | 0 |
| Inovance | 3 (0) | 0 | 3 | 18 | 0 | - | 0 | 0 |
| JAKA | 3 (0) | 0 | 2 | 15 | 0 | - | 0 | 1 |
| Mitsubishi Electric | 3 (0) | 0 | 1 | 12 | 0 | - | 0 | 2 |
| Neura Robotics | 3 (0) | 0 | 3 | 9 | 0 | - | 0 | 0 |
| Neuromeka | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Productive Robotics | 3 (0) | 0 | 3 | 9 | 0 | - | 0 | 0 |
| QJAR | 3 (0) | 0 | 2 | 15 | 0 | - | 0 | 1 |
| Rainbow Robotics | 3 (0) | 0 | 2 | 15 | 0 | - | 0 | 1 |
| RobotAnno | 3 (0) | 1 | 2 | 6 | 0 | - | 0 | 0 |
| STEP Electric | 3 (0) | 0 | 0 | 12 | 0 | dof unsupported 3 | 0 | 0 |
| Shibaura Machine | 3 (0) | 0 | 3 | 18 | 0 | - | 0 | 0 |
| Siasun | 3 (0) | 0 | 2 | 12 | 0 | - | 0 | 1 |
| Standard Bots | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Techman Robot | 3 (0) | 3 | 0 | 0 | 0 | - | 0 | 0 |
| Unitree | 3 (1) | 1 | 2 | 10 | 0 | - | 0 | 1 |
| Universal Robots | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| YardStick Robotics | 3 (0) | 0 | 3 | 15 | 0 | - | 0 | 0 |
| Flexiv | 2 (0) | 0 | 1 | 10 | 0 | - | 0 | 1 |
| Mecademic | 2 (1) | 1 | 1 | 4 | 0 | - | 0 | 0 |
| Staubli | 2 (0) | 0 | 2 | 10 | 0 | - | 0 | 0 |
| WLKATA | 2 (1) | 1 | 1 | 5 | 0 | - | 0 | 0 |
| Yahboom | 2 (0) | 2 | 0 | 0 | 0 | - | 0 | 0 |
| Adeept | 1 (0) | 0 | 1 | 1 | 0 | - | 0 | 0 |
| AgileX Robotics | 1 (0) | 0 | 1 | 5 | 0 | - | 0 | 0 |
| Arctos Robotics | 1 (0) | 0 | 1 | 4 | 0 | - | 0 | 0 |
| Fashion Star | 1 (1) | 0 | 1 | 4 | 0 | - | 0 | 0 |
| Hello Robot | 1 (0) | 0 | 1 | 3 | 0 | - | 0 | 0 |
| Kinova | 1 (1) | 0 | 1 | 4 | 0 | - | 0 | 0 |
| ROBOTIS | 1 (0) | 0 | 1 | 5 | 0 | - | 0 | 0 |
| TheRobotStudio / Hugging Face LeRobot | 1 (1) | 0 | 0 | 1 | 1 | dof 1 | 0 | 1 |
| UFactory | 1 (1) | 1 | 0 | 0 | 0 | - | 0 | 0 |
| fruitcore robotics | 1 (0) | 0 | 1 | 5 | 0 | - | 0 | 0 |

### Value errors (all flagged as `spotcheck:differs:<field>:<filed> vs <source>`)

1. `fanuc_lr_mate_200id_7l`: reach 717 vs 911 and mass 25 vs 27. The cited MDS-03813 sheet is the base LR Mate 200iD;
   the note says "that is the 200iD/7L variant", which is wrong. fanucamerica.com's /7L page gives 911 mm and 27 kg.
2. `yaskawa_mpp3h`: reach 1300 vs φ1300. Yaskawa prints a workspace **diameter** for its delta. Out of scope anyway.
3. `borunte_brtirus0707a` 700 vs 883 and `borunte_brtirus0805a` 940 vs 990: both from aggregators (ENCY,
   DirectIndustry), while the maker page, also cited, says 883 and 990.
4. `waveshare_roarm_m3_s_ai_kit` and `_pro_ai_kit`: reach 316.15 vs 560 (half of 1120). The sister record
   `roarm_m3_pro` was halved correctly. dof 6 vs "5 + 1".
5. `waveshare_roarm_m2_ga`: dof 4 vs "3 + 1". The library counts arm joints (Seeed "6+1" is 6).
6. `niryo_ned2`: reach 440 vs 490 on the cited niryo.com page. The docs page (field_src) renders by script.
7. `aubo_aubo_i5`, `aubo_aubo_i16`: repeatability 0.02/0.03 vs 0.05/0.1 and mass 23.3/38.9 vs 24/38 on the cited
   aubo.co.th page. field_src points at a Knox Labs reseller page (refused).
8. `realman_rm75_b`: mass 7.2 (robotomated) vs 7.8 on the maker page.
9. `fanuc_crx_10ia`: repeatability 0.04 vs ±0.05 on the cited fanucamerica.com page. FANUC Japan may print 0.04; the
   record cites the US page.
10. `therobotstudio_..._so_arm101_follower_bom`: dof 6 inferred from six servos, one of which drives the gripper
    (convention: 5).
11. `step_electric_*` ×3: dof 6 from the series name, page silent (`spotcheck:unsupported:dof`).

### Pictures

- **All 12 wrong pictures are old thumbnails.** They are records with no drop `images` entry, whose explorer
  thumbnail came from the source page's og:image by the earlier route. 12 of the 21 sampled old-thumbnail records
  are wrong: KUKA family and group banners (6 of 6), the Elephant Baidu group shot (C3/P5/E5), DUCO BR-R76S
  (two-arm picture, while the record says `no_image`), and Niryo NR2 M/L (both arms in one picture). Of the 205
  sampled drop `images`, **none** is wrong.
- **Pattern flags.** 30 more records use the very same thumbnail file as a sampled wrong picture: 23 KUKA, 4
  Elephant, 3 DUCO. They are flagged through `patterns` (exact id lists, not a broad regex).
- **28 family pictures have no flag.** The same picture serves other variants, but the record has no
  `image_shared_with_variants` (e.g. R-2000iD/165FH shows the 210FH; HIWIN RA610-1869 shows the 1151 file). These
  get the informational `spotcheck:image_family_unflagged` and stay off `checked`. The collectors flagged sharing
  only when they reused a URL on purpose; the same render under two URLs went unnoticed.
- **Leads, unverified.** The hash also pairs `epson_c8_a1401s` with `epson_s5`, and `qjar_qjr15_1500` with STEP
  SR20-1700/SR25-1720 (same orange render).

## Systematic errors

1. **Old thumbnails were never re-checked.** The 2026-12-15 picture pass sampled only drop `images`. Every wrong
   picture in this sample sits outside that pass.
2. **field_src points at the wrong source.** It defaults to index 0 while the note names another document:
   `fanuc_m_20id_25` (the values are in source 3, the series page has none), `trossen_pincherx_100`, `aubo_i5/i16`,
   `niryo_ned2`. The values are often right, but the citation does not prove them.
3. **Aggregator and reseller values were chosen over the cited maker page** (Borunte, AUBO, RealMan). Both sources
   sit in `sources`, and the aggregator won.
4. **Half-diameters and gripper axes are applied record by record**, not by rule: Waveshare M3 kits against
   M3-Pro, M2-GA against M2-S.
5. **Variant mix-ups on shared datasheets** (FANUC LR Mate). These are the derived/drawn risk the AGENT.md §4b rule
   targets, and the builder's `conflict:` flag already pointed at it.
6. **Joint ranges are filed as ±half by one drop and as the full span by another** (Doosan: 360 vs 720 on every
   joint). This is not a compared field here, but it makes 6 conflict flags per Doosan record.

## Payload: what makers print, and a rule

| maker prints | makers (sampled) | library today |
|---|---|---|
| rated **and** max | Epson (Rated/Max), Shibaura ("10 kg (rated 2 kg)"), Inovance, HIWIN, DUCO, Han's Elfin, Delta SCARA, Hitbot (标准/最大负载), Seeed reBot, Mecademic, ABB PoWa ("up to 17 kg*" wrist-down), Unitree ("3~5 kg"), ROBOTIS (full/normal reach), Hello Robot (extended/retracted) | rated → payload_kg, max → payload_max_kg: right in all 28 cases |
| one number labelled max | FANUC "Max Payload", Yamaha "Maximum payload", Comau "Maximum wrist payload", Dobot, Denso, Mitsubishi "max. load", Borunte/STEP 最大负载 | filed as payload_kg; Yamaha flagged `payload_is_maximum`, the others not |
| one number, plain or rated | KUKA "Total load", Yaskawa 可搬質量, Nachi, Hyundai, Rokae, Peitian, HSR "Rated Load", UR, Doosan "Payload within work radius", JAKA, Elite, Chaifu, Siasun, QJAR | payload_kg |

For a 6-axis industrial arm, the single "max payload" is the rated wrist load at full reach and speed: FANUC's
35 kg arm is a 35 kg arm. For SCARAs and desktop arms, "max" runs 2-5× the rated value at reduced speed or inertia
(Epson GX4 2 vs 4, Shibaura 2 vs 10, Inovance 3 vs 7). So a bare "max" from a SCARA maker plots too high next to
Epson's rated number.

**Proposed rule.** payload_kg is the maker's rated (nominal, full-speed) payload when printed, and
payload_max_kg holds any higher number. When only one number is printed, file it in payload_kg and add
`payload_label: "<maker's words>"` (e.g. "Maximum payload"). Flag `payload_is_maximum` only for SCARA, 4R, delta
and hobby arms, where max ≠ rated is the norm. Plots of SCARA/desktop arms then mark those points. Never put a
"max" into payload_kg when the page also prints a rated value.

## Proposals for checking

1. **Check pictures by route, not by sample.** Put every record whose thumbnail did not come from a drop `images`
   entry on a contact sheet, all 300-odd of them. In this sample that route was wrong 57 % of the time and the drop
   route 0 %. Builder rule: an old og:image thumbnail on a record with `no_image:*` is a contradiction to flag.
2. **Let the builder find shared pictures.** Hash every thumbnail (a 16×16 average hash found 40+ pairs) and add
   `image_shared_with_variants` automatically. Flag a picture shared across makers (QJAR/STEP) or families
   (Epson C8/S5) for a look.
3. **Keep checking flagged records first.** 33 % of flagged records had a value error, against 1 % of random ones.
   The AGENT.md §4b rule earns its place. Raise the flag pool cap, or check all `conflict:` records whose two
   values come from different hosts. Also allow a reviewer to settle a conflict ("cited maker source confirmed")
   with `spotcheck:resolved:<field>:<value>`; today a checked record keeps its conflict forever.
4. **Make field_src honest.** Build-time check: the value's digits must appear in the cached text of the cited
   source, if it is cached. A cheap cache (store page text per URL at collect time, under `drops/cache/`) lets a
   checker re-read without refetching and makes refused hosts (Kawasaki, Efort, 14 of 28 unreadable here)
   checkable later.
5. **Rank sources in the merge:** maker page > maker PDF > distributor > aggregator > search snippet. A value from a
   lower rank that disagrees with a higher-rank cited source becomes a conflict, not the filed value (Borunte,
   AUBO, RealMan).
6. **Derived values carry their formula in a flag the checker can test.** `reach_from_workspace_diameter:1120/2`,
   `from_arm_lengths:325+275`, `dof_excludes_gripper:5+1`. The checker re-computes; the builder can verify the
   arithmetic too. This would have caught the Waveshare AI kit and M2-GA records.
7. **Sample by page layout, not only by maker.** 9 of the 13 records with a value error took it from a multi-model
   page (shared datasheet, kit page for two models) or a third-party page. One-model-per-page maker sites (Yaskawa,
   Hyundai, Nachi, Peitian, Rokae, Comau: 36 records, 0 errors) can be sampled thinly; multi-model sheets and
   third-party sources deserve the larger share.
8. **Record the real source of script-loaded specs** (AUBO's JSON endpoint, Niryo docs). Without it a checker
   cannot reproduce the value.
9. **Rule for unreadable hosts.** Kawasaki refused the first request, so 7 of 7 sampled records went unchecked.
   Either a workstation browser pass for refused hosts, or a rule that a record whose only source refuses
   automated reads cannot be marked checked, and the dashboard says so.

Checking tools (scratch, not committed): `spotarms/` in the session scratchpad (sample.py, match.py, auto.py,
ctx.py, show.py, sheets.py, verdict.py).
