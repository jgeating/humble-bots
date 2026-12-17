# arms: process notes, 2026-12-16

Evening run of the library agent: briefs and collector notes.


## Evening run, A1 (library agent brief)

Who: Claude sub-agent (claude-sonnet-5-5), brief A1: mass and repeatability gap (space `zfill-mass-repeat`).
Drop: `drops/claude/claude_n_zfill-mass-repeat_20261216.json`, 72 fill records, 0 new (chk_drop: 72 merge, 0 conflicts).

### Result

- Worklist L1 223 -> about 161 expected (62 records complete all their missing fields; 10 more get a partial fill: Kawasaki
  repeatability and axes without mass). Not yet rebuilt; the library agent builds.
- Filled: KUKA mass for 49 (46 from the KUKA Product Range 03/2026 overview table, 6 SCARA from the kuka.com KR SCARA sheet
  incl. KR 12 R750 Z600 repeatability); Kawasaki CL103N-CL110N (mass, repeatability, axes) and RS013N from distributor copies and
  the R-series catalogue; STEP 9 and Efort 2 from the ENCY component library (aggregator, flagged); Trossen WidowX 250 6DOF.
- Kawasaki MC004N, BA006N, RS010N, KJ264, KJ314, CP300L: repeatability and axes from a distributor copy of the lineup flyer.

### Not published / not found (do not search again)

- KUKA 03/2026 table: no per-model repeatability for KR 20 Z450 and KR 60 Z400 (family range only); variants C, MT, K-old,
  KR 340 R3330, KR 1000 1300 titan PA are not in the table.
- Trossen docs and store pages print no mass for the PincherX, ReactorX, ViperX arms; docs repeatability exists (1-5 mm).
- ENCY lists no weight for STEP SR10-2000, SR12/1400, SR175, SR280/2850, SR90; Efort models other than ER7 do not match by reach.
- Unitree D1 page (D1-T) prints mass 2.37 kg, no repeatability. Galaxea guide covers the A1 only.

### Slow spots

- The KUKA table has two to six variants stacked per family column; rows were matched by rated payload and reach with a position
  script. One column (KR CYBERTECH nano ARC) has 4 reach rows but 3 weight rows; those three carry `doubt:mass_kg`.
- Kawasaki PDFs held in the private store are 2021 spec sheets of other models; only the R-series catalogue covered RS013N.

### Blockers

| site | why | unblock |
|---|---|---|
| ducorobots.com | 403 on first request (SCR3 mass) | workstation browser |
| kawasakirobotics.com, my.kuka.com | known refusals; Kawasaki and KUKA per-model sheets live there | LOGIN: my.KUKA; workstation browser for Kawasaki |
| jaka.com product pages | script-rendered, fetch returns empty | workstation browser or JAKA datasheet PDF |
| efort hosts | known refusals | workstation browser |

### Proposals

1. Keep the KUKA product-range PDF (machineseeker copy) in the private store as the mass source for the 03/2026 line-up; ask for the next edition when the old family names change.
2. For aggregator masses (ENCY), allow a spot-check against any maker sheet before they count toward L2.
3. Kawasaki `RS010N` repeatability needed a positional pairing from "N / L" flyer entries; the dup_key could carry model letters so a flyer group does not need `derived`.
4. Add a PDF table helper (words with positions, column clustering) to `common/tools/` : the KUKA table needed it.

## Evening run, A2 (library agent brief)

Who: Claude (claude-sonnet-5-5) sub-agent, brief A2: L0 arms, space `zfill-l0c`.
Drop `drops/claude/claude_n_zfill-l0c_20261216.json`: 11 fill records, 0 new (chk_drop: 11 merge, 0 new, 0 conflicts).

### Result
- Worklist L0 90 -> expected 79 (target 70 not reached). Ten Staubli records and RealMan RM75-B gain a picture only;
  reach and payload were already filled, so each should move to L1 (the build decides).
- Staubli: staubli.com stays blocked, but Staubli Japan runs its own company page on the ipros trade portal
  (pr.mono.ipros.com/en/staubli/, mono.ipros.com/en/product/detail/<id>/): per-model pages for TX2-40, TX2-60/60L,
  TX2-90/90L/90XL and the TS2 series, with clean product pictures. TX2-40 is a single-model page; the 60L, 90L,
  90XL and TS2-40/80/100 records carry `image:series_level` (the TS2 picture shows a TS2-60). Pictures looked at on a contact sheet.
- RealMan RM75-B: picture from the Unbound XR reseller page (the maker's image path is robots-disallowed). Filed with kind `store`.

### Not published (checked, so nobody searches again)
- Daihen: otc-daihen.com has 17 product pages (FD-V25/V50/V80/V100/V130/V166, FD19-V210/V210A, FD-V6LS, FD-B4S, FD11-V20S, Welbee); none for FD-V280L/V400L/V600/V700, FD-B26 or FD-VC4/VC4L.
- Estun ER6-1600, ER16-1600, ER50-2100-P: not on en.estun.com (ER series list_13, specialized list_162).
- Siasun GCR20-1100, SR20A, SP120A, SP180A: no page in en.siasun.com sitemaps (GCR20-1400, SR210/210A/220A.. exist).
- Dobot CR7HT/CR12HT reach: CRH page prints payload, repeatability, mass only.
- Waveshare RoArm-M1, Robot Arm for Pi, micro:bit, SO-ARM100/101 wiki and product pages: no payload printed in text.
- Inovance IR-R35-170S10: no page among global R4/R7H/R10/R15H/R16/R20/R25 pages; inovance.eu robot page says "coming soon".
- Nachi MZ10: dimensions identical to MZ07, no own picture found.

### Slow spots
- Waveshare Crawl-delay 60: 4 wiki pages took 4 minutes in a background loop; they hold no specs.
- Hiwonder and Yahboom (11 records): every open source is a reseller or tutorial site; none was used.

### Blockers
| site | why | unblock |
|---|---|---|
| directindustry.com | Cloudflare 403 on first request | workstation browser |
| robotsbritain.co.uk | Cloudflare 403 | workstation browser |
| openelab.io | robots.txt disallows ClaudeBot, 429 | none |
| hiwonder.hk | 301 into the blocked hiwonder.com family | workstation browser |
| motioncontrolsystems.hiwin.com | DNS did not resolve | none |
Slip to disclose: while listing RealMan pages I opened one search URL on unboundxr.eu (`/catalogsearch/result/`) that its
robots.txt disallows. I used nothing from it; only the page found by web search (realman-rm75-b-2) is cited.
No LOGIN items.

### Proposals
1. Treat national-subsidiary pages on trade portals (ipros for Japan) as maker pages in `kind`; they cover blocked makers' ranges.
2. Retire the 4 Waveshare payload gaps and 11 Hiwonder/Yahboom gaps from cloud briefs: they need the workstation browser.
3. Ask Dobot for the CRH manual from its download centre (reach).
4. Keep Daihen FD-V280L..V700 on the "Japan only" list: the European site will not have them.
