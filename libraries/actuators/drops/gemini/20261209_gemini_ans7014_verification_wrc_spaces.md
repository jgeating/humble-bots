# 20261209_gemini_ans7014_verification_wrc_spaces

ANS-7014 execution (2026-12-09): 259 records (219 updates to existing registry keys + 40 net new SKUs) plus companion lineage drop [`20261209_gemini_ans7014_lineage.json`](20261209_gemini_ans7014_lineage.json).

## Summary of Changes

| Bucket | Records | Key Highlights |
|---|---:|---|
| Wanliyang (MP25072, MP25073) | 2 | Direct full-HTML fetches (`eastmoney.com`, `stcn.com`, `qq.com`) confirm 80x58mm/96Nm & 126x85mm/450Nm -> T4 |
| ENCOS (EC-A10825-P2-24H-LC) | 1 | Direct HTML (`roboticscenter.ai` + `tech.ifeng.com`) confirms 450Nm peak / 260Nm cont / 240rpm@72V / 3.15kg -> T4 |
| Zhiqing Qidian (P100MAX-EXD-S) | 1 | Direct HTML (`qq.com` WAIC + 12-03 COO profile + `gasgoo.com` USCC + Sohu patents) |
| MICBOT (JW106P + new MICPOW 106) | 2 | HFB-0267 fix: 600 Nm max limit -> `T_max_Nm`, 70 Nm rated (`micbot_spec` PDF + `sohu.com`), CAN FD, 72V |
| Genisom AI (CHAMP series) | 6 | Official 2026-12-07 PDF updates all 6 models (`P55..W190-S`) + May 2026 P65 drawing history |
| JIECANG (WRC A481.pdf) | 9 | Adds `JCPM124` & `Micro OD16` + WRC updates on `JCPM52/64/74` & `JCHM50/60/70` |
| Liangzhi Joint (`lz-bot.com`) | 22 | Adds `LZ9620` (<=1850g, 32/70Nm) + official table updates across `Rh08..25` & `LZ4605N..12028CH` |
| RobotDigg (`product/1667`) | 7 | Live USD prices (`$295-$409`) on `HT-03/04-MIT`, adds `HT-V3-R9/R36`, `HT-V4-R9/R36`, `HT-02RDG` |
| Ti5 Robot (Lite-1, PRO-5, PRO-2/S) | 156 | 20 new `Lite-1` SKUs, 10 new `PRO-5` SKUs, non-brake `PRO-2`/`PRO-S` rated-speed & spec updates |
| Ctech-Alpha (`ZK-RI 80-40-PRO-101-B`) | 1 | Decoded pid=280 JSON (`planetary`, `15-60V`, `17-bit`, Manchester, GaN 99.2% >2MHz) |
| RobStride (`A005`), ROBOTIS (`A633`), Joy-Motion (`A775`) | 52 | WRC 2026 PDF corroborations (`A005` CNY prices, `A633` YM/PH/PM/X + `load_moment_Nm`, `A775` `hollow=False`) |

## Open / Out-of-Scope Boundaries
- Bare motors (`Kinco FMK`, `JIECANG JCTM`/coreless), bare reducers (`Schaeffler`, `Robotis DYD`, `JIECANG plastic`), linear screw actuators (`JCLA`, `Lingyi`), and scanned WRC PDFs without text layer (`A057`/`A074`/`A108`/`A667`/`A405`) are documented in `leads` without speculative ingestion.
- `MICPOW 106` `600 Nm` (`模组极限扭矩`) is stored strictly in `T_max_Nm` (not `T_peak_Nm`) per HFB-0267.
