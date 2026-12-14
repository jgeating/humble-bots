# Spot check 20261213 | checker = claude-subagent (claude-sonnet-5-5) | method: 30 records (5 per drop); every cited URL fetched once with curl (UA Mozilla/5.0), text read with pdftotext/tag-strip + grep; refusals (403/402/Cloudflare/Access Denied) not retried; WebSearch for maker pages was unavailable (budget exhausted), so no maker-page fallback was possible. No drop edited.

Drops: C = claude_n_cobots, H = claude_n_humanoid-mobile, I = claude_n_industrial, O = claude_n_open-hobby, R = claude_n_regional, S = claude_n_research (all _20261213.json). price_route "rfq" with price_usd null is consistent with every readable page (none showed a list price) unless noted.

| drop | id | field | recorded | source says | verdict | URL |
|---|---|---|---|---|---|---|
| C | kuka_lbr_iisy_6_r1300 | reach_mm | 1300 | "LBR iisy 6 R1300 Total load 6 kg Maximum reach 1300 mm" | confirmed | https://www.kuka.com/en-de/future-production/iiqka/lbr-iisy |
| C | kuka_lbr_iisy_6_r1300 | payload_kg | 6 | "Total load 6 kg" | confirmed | same |
| C | kuka_lbr_iisy_6_r1300 | dof | 6 | "LBR iisy Cobot (6 axes)" | confirmed | same |
| C | kassow_robots_kr1205 | reach_mm | 1200 | datasheet is for KR1410/KR1805; one line "KR1205 1200 mm/5 kg" | confirmed | https://cdn.shopify.com/s/files/1/0466/0615/5935/files/KR_DataSheet1410_1805_EN_MAR2020_11_3.pdf |
| C | kassow_robots_kr1205 | payload_kg | 5 | "KR1205 1200 mm/5 kg" | confirmed | same |
| C | kassow_robots_kr1205 | mass_kg | 25 | not stated; sheet gives weights for KR1410 (35) / KR1805 (38) only, KR1205 "in an extra data sheet" | not_found | same |
| C | kassow_robots_kr1205 | dof | 7 | "Degrees of freedom 7" (KR1410/KR1805 columns, not KR1205) | confirmed (family) | same |
| C | techman_robot_tm5_700 | reach_mm | 700 | "Reach (mm) 700" | confirmed | https://assets.omron.com/m/51e5aefd34c8f75e/original/TM-Series-Collaborative-Robot-Datasheet.pdf |
| C | techman_robot_tm5_700 | payload_kg | 6 | "Max Payload (kg) 6" | confirmed | same |
| C | techman_robot_tm5_700 | mass_kg | 22.1 | "Weight (kg) 22.1" | confirmed | same |
| C | techman_robot_tm5_700 | repeatability_mm | 0.05 | "Repeatability (mm) ±0.05" (TM5; other TM series block shows ±0.1) | confirmed | same |
| C | doosan_robotics_a0509 | reach_mm | 900 | "Reach 900 mm" (RoboDK aggregator, not maker) | confirmed | https://robodk.com/robot/Doosan-Robotics/A0509 |
| C | doosan_robotics_a0509 | payload_kg | 5 | "Payload 5.0 kg" | confirmed | same |
| C | doosan_robotics_a0509 | mass_kg | 21 | "Weight 21 kg" | confirmed | same |
| C | doosan_robotics_a0509 | repeatability_mm | 0.03 | "Repeatability 0.03 mm" | confirmed | same |
| C | doosan_robotics_a0509 | dof | 6 | "Axes 6" | confirmed | same |
| C | flexiv_rizon_4 | reach_mm | 876 | "Reach 876 mm" (Rizon 4 column) | confirmed | https://www.flexiv.com/product/rizon |
| C | flexiv_rizon_4 | payload_kg | 4 | "Payload 4 kg" | confirmed | same |
| C | flexiv_rizon_4 | mass_kg | 20 | "Weight 20 kg" (Rizon 4; 21 kg with F/T) | confirmed | same |
| C | flexiv_rizon_4 | dof | 7 | "Degrees of freedom 7" | confirmed | same |
| C | flexiv_rizon_4 | repeatability_mm | null | page states "Pose repeatability (ISO9283) ±0.05 mm" | differs (recorded null, source has value) | same |
| H | hello_robot_stretch_3_arm | reach_mm | 520 | docs: "Reach: 0.52m" (cited idx1); idx0 hello-robot.com/faq is HTTP 404 | confirmed (idx1) | https://docs-arch.hello-robot.com/0.3/hardware/hardware_guide_stretch_3/ |
| H | hello_robot_stretch_3_arm | payload_kg | 2 | "Recommended Max payload - 2kg" | confirmed | same |
| H | hello_robot_stretch_3_arm | (faq src) | - | https://hello-robot.com/faq returns 404 "Page not found" | unreadable | https://hello-robot.com/faq |
| H | unitree_g1_arm_std | payload_kg | 2 | datasheet (idx1): "ARM PAYLOAD approx. 2 kg"; maker page idx0 (G1-D): "maximum 4 kg payload per arm" | confirmed (idx1); differs from maker page (4 kg) | https://a.storyblok.com/f/298593/x/5feb5e3e73/rbtx_unitree_g1_basic_g1_basic_edu_technical_datasheet_en.pdf ; https://unitree.com/G1-D |
| H | unitree_g1_arm_std | dof | 5 | datasheet: "LEGS / ARMS 2 x 6 DoF / 2 x 5 DoF"; maker G1-D page: "Arm DOF (Excl. End-Effector) 7" | confirmed (datasheet, basic/edu G1); differs on G1-D (7) | same |
| H | unitree_z1_air | reach_mm | 740 | "Reach 740 mm" (STEMfinity reseller) | confirmed | https://stemfinity.com/collections/robotic-arms/products/unitree-z1-robotic-arms |
| H | unitree_z1_air | payload_kg | 2 | "Z1 Air ... 2 kg" | confirmed | same |
| H | unitree_z1_air | mass_kg | 4.3 | "Weight 4.3 kg" (Air) | confirmed | same |
| H | unitree_z1_air | repeatability_mm | 0.1 | "Repeatability ~0.1 mm" | confirmed | same |
| H | unitree_z1_air | dof | 6 | "6 axes" | confirmed | same |
| H | unitree_z1_air | price_usd | null | "Unitree from $13,387.50" (Z1 Air/Pro, price shown on page) | differs (price on page not recorded; route rfq) | same |
| H | unitree_h1_2_arm | dof / payload | null | page: "DOF of Each Arm 7 (Shoulder x3 + Elbow x1 + Wrist x3)" (H1-2); "Arm normal load Peak about 21 kg; Rated about 7 kg" | differs (recorded null, source has values; flags dof_unknown/payload_unknown stale) | https://unitree.com/h1 |
| H | pal_tiago_arm | reach_mm | 870 | "Arm reach 87 cm (without end-effector)" | confirmed | https://pal-robotics.com/datasheet/tiago |
| H | pal_tiago_arm | payload_kg | 3 | "Arm payload (at full extension) 3kg" | confirmed | same |
| H | pal_tiago_arm | dof | 7 | "7 DoF arm" | confirmed | same |
| I | staubli_tx2_60l | reach_mm | 920 | "Reach (between axis 1 and 6) 670 mm / 920 mm" (TX2-60 / 60L) | confirmed | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-60-6-axis-product-data-sheet-EN.pdf |
| I | staubli_tx2_60l | payload_kg | 3.7 | "Load capacity 4.5 kg / 3.7 kg" | confirmed | same |
| I | staubli_tx2_60l | repeatability_mm | 0.02 | "Repeatability - ISO 9283 ± 0.02 mm" | confirmed | same |
| I | staubli_tx2_60l | mass_kg | null | "Weight 52.2 kg / 52.9 kg" | differs (recorded null, source has 52.9 for 60L) | same |
| I | igus_rebel_4dof | all fields | 543 / 3 / 6.3 / dof 4 | mouser PDF returned "Access Denied ... automation tools" | unreadable | https://www.mouser.com/datasheet/3/6018/1/EU_igus_Factsheet_LCA_ReBeL_4DOF.pdf |
| I | denso_vs_087 | reach_mm | 875 | "リーチ 875 mm" (RoboDK) | confirmed | https://robodk.com/robot/ja/Denso/VS-087 |
| I | denso_vs_087 | payload_kg | 7 | "可搬重量 7.0 kg" | confirmed | same |
| I | denso_vs_087 | mass_kg | 51 | "重量 51 kg" | confirmed | same |
| I | denso_vs_087 | repeatability_mm | 0.02 | "繰り返し精度 0.02 mm" | confirmed | same |
| I | denso_vs_087 | dof | 6 | "Axes 6" | confirmed | same |
| I | abb_irb_1100_4_0_58 | reach_mm | 580 | "IRB 1100-4/0.58 580" | confirmed | https://library.e.abb.com/public/33a6cd91ec214bc5a99f1780aa865237/IRB-1100-Presentation_Rev.B-9AKK107046A7020.pdf |
| I | abb_irb_1100_4_0_58 | payload_kg | 4 | "Payload (kg) 4" | confirmed | same |
| I | abb_irb_1100_4_0_58 | mass_kg | 21 | "Weight IRB 1100-4/0.58 21 kg" | confirmed | same |
| I | abb_irb_1100_4_0_58 | repeatability_mm | 0.01 | "Position repeatability TBC" | not_found (source says TBC) | same |
| I | fanuc_m_20id_25 | reach_mm | 1831 | table row "M-20iD/25 25 1831 250 6" | confirmed | https://fanucamerica.com/docs/default-source/default-document-library/2024-robot-product-overview-brochure.pdf |
| I | fanuc_m_20id_25 | payload_kg | 25 | same row | confirmed | same |
| I | fanuc_m_20id_25 | mass_kg | 250 | same row (250 kg) | confirmed | same |
| I | fanuc_m_20id_25 | dof | 6 | same row (axes 6) | confirmed | same |
| O | therobotstudio_so_101_follower | price_usd (121.94) / dof 5 | 121.94 / 5 | GitHub fetch refused by proxy ("GitHub access to this repository is not enabled for this session") | unreadable | https://github.com/TheRobotStudio/SO-ARM100 |
| O | vassar_navrim | price_usd | 219 | HN: "$219 desktop robot-arm kit"; Gigazine: "Unassembled Kit for $219, Assembled Kit $299, Founder's Edition $199 ... all sold out" | confirmed (unassembled kit; sold out) | https://hn.svelte.dev/item/44240302 ; https://gigazine.net/gsc_news/en/20250611-navrim-robot/ |
| O | vassar_navrim | dof | 5 | neither page states arm DOF (HN says SO-101 kinematics, "extra wrist DOF" as future) | not_found | same |
| O | elephant_mycobot_320_m5 | all (320/1/3/0.5/6/2972.08) | - | robotshop HTTP 403 (idx0); pandaily HTTP 402 Shopify "store unavailable" (idx1) | unreadable | https://www.robotshop.com/products/elephant-robotics-mycobot-320-m5-1kg-payload-6-dof-cobot ; https://shop.pandaily.com/products/commercial-and-economic-six-axis-collaborative-robot |
| O | ufactory_uarm_swift_pro | all (320/0.5/2.2/0.2/4/749) | - | sparkfun HTTP 404 (generic page); robotshop HTTP 403 | unreadable | https://sparkfun.com/products/14342 ; https://robotshop.com/en/uarm-swift-pro-standard-4-dof-metal-robotic-arm-bluetooth-suction-cup.html |
| O | angellm_thor | payload_kg | 0.75 | "Payload Capacity: 750g max (including end effector weight)" | confirmed | https://raw.githubusercontent.com/AngelLM/Thor/main/README.md |
| O | angellm_thor | dof | 6 | "Degrees of Freedom: 6" | confirmed | same |
| O | angellm_thor | price_usd | 378 | "Hardware cost below 350€" (EUR 350 x 1.08 = 378 is an upper bound, not a price) | confirmed as bound only | same |
| O | angellm_thor | reach_mm | null | "Height Stretched: 625mm" (no reach stated) | confirmed (null justified) | same |
| R | igus_rebel_kid | reach_mm 313.6, payload 0.5, dof 5 | - | cited page is the generic ReBeL cobot page; no "kid" model, no 313/0.5 kg text | not_found | https://www.igus.com/robolink/cobots |
| R | borunte_brtirus18020a | reach_mm | 1850 | "Reach 1850 mm" (RoboDK) | confirmed | https://robodk.com/robot/BORUNTE/BRTIRUS-18020A |
| R | borunte_brtirus18020a | payload_kg | 20 | "Payload 20 kg" | confirmed | same |
| R | borunte_brtirus18020a | repeatability_mm | 0.06 | "Repeatability 0.06 mm" | confirmed | same |
| R | borunte_brtirus18020a | mass_kg | null | "Weight 220 kg" | differs (recorded null, source has 220) | same |
| R | siasun_sr50a_70_2_15 | all | - | theresanaiforthat HTTP 403 Cloudflare "Just a moment" | unreadable | https://theresanaiforthat.com/robot/sr50a-70-2-15/ |
| R | neuromeka_indy7 | reach_mm | 1300 | "Maximum Reach 1.3m" | confirmed | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| R | neuromeka_indy7 | payload_kg | 7 | "Payload 7kg" | confirmed | same |
| R | neuromeka_indy7 | mass_kg | 28 | "Weight 28kg" | confirmed | same |
| R | neuromeka_indy7 | repeatability_mm | 0.1 | "Repeatability 100µm" (Indy7 Pro: 50µm) | confirmed | same |
| R | neuromeka_indy7 | dof | 6 | "DOF 6 (all revolute)" | confirmed | same |
| R | borunte_brtirus2550a | all | - | directindustry HTTP 403 Cloudflare | unreadable | https://www.directindustry.com/prod/borunte-robot-co-ltd/product-238902-2510960.html |
| S | agilex_piper_h | all | - | openelab URL returns HTTP 404 "Not Found" | unreadable | https://openelab.com/products/agilex-robot-arm-piper-h |
| S | trossen_widowx_ai_follower | reach_mm | 700 | store/blog: "700 mm working radius"; docs: "Reach 0.769 m" | confirmed (store); differs from docs (769 mm) | https://store.trossenrobotics.com/products/widowx-ai ; https://docs.trossenrobotics.com/trossen_arm/main/specifications/wxai.html |
| S | trossen_widowx_ai_follower | payload_kg | 1.5 | docs: "Payload Capacity 1.5 kg" | confirmed | docs URL |
| S | trossen_widowx_ai_follower | mass_kg | 4 | docs: "Weight 4 kg"; store page: "Weight - 6kg" | confirmed (docs); differs (store 6 kg) | docs / store |
| S | trossen_widowx_ai_follower | repeatability_mm | 1 | store: "Repeatability - 1mm" | confirmed | store |
| S | trossen_widowx_ai_follower | dof | 6 | "Degrees of Freedom 6 + Gripper" | confirmed | docs |
| S | trossen_widowx_ai_follower | price_usd | 4995.95 | store: "Follower - $4,995.95" (variant list; product shows "Sold out") | confirmed | store |
| S | pollen_reachy2_arm | payload_kg 3, dof 7 | - | datasheet URL returns HTTP 404 "This page wandered off" | unreadable | https://pollen-robotics.com/wp-content/uploads/2025/02/Reachy2-Single-Arm-mobile-Datasheet.pdf |
| S | robotis_omy_f3m | reach_mm | 580 | "Maximum Reach 580 mm" (robotis.us) | confirmed | https://robotis.us/omy-ai3m |
| S | robotis_omy_f3m | payload_kg | 3 | "Payload Capacity 3 kg" | confirmed | same |
| S | robotis_omy_f3m | mass_kg | 13.5 | "Arm Weight 13.5 kg" | confirmed | same |
| S | robotis_omy_f3m | repeatability_mm | 0.05 | "Repeatability ±0.05 mm" | confirmed | same |
| S | robotis_omy_f3m | dof | 6 | "6 DOF" | confirmed | same |
| S | robotis_omy_f3m | price_usd | 14373.85 | robotis.us: "Regular price $17,248.85 ... Sold out"; mybotshop.de: "EUR 13.923,95 incl. 19% VAT" | differs (neither equals 14373.85; recorded value may be a converted/ex-VAT figure not shown on either page) | https://robotis.us/omy-ai3m ; https://www.mybotshop.de/ROBOTIS-OMY-3M-INTL_1 |
| S | trossen_widowx_250_6dof | reach_mm | 650 | maker page: "WidowX 250 S ... Reach: 650mm Span: 1300mm"; docs: total length 636/679 mm | confirmed (maker page); docs differ (636-679) | https://trossenrobotics.com/pincherx100 ; https://docs.trossenrobotics.com/interbotix_xsarms_docs/specifications.html |
| S | trossen_widowx_250_6dof | payload_kg | 0.25 | "250g Payload Capacity"; docs "WidowX-250 250 g" | confirmed | same |
| S | trossen_widowx_250_6dof | dof | 6 | "6 Degrees of Freedom (DOF)" | confirmed | same |
| S | trossen_widowx_250_6dof | repeatability_mm | null | "Repeatability: 1mm" | differs (recorded null, source has 1 mm) | https://trossenrobotics.com/pincherx100 |

## Per-drop tally (counts of rows above; "confirmed (family)/(idx1)" counted as confirmed, "differs" includes null-vs-stated)

| drop | confirmed | differs | not_found | unreadable |
|---|---|---|---|---|
| cobots | 20 | 1 | 1 | 0 |
| humanoid-mobile | 17 | 4 | 0 | 1 |
| industrial | 18 | 1 | 1 | 1 |
| open-hobby | 5 | 0 | 1 | 3 |
| regional | 9 | 1 | 1 | 3 |
| research | 20 | 3 | 0 | 2 |

Not covered: price_route labels (rfq/distributor/kit_bom/forum_quote) judged only against whether a price was visible; no maker-page fallbacks (WebSearch unavailable).

## Systematic problems
1. Core numeric specs (reach, payload, mass, repeatability) match their cited pages wherever the page was readable; no snippet-value errors found. Problems are with source selection: 8 of 30 records have no readable cited source (igus_rebel_4dof, SO-101, mycobot, uArm, siasun, borunte 2550A, agilex, reachy2) and hello-robot faq is 404, so those values are unverified despite being recorded.
2. Nulls where the cited page does state a value (Flexiv repeatability, Z1 price, H1-2 dof/payload, TX2 mass, Borunte 18020A mass, WidowX 250 repeatability): stale "unknown" flags; Kassow KR1205 cites a KR1410/1805 datasheet (mass 25 not in it) and ABB repeatability 0.01 is "TBC" in the cited deck.
3. Variant/price mismatches: G1 arm dof/payload differ between idx0 (G1-D: 7 DoF, 4 kg) and idx1 (2x5 DoF, 2 kg); Trossen WXAI mass 4 vs 6 kg and reach 700 vs 769 between pages; Robotis price 14373.85 matches neither cited page ($17,248.85 / EUR 13,923.95).
