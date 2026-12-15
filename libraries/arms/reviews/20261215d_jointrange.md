# Arms joint-range review, 2026-12-15 (d)

Reviewer: claude (claude-opus-5-5). `claude_n_cobots-datasheets_20261213` filed `range_deg` as the ± half-range; SCHEMA (Joints, "Joint ranges") wants total travel (±360° → 720). Corrections: `drops/claude/claude_n_review-jointrange_20261215d.json` (`supersedes` `joints.range_deg` → this file). Speeds re-read from the same maker tables; all matched the old drop.

Skipped: the eight Doosan records (M0609, M0617, M1013, M1509, H2017, H2515, A0509, A0912), already corrected in `claude_n_review-conflicts_20261215c`. UR10e (4 joints filed) and UR16e (5) now carry all six. Yaskawa MHJ (from `claude_n_upkeep-asia_20261215`) was a mis-read table, not a half-range, fixed from the maker page. Kawasaki CP180L (same drop) looks garbled but the maker host gave 403 earlier: left as a lead.

**Build limitation:** `merge_joints` skips a joint the base record lacks (`if b is None: continue`), so UR10e J2, J5 and UR16e J4 are in this drop but do not reach `arms.json` until the builder appends missing joints.

Old = value in the source drop (— = joint not filed).

| id | joint | old | new | maker source |
|---|---|---|---|---|
| universal_robots_ur5e | J1 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur5e | J2 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur5e | J3 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur5e | J4 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur5e | J5 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur5e | J6 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR5e_techsheet_pdf_online/UR5e_techsheet_en.pdf |
| universal_robots_ur10e | J1 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur10e | J2 | — | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur10e | J3 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur10e | J4 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur10e | J5 | — | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur10e | J6 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR10e_techsheet_pdf_online/UR10e_techsheet_en.pdf |
| universal_robots_ur16e | J1 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur16e | J2 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur16e | J3 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur16e | J4 | — | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur16e | J5 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur16e | J6 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR16e_techsheet_pdf_online/UR16e_techsheet_en.pdf |
| universal_robots_ur20 | J1 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur20 | J2 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur20 | J3 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur20 | J4 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur20 | J5 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur20 | J6 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR20-1750_techsheet_pdf_online/UR20-1750_techsheet_en.pdf |
| universal_robots_ur30 | J1 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| universal_robots_ur30 | J2 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| universal_robots_ur30 | J3 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| universal_robots_ur30 | J4 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| universal_robots_ur30 | J5 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| universal_robots_ur30 | J6 | 360 | 720 | https://www.universal-robots.com/manuals/EN/DataSheets/UR30-1300_techsheet_pdf_online/UR30-1300_techsheet_en.pdf |
| elite_robots_ec66 | J1 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| elite_robots_ec66 | J2 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| elite_robots_ec66 | J3 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| elite_robots_ec66 | J4 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| elite_robots_ec66 | J5 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| elite_robots_ec66 | J6 | 360 | 720 | https://uploads.unchainedrobotics.de/media/file_upload/Elite-Robots_Cobots-Datasheets_3.2_EC66_a40d696d.pdf |
| dobot_cr3 | J1 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr3 | J2 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr3 | J3 | 155 | 310 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr3 | J4 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr3 | J5 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr3 | J6 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr3.html |
| dobot_cr5 | J1 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr5 | J2 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr5 | J3 | 160 | 320 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr5 | J4 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr5 | J5 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr5 | J6 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr5.html |
| dobot_cr10 | J1 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr10 | J2 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr10 | J3 | 160 | 320 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr10 | J4 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr10 | J5 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr10 | J6 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr10.html |
| dobot_cr16 | J1 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| dobot_cr16 | J2 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| dobot_cr16 | J3 | 160 | 320 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| dobot_cr16 | J4 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| dobot_cr16 | J5 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| dobot_cr16 | J6 | 360 | 720 | https://de.dobot-robots.com/products/cr-series/cr16.html |
| yaskawa_mhj | J1 | — | 320 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
| yaskawa_mhj | J2 | 20 | 200 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
| yaskawa_mhj | J3 | 185 | 395 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
| yaskawa_mhj | J4 | — | 360 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
| yaskawa_mhj | J5 | — | 260 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
| yaskawa_mhj | J6 | — | 720 | https://www.e-mechatronics.com/product/robot/ass_exam/lineup/mhj/spec.html |
