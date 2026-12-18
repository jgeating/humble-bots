# arms: process notes, 2026-12-17


## reach-payload-image

Who: Claude sub-agent (claude-sonnet-5-5). Drop `drops/claude/claude_n_reach-payload-image_20261217.json`: 8 fill records, 0 new (chk_drop: 8 merge, 0 conflicts).

### Result
- Worklist L0 79 -> expected 71 (target <= 60 not reached). Pictures only: Daihen FD-VC4, VC4L, B26, V280L, V400L, V600, V700 from daihen-robot.com (the maker's own English site; reach and payload already filled, so each should reach L1), and Rokae xMate ER7 Pro (series banner, `doubt:image`).
- No reach or payload value filed.

### Not published / not found (do not search again)
- Chaifu MIMETIC / BIOTIC pages: per-model pictures only for other models (SF20, SF30, SF50, SF80, SF120, SF125, SF210); none for ARC25-183-6 or SF300-K3100.
- Hiwin RA605-710-GB, RA610-1869/1672/1355-GA: hiwin.com sitemap lists only the new GC series (RA605-GC, RA610-GC, RA610-1355-GC).
- Realman RM75-6F: the maker's picture sits under /prop/, robots-disallowed; not fetched.
- RobotAnno EA63/EA66/EA612 pages (correct URLs end in .html): only a decorative graphic and a 12000 px spec screenshot, no product picture.
- Hello Robot: hello-robot.com/learn and /faq now 404; Stretch 3 reach and payload not in search summaries.
- Estun ER6-1600: only a DirectIndustry listing (blocked), no maker page.

### Slow spots
- hiwin.com Crawl-delay 10; Rokae Crawl-delay 300 (slip: I fetched its page and four images within about 5 s before reading robots.txt; nothing further fetched from it).

### Blockers
| site | why | unblock |
|---|---|---|
| hiwin.com | Cloudflare challenge after first fetch | workstation browser |
| anninrobotics.com | Vercel checkpoint 429 | workstation browser |
| wlkata.com | 429 first request | workstation browser |
| efort.com, annin.io | DNS | none |
No LOGIN items.

### Proposals
1. Most remaining L0 records (Hiwonder, Yahboom, Waveshare, unbranded, Siasun, Estun, Inovance) need the workstation browser or a maker manual; stop sending them to cloud briefs.
2. Read robots.txt before the first fetch of any new host (pg.py could do it itself and print Crawl-delay).

## arms mass-repeat (space `mass-repeat`)

Who: Claude sub-agent (claude-sonnet-5-5). Drop `drops/claude/claude_n_mass-repeat_20261217.json`: 51 fill records, 0 new
(chk_drop: 51 merge, 0 new, 0 conflicts, 0 hard problems).

### Result
- Target: arms L1 161 -> L2 up by 40+. Filed: 51 records with `mass_kg`, 7 of them also `repeatability_mm`. Records that become
  complete (nothing else missing): 44 Topstar (repeatability was already filed) + 6 Kawasaki + 1 Efort = 51, so L2 should rise by about 51 (not rebuilt; the library agent builds).
- Topstar (44): the product page on topstarltd.com links a product-data PDF (the "资料下载" block) that prints "Robot Weight";
  the earlier note "mass only in the downloadable 产品资料" was right and the download is public. Each PDF holds two models.
  topstarltd.com robots.txt has Crawl-delay 15: the crawl took about 80 minutes for 44 pages and 44 PDFs.
- Kawasaki: BA013N, RS025S, BXP110S (per-model Standard Specifications PDFs on kawasakirobotics.com/uploads, mass and ISO 9283
  repeatability); MXP710L (mass 2,750 kg, repeatability 0.08) and MC004N (25 kg) from the Lineup EN 2024-07 flyer; BA006N 150 kg
  from the BA/RA catalogue. BA013N sheet says 260 kg, the 2024 flyer 265 kg: sheet filed.
- Efort ER10-1600 (185 kg, 0.05 mm) from the ENCY aggregator, flagged `aggregator_source`.

### Not published / not found (do not search again)
- Comau S-30: Compact Catalogue 2025 does not list the S-30 (S-13, S-18 only); the model page prints no repeatability.
- JAKA S5 / Mini 2: JAKA product catalogue (shopify cdn PDF) covers Zu 3/5/7/12/18 and MiniCab, not S5 or Mini 2; Zu 5 is not the S5.
- Kinova Gen3 lite: datasheet prints weight 5.4 kg, no repeatability. Galaxea A1X: official guide has no A1X page; repeatability only from resellers.
- Yaskawa NHC10: no page; yaskawa.eu.com has NHC12 only. Addverb Syncro: product page prints no numbers.
- HEBI A-2580-06 datasheet: weight only, no repeatability (assume none for the whole range).
- Kawasaki BXP210L, KJ264, KJ314, RS010N, CP300L mass: flyer columns are merged (fewer mass values than models), not paired; RS010N and CP300L are not in the 2024-07 flyer.
- ENCY: no STEP SR8/SA12/SR20/SP120/SP180 pages; Efort ER35-1900F, ER50P/ER50-1900F etc. do not match ENCY reaches.
- Hello Robot docs (llms-full.txt), OpenArm docs front page, TIAGo page, Trossen interbotix specifications page: no mass or repeatability.
- Estun UNO-220-3100-HR: only ER220-3100 (different name) has a weight.

### Slow spots
- Topstar crawl delay: 15 s per request and a slow host; the run was interrupted once (a page fetch failed) and resumed.
- PDF text extraction with pypdf layout mode; the six-axis sheets use a different label from the SCARA sheets, and one sheet mixes both
  (assigned by label type, not column order).

### Blockers
| site | why | unblock |
|---|---|---|
| borunte.net | 403 on first request | workstation browser |
| KukaRoboticsUK.madeinthemidlands.com | 403 (KUKA RobotRange PDF) | none |
| i2rt.com | 429 on first request | wait, retry another night |
| robotics.kawasaki.com | connection timeout on R-Series PDF | retry later |
| en.estun.com | 502 twice | retry later |
No LOGIN items.

### Proposals
1. Keep the Topstar crawl as a one-off: it needs 15 s per request. Re-run only when Topstar adds models.
2. Add a Kawasaki per-model spec URL pattern list to the vendor file (kawasakirobotics.com/uploads/sites/2/YYYY/MM/<MODEL>-A-E.pdf is public; the web search surfaces the exact URLs).
3. A shared PDF text helper (pypdf layout mode needs the `cryptography` package for AES PDFs) in `common/tools/`.
