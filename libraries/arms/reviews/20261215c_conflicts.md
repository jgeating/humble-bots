# Arms merge-conflict review, 2026-12-15 (c)

Reviewer: claude (claude-opus-5-5), not the collector. 105 records with `conflict:` flags (170 flags) checked against the maker's own page or datasheet.
Corrections: `drops/claude/claude_n_review-conflicts_20261215c.json` (each corrected field carries `supersedes` → this file). Kept values confirmed: `checked` + `resolved` in `20261215c_conflicts_spotcheck_flags.json`.

**range_deg convention:** total travel. A maker's ±360° is 720, ±160° is 320; a maker who prints a total (FANUC 340°) is copied as is. Majority of drops (upkeep-asia, upkeep-cnind, vendors-new-makers, industrial-datasheets, upkeep-west) file totals; `claude_n_cobots-datasheets_20261213` filed the ± half-range (UR, Doosan: 360 for ±360°). Doosan's 48 joint flags are corrected to totals.

**Payload:** rated in `payload_kg`, maximum in `payload_max_kg` (KUKA SCARA/sixx, Siasun SCARA, Delta, WLKATA Mirobot).

**Build limitation:** `merge_joints` ignores `supersedes`, so the corrected joint values are in the data but the `conflict:Jn.*` flags stay; those records are listed under `resolved`.

Verdicts: kept = old value matches maker; incoming = newer value matches; other:v = neither (maker value v filed); open = maker source unreachable or ambiguous.

| id | field | old | new | verdict | source |
|---|---|---|---|---|---|
| aubo_aubo_i3 | repeatability_mm | 0.02 | 0.05 | kept | https://www.aubo-robotics.cn/pdfdownfile/128.html |
| aubo_aubo_i5 | repeatability_mm | 0.02 | 0.05 | kept | https://www.aubo-robotics.cn/pdfdownfile/128.html |
| aubo_aubo_i10 | repeatability_mm | 0.03 | 0.1 | kept | https://www.aubo-robotics.cn/pdfdownfile/128.html |
| aubo_aubo_i16 | repeatability_mm | 0.03 | 0.1 | kept | https://www.aubo-robotics.cn/pdfdownfile/128.html |
| aubo_aubo_i20 | repeatability_mm | 0.05 | 0.1 | kept | https://www.aubo-robotics.cn/pdfdownfile/128.html |
| dobot_cr16 | mass_kg | 40 | 37 | kept | https://de.dobot-robots.com/products/cr-series/cr16.html |
| elite_robots_ec63 | repeatability_mm | 0.03 | 0.02 | incoming | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC63_d99aaaa7.pdf |
| fairino_fr3 | mass_kg | 15 | 10.5 | kept | https://www.frcobot.com/cobots/fr-series-cobots/fairino-fr3/ |
| fairino_fr3 | mass_kg | 15 | 11.25 | kept | https://www.frcobot.com/cobots/fr-series-cobots/fairino-fr3/ |
| fairino_fr3 | repeatability_mm | 0.02 | 0.05 | kept | https://www.frcobot.com/cobots/fr-series-cobots/fairino-fr3/ |
| ufactory_lite_6 | mass_kg | 7.2 | 8 | incoming | https://www.ufactory.cc/products/ufactory-lite-6 |
| borunte_brtirus0401a | reach_mm | 465 | 574 | incoming | https://www.borunte.com/ProductDetails?model=BRTIRUS0401A |
| borunte_brtirus0401a | repeatability_mm | 0.04 | 0.06 | incoming | https://www.borunte.com/ProductDetails?model=BRTIRUS0401A |
| borunte_brtirus18020a | repeatability_mm | 0.06 | 0.05 | incoming | https://www.borunte.com/ProductDetails?model=BRTIRUS1820A |
| borunte_brtirus2830b | reach_mm | 2832 | 3100 | incoming | https://www.borunte.com/ProductDetails?model=BRTIRUS2830B |
| delta_electronics_drs60l6ss2 | payload_kg | 6 | 2 | incoming | https://www.deltaww.com/IA/downloadcenter/catalogue/5.Robot/Robot_ALL/DELTA_IA-Robot_ALL_C_EN_ver2022_20230107.pdf |
| efort_er15_4_1600 | dof | 6 | 4 | incoming | https://www.efort.com.cn/en/index.php/product/product/109.html |
| hsr_huashu_jr612_1600 | mass_kg | 196 | 182 | incoming | https://en.hsrobotics.cn/products_xq/12.html |
| hsr_huashu_jr612_1600 | repeatability_mm | 0.06 | 0.04 | incoming | https://en.hsrobotics.cn/products_xq/12.html |
| robotanno_sj602_a | payload_kg | 2 | 3 | kept | https://www.robotanno.com/web/userfiles/product/SJ602A/SJ602-A-EN_01_4LNUb.jpg |
| robotanno_sj605_a | payload_kg | 3 | 5 | kept | https://www.robotanno.com/web/userfiles/product/SJ605A/SJ605-A-EN_01.jpg |
| robotanno_sj605_a | reach_mm | 690 | 540 | open | http://www.robotanno.com/en/commercial-robotic-arm150/sj605-a-robot-arm.html |
| siasun_sa4a_4_0_40 | payload_kg | 4 | 2 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa7a_7_0_50 | payload_kg | 7 | 3 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa7a_7_0_60 | payload_kg | 7 | 3 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa7a_7_0_70 | payload_kg | 7 | 3 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa10a_10_0_60 | payload_kg | 10 | 5 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa10a_10_0_70 | payload_kg | 10 | 5 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa10a_10_0_80 | payload_kg | 10 | 5 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sa20a_20_0_80 | payload_kg | 20 | 10 | incoming | https://en.siasun.com/wp-content/uploads/2024/01/SA20A-EN.pdf |
| siasun_sa20a_20_1_00 | payload_kg | 20 | 10 | incoming | https://en.siasun.com/wp-content/uploads/2024/01/SA20A-EN.pdf |
| siasun_sr360a_280_3_20 | repeatability_mm | 0.01 | 0.1 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| siasun_sr360a_360_2_83 | repeatability_mm | 0.01 | 0.1 | incoming | https://en.siasun.com/wp-content/uploads/2026/01/%E3%80%8ASiasun-Industrial-Robot-Product-Comprehensive-Catalog%E3%80%8B.pdf |
| doosan_robotics_a0509 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0509 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0509 | J3.range_deg | 160.0 | 320.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0509 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0509 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0509 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J3.range_deg | 160.0 | 320.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_a0912 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/2-a-series/robot-specifications |
| doosan_robotics_m0609 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0609 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0609 | J3.range_deg | 150.0 | 300.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0609 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0609 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0609 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J3.range_deg | 165.0 | 330.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m0617 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J3.range_deg | 160.0 | 320.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1013 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J2.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J3.range_deg | 150.0 | 300.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J2.range_deg | 125.0 | 250.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J3.range_deg | 160.0 | 320.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2017 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J1.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J2.range_deg | 125.0 | 250.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J3.range_deg | 160.0 | 320.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J4.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J5.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_h2515 | J6.range_deg | 360.0 | 720.0 | incoming | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| doosan_robotics_m1509 | repeatability_mm | 0.03 | 0.05 | kept | https://manual.doosanrobotics.com/en/user-manual/3.7.1/1-m-h-series/robot-specifications |
| igus_rebel_4dof | reach_mm | 495.0 | 543.0 | kept | https://www.igus.com/product/20962 |
| kassow_robots_kr1205 | mass_kg | 25.0 | 27.0 | other:26.0 | https://www.kassowrobots.com/products/7-axis-collaborative-robot-arm-kr-series |
| kassow_robots_kr810 | mass_kg | 24.0 | 26.0 | other:25.0 | https://www.kassowrobots.com/products/7-axis-collaborative-robot-arm-kr-series |
| kassow_robots_kr1410 | mass_kg | 35.0 | 38.0 | incoming | https://www.kassowrobots.com/products/7-axis-collaborative-robot-arm-kr-series |
| kassow_robots_kr1018 | mass_kg | 34.0 | 36.0 | other:38.0 | https://www.kassowrobots.com/products/7-axis-collaborative-robot-arm-kr-series |
| kassow_robots_kr1018 | mass_kg | 34.0 | 38.0 | incoming | https://www.kassowrobots.com/products/7-axis-collaborative-robot-arm-kr-series |
| kinova_gen3_lite | reach_mm/payload_kg (free-text: RoboDK 4 kg/735 mm) | 760.0 | 735.0 | kept | https://www.kinovarobotics.com/product/gen3-lite-robots |
| neura_robotics_lara_5 | mass_kg | 24.0 | 26.0 | incoming | https://neura-robotics.com/products/lara/ |
| neuromeka_indy7 | mass_kg | 28.0 | 34.0 | kept | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| neuromeka_indy7 | reach_mm | 1300.0 | 1206.0 | kept | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| neuromeka_indy7 | repeatability_mm | 0.1 | 0.05 | kept | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| neuromeka_indy7_v3 | mass_kg | 57.0 | 34.0 | incoming | https://us.neuromeka.com/robots/indy7 |
| neuromeka_indy7_v3 | reach_mm | 1700.0 | 1210.0 | incoming | https://us.neuromeka.com/robots/indy7 |
| neuromeka_indy12 | reach_mm | 1800.0 | 1703.0 | kept | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| neuromeka_indy12 | repeatability_mm | 0.1 | 0.05 | kept | https://uploads.unchainedrobotics.de/media/file_upload/00_Neuromeka_INDY%20Data%20Sheet_afd2b196.pdf |
| techman_robot_tm5_700 | reach_mm | 700.0 | 746.0 | incoming | https://www.tm-robot.com/en/product/tm-ai-cobot-series/tm5-700 |
| universal_robots_ur30 | repeatability_mm | 0.1 | 0.05 | kept | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| hyundai_robotics_ha006b | repeatability_mm | 0.05 | 0.03 | incoming | https://hd-hyundairobotics.com/en/biz/product/detail/7 |
| hyundai_robotics_hh020 | repeatability_mm | 0.08 | 0.04 | incoming | https://hd-hyundairobotics.com/en/biz/product/detail/11 |
| kinova_link_6 | reach_mm (free-text: 1149 vs 1000) | 1149.0 | 1000.0 | kept | https://www.kinovarobotics.com/product/link-6 |
| franka_robotics_franka_research_3 | J6.speed_dps | 301.0 | 239.0 | kept | https://franka.de/hubfs/Datasheet%20Franka%20Research%203_R02212_2.4_EN.pdf |
| fanuc_crx_30ia | reach_mm | 1756.0 | 1889.0 | kept | https://www.fanuc.eu/eu-en/product/robot/crx-30ia |
| denso_vs_060 | mass_kg | 30.0 | 28.0 | incoming | https://www.denso-wave.com/en/robot/product/five-six/vs050-060.html |
| denso_vs_087 | repeatability_mm | 0.02 | 0.03 | incoming | https://www.denso-wave.com/en/robot/product/five-six/vs068-087.html |
| epson_ls3_b401s | payload_kg | 1.0 | 3.0 | kept | https://epson.com/For-Work/Robots/SCARA/Epson-LS3-B-SCARA-Robot---400mm/p/RLS3B401ST9B3 |
| epson_ls20_b804s | repeatability_mm | 0.025 | 0.03 (RoboDK, collector note) | kept | https://epson.com/For-Work/Robots/SCARA/Epson-LS20-B-SCARA-Robot---800mm/p/RLS20B804ST9B3 |
| fanuc_lr_mate_200id_7l | J1.range_deg | 360.0 | 340.0 | incoming | https://www.fanucamerica.com/products/robot/lr-mate-200id-7l |
| fanuc_lr_mate_200id_7l | J1.speed_dps | 450.0 | 370.0 | incoming | https://www.fanucamerica.com/products/robot/lr-mate-200id-7l |
| fanuc_lr_mate_200id_7l | J2.speed_dps | 380.0 | 310.0 | incoming | https://www.fanucamerica.com/products/robot/lr-mate-200id-7l |
| fanuc_lr_mate_200id_7l | J3.speed_dps | 520.0 | 410.0 | incoming | https://www.fanucamerica.com/products/robot/lr-mate-200id-7l |
| fanuc_lr_mate_200id_7l | repeatability_mm | 0.01 | 0.03 (robots.com, collector note) | kept | https://www.fanucamerica.com/products/robot/lr-mate-200id-7l |
| fanuc_m_10id_12 | J5.range_deg | 280.0 | 360.0 | kept | https://d16ohktstcjvly.cloudfront.net/asset/513891251684/document_ko2s4e95ud28j57k55mpiavh7i |
| fanuc_m_10id_12 | J6.range_deg | 540.0 | 900.0 | kept | https://d16ohktstcjvly.cloudfront.net/asset/513891251684/document_ko2s4e95ud28j57k55mpiavh7i |
| fanuc_m_20id_25 | J5.range_deg | 280.0 | 360.0 | kept | https://d16ohktstcjvly.cloudfront.net/asset/513891251684/document_c14puth3hl2u3c4noes01cip0t |
| fanuc_m_20id_25 | J6.range_deg | 540.0 | 720.0 | kept | https://d16ohktstcjvly.cloudfront.net/asset/513891251684/document_c14puth3hl2u3c4noes01cip0t |
| kawasaki_rs007n | repeatability_mm | 0.02 | 0.03 (lineup row, collector note) | open | https://kawasakirobotics.com/products-robots/rs007n/ |
| nachi_nv06 | mass_kg | 144.0 | 160.0 | incoming | https://www.nachirobotics.com/wp-content/uploads/2018/06/NRS-NV-06-06L-Brochure-15.pdf |
| nachi_mc500p | mass_kg | 1620.0 | 3350.0 | incoming | https://www.nachirobotics.com/wp-content/uploads/2025/09/SMCEN-092-004_MC500P-01-FD11.pdf |
| yaskawa_gp7 | mass_kg | 34.0 | 37.0 | incoming | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/gp7/spec.html |
| abb_irb_1100_4_0_475 | mass_kg | 21 | 20.5 | kept | https://library.e.abb.com/public/6810bdc2bc0744edb5f050a6494daaea/Datenblatt_IRB1100_lowres.pdf |
| abb_irb_1100_4_0_58 | mass_kg | 21 | 21 | kept | https://library.e.abb.com/public/6810bdc2bc0744edb5f050a6494daaea/Datenblatt_IRB1100_lowres.pdf |
| kuka_kr_6_r500_z200_2 | payload_kg | 6.0 | 3.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_6_r700_z200_2 | payload_kg | 6.0 | 3.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_12_r650_z400 | payload_kg | 12.0 | 6.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_12_r750_z400 | payload_kg | 12.0 | 6.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_12_r750_z600 | payload_kg | 12.0 | 6.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_12_r850_z400 | payload_kg | 12.0 | 6.0 | incoming | https://www.kuka.com/-/media/kuka-downloads/files/87f2706ce77c4318877932fb36f6002d/kr_scara_2_pager_en.pdf |
| kuka_kr_20_r800_z450 | payload_kg | 20.0 | 10.0 | incoming | https://cdn.machineseeker.com/data/listing/doc/81/12/21753743-03.pdf |
| kuka_kr_20_r1000_z450 | payload_kg | 20.0 | 10.0 | incoming | https://cdn.machineseeker.com/data/listing/doc/81/12/21753743-03.pdf |
| kuka_kr_20_r1200_z450 | payload_kg | 20.0 | 10.0 | incoming | https://cdn.machineseeker.com/data/listing/doc/81/12/21753743-03.pdf |
| kuka_kr_60_r1200_z400 | payload_kg | 60.0 | 20.0 | incoming | https://cdn.machineseeker.com/data/listing/doc/81/12/21753743-03.pdf |
| kuka_kr_6_r900_sixx | payload_kg | 6.0 | 3.0 | incoming | https://my.kuka.com/s/product/kr-6-r900-sixx/01t58000003eVQqAAM?language=en_US |
| staubli_tx2_40 | mass_kg | 29 | None | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-40-6-axis-Product-data-sheet-EN.pdf |
| staubli_tx2_90xl | repeatability_mm | 0.02 | 0.04 | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-90-6-axis-product-data-sheet-EN.pdf |
| staubli_tx2_90l | repeatability_mm | 0.02 | 0.035 | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-90-6-axis-product-data-sheet-EN.pdf |
| staubli_tx2_90 | mass_kg | 114 | 111 | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-90-6-axis-product-data-sheet-EN.pdf |
| staubli_tx2_90 | repeatability_mm | 0.02 | 0.03 | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-90-6-axis-product-data-sheet-EN.pdf |
| staubli_tx2_90 | repeatability_mm | 0.02 | 0.03 | kept | https://www.staubli.com/content/dam/robotics/products/robots/tx2/TX2-90-6-axis-product-data-sheet-EN.pdf |
| galaxea_a1x | reach_mm | 700.0 | 600.0 | incoming | https://docs.galaxea-dynamics.com/R1Lite/en/docs/2026/ |
| hellorobot_stretch_3 | reach_mm/payload_kg (robozaps 2100 mm / 23 kg) | 520 mm / 2 kg | 2100 mm / 23 kg (robozaps) | kept | https://docs-arch.hello-robot.com/0.3/hardware/hardware_guide_stretch_3/ |
| annin_ar4_mk5 | reach_mm/payload_kg (RoboDK/ENCY 600 mm / 1.0 kg) | 628.65 mm / 1.88 kg | 600 mm / 1.0 kg | open | https://www.anninrobotics.com/ |
| arduino_braccio_plusplus | dof | 6.0 | 5.0 | incoming | https://www.arduino.cc/education/introducing-the-braccio-vagy-arduino-education |
| elephant_mypalletizer_260_m5 | repeatability_mm | 0.5 | 2.0 | incoming | https://docs.elephantrobotics.com/docs/gitbook-en/2-serialproduct/2.4-myPalletizer260/2.4.1.1%20Introduction%20of%20product%20parameters.html |
| elephant_mycobot_320_m5 | mass_kg | 3.0 | 3.36 | other:3.3 | https://docs.elephantrobotics.com/docs/gitbook-en/2-serialproduct/2.2-320/2.2.1.1%20Introduction%20of%20product%20parameters.html |
| elephant_mycobot_320_m5 | reach_mm | 320.0 | 350.0 | incoming | https://docs.elephantrobotics.com/docs/gitbook-en/2-serialproduct/2.2-320/2.2.1.1%20Introduction%20of%20product%20parameters.html |
| elephant_mycobot_320_m5 | repeatability_mm | 0.5 | 1.0 | kept | https://docs.elephantrobotics.com/docs/gitbook-en/2-serialproduct/2.2-320/2.2.1.1%20Introduction%20of%20product%20parameters.html |
| enactic_openarm | reach_mm (606 CNX vs 633 MyBotShop) | 633.0 | 606.0 | kept | https://openarm.dev/ |
| hiwonder_armpi_fpv | dof | 5.0 | 6.0 | kept | https://www.hiwonder.com/products/armpi-fpv |
| seeed_so_arm100_pro | dof | 5.0 | 6.0 | kept | https://www.seeedstudio.com/SO-ARM100-Low-Cost-AI-Arm-Kit-Pro-p-6343.html |
| seeed_so_arm101_pro_kit | dof | 5.0 | 6.0 | kept | https://www.seeedstudio.com/SO-ARM101-Low-Cost-AI-Arm-Kit-Pro-p-6427.html |
| therobotstudio_hugging_face_lerobot_so_arm101_follower_bom | dof | 6.0 | 5.0 | incoming | https://www.seeedstudio.com/SO-ARM101-Low-Cost-AI-Arm-Kit-Pro-p-6427.html |
| therobotstudio_hugging_face_lerobot_so_arm101_follower_bom | voltage_V | 7.4 | 5.0 | kept | https://raw.githubusercontent.com/TheRobotStudio/SO-ARM100/main/README.md |
| lerobot_so_101 | servo torque (15 vs 30 kg.cm) | None | None | open | https://raw.githubusercontent.com/TheRobotStudio/SO-ARM100/main/README.md |
| waveshare_roarm_m1 | dof | 5.0 | 4.0 | incoming | https://www.waveshare.com/roarm-m1.htm |
| wlkata_mirobot | mass_kg | 2.0 | 1.5 | incoming | https://www.wlkata.com/pages/product-mirobot-robotic-arm |
| wlkata_mirobot | payload_kg | 0.5 | 0.25 | incoming | https://www.wlkata.com/pages/product-mirobot-robotic-arm |
| wlkata_mt4 | payload_kg | 0.5 | 0.6 | incoming | https://www.wlkata.com/pages/mt4-robotic-arm |
| agilex_piper_l | reach_mm (third-party 500 mm) | 750.0 | 500.0 | open | https://global.agilex.ai/products/piper-l |
| galaxea_a1 | payload_kg (3.5 kg rated third-party) | 2.0 | 3.5 | kept | https://userguide-galaxea.github.io/Product_User_Guide/Guide/A1/Hardware_Guide/ |
| robotis_omy_3m | reach_mm (UK retailer 560 mm) | 580.0 | 560.0 | kept | https://ai.robotis.com/omy/hardware_omy.html |
| robotis_omy_f3m | reach_mm (UK retailer 560 mm) | 580.0 | 560.0 | kept | https://ai.robotis.com/omy/hardware_omy.html |
| trossen_pincherx_150 | reach_mm (450 third-party vs 900 span) | 450.0 | 900.0 | kept | https://docs.trossenrobotics.com/interbotix_xsarms_docs/specifications/px150.html |
| trossen_reactorx_150 | reach_mm (450 third-party vs 900 span) | 450.0 | 900.0 | kept | https://docs.trossenrobotics.com/interbotix_xsarms_docs/specifications/rx150.html |
| trossen_robotics_viperx_300_6dof | reach_mm (750 vs segment sum ~812) | 750.0 | 812.0 | kept | https://docs.trossenrobotics.com/interbotix_xsarms_docs/specifications/vx300s.html |
| trossen_robotics_widowx_ai_follower | reach_mm | 700.0 | 769.0 | incoming | https://docs.trossenrobotics.com/trossen_arm/main/specifications/wxai.html |
| trossen_robotics_widowx_ai_follower | price_usd (store $5,935.45 sold out) | 4545.95 | 5935.45 | other:4995.95 | https://www.trossenrobotics.com/widowx-ai |
| unitree_z1_pro | payload_kg (3 vs 3-5 kg) | 3.0 | 3-5 | kept | https://www.unitree.com/z1/ |

## Open

- kawasaki_rs007n repeatability: kawasakirobotics.com 403, robotics.kawasaki.com timeout. Snippets suggest ±0.02 (kept) is right.
- annin_ar4_mk5 reach/payload: anninrobotics.com 429. Secondary pages support kept.
- agilex_piper_l reach: global.agilex.ai 429, no PiPER-L page on agilex.ai. Distributors say 750 (kept).
- robotanno_sj605_a reach: maker prints 540 (text), 690 (spec image, same as SJ602-A) and 580 (drawing). Payload kept (rated 3, max 5).
- trossen_pincherx_150 reach: maker docs print 'Reach 150mm' next to 'Total Span 900mm'; 450 (span/2) is likely right but not printed.
- lerobot_so_101 servo torque: no field holds it; maker gives 16.5 kg·cm (7.4 V servo) and 30 kg·cm (12 V option); 15 is not the maker's.

## Notes

- Neuromeka: Indy7/Indy12 records are the original generation (kept); the V3 numbers belong to neuromeka_indy7_v3 (corrected) and an Indy12 V3 record not yet in the library.
- Kassow: current KR-series page masses (KR810 25, KR1205 26, KR1410 38, KR1018 38) replace the 2020 datasheet values.
- FANUC: America pages print extended/option ranges (M-10iD J5/J6 360/900) and the 25 kg-mode CRX-30iA reach (1889) without a note; Europe datasheets give the standard values (kept). LR Mate 200iD/7L J1-J3 were the base 200iD sheet; corrected, with J3 430.
- KUKA SCARA rated/max read from kuka.com 2-pager; KR 20/KR 60 from KUKA's Product Range 03/2026 brochure (third-party copy, cdn.machineseeker.com); KR 6 R900 sixx from my.kuka.com search-index text (page is script-built).
- Elite EC63: Elite's own datasheet v3.2, hosted only by Unchained Robotics. Neuromeka original datasheet: Neuromeka PDF hosted by unchainedrobotics.de.
- trossen WidowX AI Follower price: maker Follower price $4,995.95 (record held the Base price $4,545.95).
