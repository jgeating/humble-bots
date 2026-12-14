# Spot check 20261214, claude_n_new-extruders_20261214 | checker = claude (orchestrator) | 5 records

| id | field | recorded | source says | verdict |
|---|---|---|---|---|
| fangyuan_advu_50 | outer / hole / pitch | 68 / 11 / 50 | aircylindertube.com ADVU table row φ50: 11, 7, 68, 50, 13.6, 71, 20 | values match the row; the letter→meaning mapping is the subagent's reading of the drawing and is flagged (`doubtful:corner_hole_d_mm`: 11 is large for a corner hole) |
| fangyuan_cdq2s_20 | outer / hole | 36 / 5.5 | CDQ2 table row φ20: 5.5, -, 36, 36, 5.6, 11 | matches |
| omar_light_pnlg32 | outer / pitch / hole | 44.4 / 32.5 / 5.4 | Omar per-size drawing PNLG32P.jpg (inspected): 44.4 envelope, 32.5 pitch, Ø5.4 | matches the drawing (flagged `from_drawing`) |
| fangyuan_su6430_63 | hole / pitch, outer null | 6.8 / 56, null | SU-6430 table; outer envelope not dimensioned (mickey-mouse) | consistent; outer correctly left null |
| omar_rolltap_pnm9063 | bore / pitch | 63 / 56.5 | Omar series 90 page drawing | consistent with the drawing, envelope not dimensioned, left null |

Photo review: 97 distinct images inspected on a contact sheet; 94 kept (Omar per-size dimensioned drawings, Autoair series drawings, maker photos). Rejected 3 (rejects.txt): Sinogar "SMC mickey mouse" listing photo shows a plain round tube; XCPC ADN listing photo shows a round rod; XCPC SI listing photo shows a complete cylinder. None of the drawings dimensions every slot and radius, so no exact section is drawn; Omar's per-size drawings come closest and are the first candidates for a maker CAD request on the Omar site (no contact made).
