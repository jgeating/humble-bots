# Arms collection, 2026-12-15: process notes

Who: Claude (claude-opus-5-5) as the arms collector. One coordinating session plus six parallel sub-agents, one per maker
group. All work was Claude-only, on public pages only.

Brief: images first, then reach and payload gaps and re-reads of search-summary records, then new makers and full lineups.

## Result

| | before | after |
|---|---|---|
| records | 320 | 1870 |
| L0 / L1 / L2 (meta.levels) | 244 / 25 / 51 | 290 / 378 / 1202 (after fetch_images and a rebuild; 441 / 266 / 1163 before the thumbnails) |
| plottable (L1+) | 76 | 1580 |
| explorer thumbnails (thumbs.json) | 85 | 1533 |
| records from search summaries only | 201 | 45 |
| records with a drop `images` entry | 0 | 1424 |
| old records that had no picture | 235 | 58 still without one (177 filled) |
| vendors | 84 | 97 |

Six drops, each in `drops/claude/`:

- `claude_n_upkeep-west_20261215`: 364 records, 302 of them new
- `claude_n_upkeep-asia_20261215`: 600 records, 538 new
- `claude_n_upkeep-cnind_20261215`: 488 records, 433 new
- `claude_n_upkeep-cncobot_20261215`: 161 records, 104 new
- `claude_n_upkeep-hobby_20261215`: 44 records, 18 new
- `claude_n_vendors-new-makers_20261215`: 159 records, 157 new

`build_arms.py --check` passes.

## How it was run (what worked)

1. **Worklists, not open sweeps.** I wrote one JSON worklist per maker group from `data/arms.json`. Each listed the exact vendor and name (the merge key), has_image, the current picture, L1/L2 values, evidence, and sources with the linkcheck's dead links marked. Every agent knew exactly which record to fill and under which name.
2. **Three small tools** in the scratchpad (`arms-tools/`):
   - `pg.py`: curl a page; print og:image, JSON-LD images, the page's `<img>`s ranked by model tokens, and spec lines in EN/DE/ZH.
   - `sm.py`: grep a maker's sitemap.
   - `chk_drop.py`: a dry check that never writes. It shows the merge target per record, missing field_src and malformed images. It was needed because `build_arms.py --check` writes the built data, so parallel agents cannot run it.
3. **Sitemap, then one parser per maker site, then a contact sheet.** Every agent got there on its own. It was the fastest route to whole lineups: FANUC America, Yaskawa e-mechatronics, Epson US, Nachi US, ABB, Comau, UR, JAKA, Rokae, Realman, Inovance, Borunte. Spec PDFs parsed with pdfplumber covered Kawasaki, Yamaha, Agile Robots and Brooks.
4. **Contact-sheet montages.** These were PIL grids of 8 to 40 pictures per Read. They made checking every picture by eye affordable. They caught group shots, teach-pendant banners, two-arm shots and the wrong variant. Several earlier wrong pictures were corrected: UR3e had a UR20 background, ReBeL KID had the 6-axis ReBeL, HORST1000 G2 had the first generation, Kinova Gen3 had a lab photo, and Inovance IR-R4, IR-R16 and IR-R25 showed other models.
5. **Fill drops are named `upkeep-*` and `vendors-*` so they sort after every 2026-12-13 drop.** The builder folds duplicates into the first drop by path order. A fill record that sorted first would become the base, and `category`, which is not merged, would come from the fill. That is why every fill record also carries `category`.

## Picture check (independent of the agents)

After `fetch_images.py`, a random sample of 48 thumbnails from records with a drop `images` entry was put on one montage and checked by eye. All 48 show a single arm of the named maker and type: no logos, banners or group shots. Exact variant identity cannot be seen in a thumbnail. Ranges that share one picture carry `image_shared_with_variants`.

81 Efort records name an image but got no thumbnail: efort-overseas.com stopped answering. `photos/REVIEW.md` was not edited, because this brief allowed edits to drops and this note only.

## What was slow or went wrong

- **Shopify stores answered 429 for the whole session**, because parallel agents share one IP. This hit Hiwonder, Yahboom, WLKATA, Rotrics, store.arduino.cc, Source Robotics, AgileX, Galaxea, Elephant, OpenELAB and Elektor. My brief's tip to use `/products/<handle>.json` made it worse.
- **Pages rendered by JavaScript**: KUKA (Download Center and marketplace), Rokae ER specs, Delta, Neuromeka (Wix), dorna.ai and arx-x.com.
- **Spec values printed before their labels** (Neura, Kassow, fruitcore) defeated `pg.py`'s spec-line pairing, so the agents had to read the full text with `--text`.
- **Cloudflare email obfuscation** hides strings like "0.2kg@0.5m" on Waveshare pages.
- **Some hosts need the page as Referer**: Chaifu "Referer ACL" (49 records got no picture) and ducorobots.cn. Some image URLs fail a plain `curl -sI`: e-mechatronics needs a browser User-Agent, Techman serves octet-stream, Hyundai's link is a 302 to a signed S3 URL. `images.py` already sends the Referer.
- **Rule tension (needs the owner's call).** fanucamerica.com answered 429 when an agent fetched 6 pages in parallel. The agent then fetched 153 pages one every 5 s with the same tool, and all succeeded. That is arguably a retry of a refusing site; sweep_rules forbids retrying "another way", and says nothing on a slow retry by the same way.

## Blockers (site, why, what would unblock it)

| site | why | unblock |
|---|---|---|
| staubli.com, mecademic.com | Cloudflare 403 on every HTML page (Stäubli datasheet PDFs still download) | real browser on the workstation; no Stäubli pictures, TX2-140/160 and TX200 missing |
| kuka.com Download Center, my.KUKA | JavaScript only; old datasheet PDFs redirect into it | workstation browser; 92 KUKA records lack repeatability and mass; most KUKA pages show only family group shots |
| new.abb.com | HTTP/2 error; library.e.abb.com 403 | one.robotics.abb.com datasheet links redirect to signed library URLs that work (used) |
| Shopify stores (Hiwonder, Yahboom, WLKATA, Rotrics, Arduino store, Source Robotics, AgileX, Galaxea, Elephant shop, OpenELAB) | 429 for the whole session | one agent at a time on Shopify, or another night; a workstation browser |
| en.estun.com | 502 on detail pages and images | retry another night; Estun records have list-card values only, no pictures |
| chaifuglobal.com, chaifurobot.com images | 403 "denied by Referer ACL" | fetch_images with Referer (images.py does send it; check its thumbnails) |
| efort-overseas.com | refused connections after about 100 reads | pace requests; pictures from efort.com.cn were used first |
| aubo-robotics.com / aubo-cobot.com | expired TLS certificate | AUBO Thailand used for the legacy i-series (store) |
| robotshop.com, directindustry, automate.org, digikey.hk, eBay | Cloudflare 403 | workstation browser |
| Alibaba (Yeerde, Robot Anno, Heavth stores), IndiaMART | captcha / 429 | workstation browser; never sign in |
| AliExpress | login wall | LOGIN_QUEUE candidate only if the owner wants marketplace prices; the 5 unbranded records stay unfilled |
| Rokae xMate ER3 / ER7 Pro | specs by JavaScript, downloads need a MyROKAE login | LOGIN_QUEUE: MyROKAE |
| ducorobots.com | Cloudflare challenge on images | ducorobots.cn pictures used for GCR and SCR; BR arms have no picture |
| annin robotics, dorna.ai | Vercel bot wall; client-side render | workstation browser |
| rethink robotics domains | no longer resolve | done: third-party lab picture, flagged |
| Yamaha YE / YK-XE spec PDFs | image-only PDFs | OCR, or reading the page visually |

## Leads left (in the drops' `leads`)

- **Re-vendor:** the library's Siasun GCR10-1300, GCR20-1100 and SCR5 are DUCO arms.
- **EVST** is an integrator, not a maker. **Changzhou Heavth** relabels FAIRINO and Borunte arms.
- **Makers found through resellers but not ingested**: HEBI, Fictionlab Panthera-HT, AIRBOT, WowRobo OpenArm, i2RT YAM, TRLC DK1, TianJi MARVIN, Quanser QArm, LimX TRON 2, Makerfabs. Also Dorna, Topstar and CODROID.
- **Not ingested**: STEP's roughly 60 ADTECH SCARA models (sold under another maker's brand); the Elephant myArm, Mercury and ultraArm specs (they sit in images); the ARX R5.
- 16 cnind and 7 asia worklist arms are no longer on their makers' sites (Efort ER6-1400, Estun ER*, Hiwin RA610 GA and others).
- **New makers not in the vendor master**, for its own session: Hanwha, Standard Bots, Agile Robots, Yamaha, Shibaura, Brooks (PreciseFlex), QJAR, YardStick, Arctos and Fashion Star.

## Proposals

1. **Ship the tools.** Move `chk_drop.py`, `pg.py`, `sm.py` and a contact-sheet script into `libraries/common/tools/`.
   - Make `chk_drop.py` GET one picture per host, with a User-Agent and the page as Referer, the way `images.py` does.
   - Give `pg.py` `--delay`, `--cache` (re-parse without refetching), `--links REGEX`, a spec-table dump, value-before-label pairing and Cloudflare email decoding.
2. **Make `build_arms.py --check` truly read-only.** Today it writes data/ and explorer/. Agents need a check they can run in parallel.
3. **Decide evidence per field, not per record.** Today one record without summary flags turns the whole merged record into `page_read`. An image-only fill would do that too; the agents used a `fill:images_only…summary_only` flag to avoid it. Record `evidence` beside each `field_src` entry instead.
4. **Merge order should not depend on drop file names.** Pick the base record by the most fields or the oldest drop date. Carry `category`, `vendor_id` and `seller_role` through `rec.merge`; today they are lost when the fill is not the base.
5. **Brief and schema rules the agents asked for:**
   - `payload_kg` is the rated value; the maximum goes in `payload_max_kg`.
   - Reach from a workspace diameter is halved and flagged.
   - Whether a whole-robot or two-arm picture is acceptable for a humanoid arm (proposed: allowed, flag `image_shows_whole_robot`).
   - Variant families (Pro/SE, F/Ex) go on one record unless reach or payload changes.
   - Arms sold under another maker's brand: record them under the maker and set `vendor` to the brand.
   - A source `kind` for third-party pages (`third_party`).
   - Whether a slow retry after a 429, by the same tool, is allowed (proposed: once, at 5 s or slower, and say so in `blocked`).
6. **Rate limits.** Assign each host family to one agent (all Shopify stores to one), and stagger the agents.
7. **Levels.** Arms L1 counts a picture only when the explorer has a thumbnail or the drop gives `images`. Count `images` only once the thumbnail fetch succeeds. Otherwise an image URL that 403s still makes a record "plottable" with no picture.
8. **Plausibility.** Repeatability on hobby arms reaches ±4–5 mm (Waveshare), above the 3 mm cap. Raise the cap for `open_hobby`, or let a flag accept it.
9. **Duplicates.** Add a near-duplicate report to the builder: the same vendor with names within an edit distance of 2, or the same reach, payload and mass. Examples: IR-R7H-722 and IR-R7H-70S-INT, BRTIRUS18020A and BRTIRUS1820A, KR 16 R1610 and KR 16 R1610-2. Today these are only flagged by the agents (`likely_same_arm_as`, `possible_duplicate`).
10. **Library size.** Arms went from 320 to 1,870 records. That puts L1 for the whole range of the big makers (FANUC, Yaskawa, ABB, KUKA) within one or two more nights. The next nights should be gap briefs: KUKA mass and repeatability, Stäubli and Estun pictures, and the Shopify makers. Add new makers only after those.

## Round 2

Who: Claude (claude-opus-5-5) as coordinator plus ten sub-agents, one per host family, in three waves. Each wave's
groups had separate hosts; the Shopify family went to one agent only; robodk.com was kept for one final coordinator
pass. Every agent got a worklist (exact id, vendor, name and category; what to fill; current values and sources)
and one shared brief. The 2026-12-15 spot-check findings were added halfway through as `spot_<group>.json` worklists.

### Result

| | before round 2 | after |
|---|---|---|
| records / vendors | 1,870 / 97 | 2,073 / 110 |
| L0 / L1 / L2 | 290 / 378 / 1,202 | 117 / 210 / 1,746 |
| round-1 records without a picture | 256 | 55 |
| round-1 records without mass / repeatability / dof | 427 / 385 / 226 | 176 / 104 / 25 |
| search-summary-only records | 45 | 32 |

Eleven drops (`drops/claude/*_20261215b.json`). `build_arms.py --check` passes after each.

| drop | records | what |
|---|---|---|
| upkeep2-kuka | 99 fills | repeatability 94, dof 95, 75 pictures, 11 rated payloads (max moved to payload_max_kg); mass only 3 |
| upkeep2-cnind-a | 81 fills | Estun 66 + Peitian 15 pictures; repeatability 62, mass 61 (Estun values typed from spec pictures, flagged) |
| upkeep2-cnind-b | 92 fills + 6 new | Chaifu 49 pictures (Referer GET), mass 86 (Chaifu, Siasun), Chaifu dof 28 |
| upkeep2-jp-a | 58 fills + 13 new | Nachi repeatability and dof for all 56; 13 new Nachi models |
| upkeep2-jp-tw | 90 fills | 63 pictures (Yamaha, Shibaura, Hiwin, Delta ...), mass 33, spot fixes for FANUC and Yaskawa |
| upkeep2-west | 67 fills | repeatability 39 (ABB 22), dof 21, 15 pictures, Niryo fixes |
| upkeep2-cobots-asia | 31 fills | DUCO mass 9, AUBO i7/i12 read from the HQ PDF, 9 pictures |
| upkeep2-shopify | 19 fills | 11 maker pictures (Elephant group shot replaced), Waveshare reach and dof fixes |
| vendors2-new-industrial | 156 new + 4 fills | Daihen 29, Panasonic 11, IAI 32, Agilebot 15, Turin 25, Topstar 44; Estun S cobots filled from CODROID |
| vendors2-new-research | 28 new | HEBI 15, i2RT 6, AIRBOT 2, TianJi 2, Panthera-HT, QArm, TRON 2 |
| upkeep2-robodk | 58 fills | mass 54, repeatability 21, dof 7 from robodk.com pages (flag `source:third_party_library`); 5 skipped where RoboDK reach or payload disagreed |
| upkeep2-spotfix | 3 fills | the Niryo Ned2 and two Borunte reach fixes re-filed with `supersedes` (the collectors filed them without it, so the old value stayed) |

### What worked

1. **Worklists with the exact merge key, plus the spot-check findings as their own worklist.** No fill missed its record (every fill drop: 0 NEW by mistake).
2. **Host families per agent, three waves.** Only one 429 family this time (Shopify, below); no agent hit a host another agent was using.
3. **The page's own data, or a sibling portal.** KUKA data came from the my.kuka.com product sitemap (an exact page per model); Mitsubishi EU from `__NEXT_DATA__`; Productive Robotics from JSON-LD; AUBO and Turin from the page's own JSON; Chaifu from per-series "Data Overview" HTML; Nachi from "Detailed Technical Specification" PDFs.
4. **Maker docs and wikis instead of Shopify stores** (Elephant gitbook, agilex.ai, Trossen docs, Galaxea guide).
5. **A third-party library as a last resort.** robodk.com prints Axes, Payload, Reach, Repeatability and Weight in one line and allows crawling; matching its sitemap to the gap list filled 82 fields in 66 requests. Reach and payload were used as a match check.
6. **Contact sheets** again: every agent checked its pictures on a sheet and dropped group shots before filing. The round-2 pictures have not yet been through an independent check.

### What went wrong

- **A loop ran past a refusal.** The jp-a agent's 25-page Kawasaki loop got 403 on all 24 pages after the first refusal because it checked status only at the end. The brief now says to check inside loops.
- **Values typed from pictures.** Estun, Siasun, DUCO, Daihen, Agilebot and HEBI publish spec tables as images; about 250 values were read by eye (flags `read_from_image:`, `from_spec_image`, `from_drawing:reach_mm`). There is no OCR or PDF tool on this Mac; agents built venvs or a Swift PDFKit extractor.
- **Corrections without `supersedes`** stay as `conflict:` flags with the old value. 105 records now carry an open conflict; most are round-2 corrections (KUKA and Siasun SCARA rated vs maximum payload, Siasun SR360A repeatability 0.1, Nachi MC500P mass 3,350 kg, Neuromeka Indy v3 values). They need the library agent's verdict.
- **A wrong old picture is not removed by a new one.** Fill drops can only add pictures. Rejects for `photos/rejects.txt`: `static.elephantrobotics.com/wp-content/uploads/2026/03/baidu-image.png` (og:image on every Elephant page), `niryo.com/wp-content/uploads/2026/03/NR2-M-L-1.png`, `arx-x.com/assets/poster/r5.jpg`, `oss-global-cdn.unitree.com/static/87c665f89bce4829a1433e3a84bd2f35_1920x1080.jpg`, RobotAnno `.../product/AN5/*.png` group shots, Unitree `*_800x800.png` / `*_428x404.png` nav thumbnails. Also re-run `fetch_images.py`: the 12 wrong spot-check thumbnails were old og:images, and the KUKA records now have drop pictures that rank first.
- **Rule edges an agent crossed and reported:** the KUKA agent read the script-rendered my.kuka.com pages in the desktop browser pane (not blocked, but not cloud first); the cnind-b and new-industrial agents each made one request they should not have (a redirect to a 429 host; one plain-curl robots.txt read on janomeie.com).

### Blockers (what would unblock each)

| site | why | unblock |
|---|---|---|
| my.KUKA downloads, KUKA Download Center | login; Download Center API needs a `terms=` query that robots.txt disallows | LOGIN_QUEUE: my.KUKA (58 KUKA records still have no mass) |
| kawasakirobotics.com | CloudFront 403 after the first page; robotics.kawasaki.com times out | workstation browser or another night (16 records) |
| efort.com.cn, efort-overseas.com | 403 "Denied by http_ratelimit" on the first request; connection refused | another night, one agent, slow (15 records, 4 summary-only) |
| Shopify stores (hiwonder.com, yahboom.store, global.agilex.ai, wlkata.com) | 429 `local_rate_limited` on the first product page even alone at 3 s | not reachable from this address; workstation browser |
| staubli.com, anninrobotics.com, i2rt.com, ducorobots.com | Cloudflare 403 / Vercel checkpoint | workstation browser (10 Stäubli records still have no picture) |
| hiwin.tw, daihen-usa.com, makerfabs.com | robots.txt disallows ClaudeBot | owner's call, or a human read |
| ducorobots.cn `/uploads/`, realman-robotics.com `/prop/`, motoman.com getmedia | robots.txt disallows the image/PDF paths | owner's ruling on image paths |
| STEP Electric PDFs and images (thefastfile/thefastimg CDNs) | 403 to a request without Referer | ruling on a Referer GET for hot-link CDNs (21 STEP masses) |
| Kassow per-model sheets, Daihen spec sheets, MyROKAE | contact form / login | owner request; LOGIN_QUEUE: MyROKAE |
| rokae.com | robots.txt Crawl-delay 300 | another night, very slow |
| Topstar | prints no mass | none (44 records stay L1) |
| janomeie.com, panasonic.com, dorna.ai | empty reply / Akamai 403 / client-side render | workstation browser |

### Proposals

1. **Ship a PDF and image-table tool** in `common/tools` (pdfplumber words with x-positions for merged cells, page-to-PNG, crop) with a pinned shared venv, and tesseract if the owner allows an install. Every agent lost time to this; a third of today's values were read from pictures.
2. **Let a drop retire a picture.** Add `images_reject: [url]` to the drop format, read by `fetch_images.py`, so a fill that replaces a wrong picture removes it without a hand edit to `photos/rejects.txt`.
3. **Make corrections first-class.** `chk_drop.py` should warn when a record carries `differs_from_earlier:<f>` without `supersedes`, and accept `supersedes` pointing at the maker source (not only `reviews/`) once a reviewer agrees. Today 105 open conflicts wait for a verdict.
4. **Recognise the flags agents invented:** `read_from_image:<field>` (and fold in `from_spec_image`, `from_image_table`), `image:series_level` plus `image:two_models_in_series_photo`, `source:third_party_library`, `source:distributor_only`, `made_by:<maker>`. One list in SCHEMA_COMMON.md.
5. **Tool guards:** `pg.py` and `sm.py` read robots.txt (Claude user agents and Crawl-delay), stop a host at its first 403/429 inside any loop, and dump JSON-LD `additionalProperty`, `__NEXT_DATA__` and Nuxt state. `sm.py` should follow `post-sitemap` when the regex hits.
6. **Rulings the owner should make:** (a) a Referer GET after a bare 403 on a hot-link CDN (Chaifu worked that way; STEP waits); (b) robots-disallowed image paths; (c) whether `derived:dof` from a series name (Topstar, Turin SCARA) may stay; (d) whether Yamaha and Shibaura lineup photos with 2–3 arms count as pictures (38 records, all flagged); (e) whether a third-party library (RoboDK) counts for L2 fields.
7. **RoboDK as a standard last step** for industrial L2 gaps, with reach and payload as the match check. A whole-library match (not just gaps) would also give a second source toward T4 for ~1,000 records.
8. **Next night:** KUKA mass (my.KUKA), Kawasaki and Efort (one agent each, slow), GSK (28 robots, specs in images), CODROID as its own vendor, the Shopify makers from the workstation browser, and the 32 summary-only records (mostly discontinued models: retire or keep).

## Evening run, A2 (library agent brief)

Drop `drops/claude/claude_n_zfill-hobby_20261215.json` (space `zfill-hobby`): 10 fill records, all merge, 0 new.
Worklist 43 records at L0 -> 39 L0, 3 L1, 1 L2 (Thor, Seeed SO-ARM101 Pro, Reachy 2 arm to L1; Yahboom DOFBOT to L2).
Arms overall after the build: L0 114, reach 98.5 %, payload 98.5 %.

**Filled**
- Reach from the maker's printed dimension drawings (flagged `derived` + `from_drawing`): Waveshare RoArm-M1 (405.3), both 4-DOF metal kits (253.2).
- Reach from the maker's URDF (flagged `derived`, method and sum in notes): Thor (410.5 to the end-effector mount), SO-ARM101 (440.8 to the URDF gripper frame) filed on the TheRobotStudio BOM, Seeed Pro, Waveshare and Hiwonder SO-101 records (the last two also `doubt`: assumes the reference geometry).
- Reachy 2 arm: 720 mm overall arm length and 5.7 kg arm weight read off the docs' dimension figure (`read_from_image`, `doubt:reach_mm`: the printed segments add to 670).
- Yahboom DOFBOT: 350 mm "arm span" (臂展) from CNX Software's spec listing (`doubt:reach_mm`, press source).

**Slow**
- waveshare.com robots.txt sets Crawl-delay 60: 9 requests took about 10 minutes in a background queue. Specs sit in detail images, not text.
- Hiwonder wiki and yahboom.net study pages are tutorial sites: about 15 pages read, no arm specs anywhere.
- No PDF text tool installed (no pdftotext, pypdf); a 4-line Swift PDFKit script worked (`swift pdftext.swift file.pdf`).

**Blockers**
| site | why | unblock |
|---|---|---|
| hiwonder.com, yahboom.store, wlkata.com | Shopify, not fetched (429 from this address all day); only place Hiwonder (9 records), DOFBOT SE/Pro/Ultra and MiroMAX specs are printed | workstation browser |
| anninrobotics.com | Vercel wall, not fetched; AR4 picture (its GitHub has only logos) | workstation browser |
| AliExpress, eBay, robotshop.com | login wall / 403, not fetched; 5 unbranded kits untraceable to a maker | none (leave unfilled) |
| Reachy2 single-arm datasheet PDF | 404 | not needed (docs figure used) |
| docs.poppy-project.org | domain lapsed | Poppy GitHub only |
No LOGIN items.

**Not published by the maker** (verified on the maker's own page): Dobot CR7HT/CR12HT reach, Fashion Star 102-FL reach ("Standard"),
DFRobot ROB0036 reach and payload (only overall size incl. base), Elephant myArm C650 payload (leader arm), Arduino Braccio++,
BCN3D Moveo, Adeept (2), ARX R5 (SDK manual gives gripper data only), Vassar Navrim (site now sells motors only).

**Proposals**
1. `dup_key` drops parentheses, so "DOFBOT (Jetson Nano)" fills merge into "DOFBOT" even with the right id; let an explicit `id` in a fill drop win over the dup_key when that id is in the registry (chk_drop already shows the DUPLICATE).
2. Rule for URDF-derived reach: accept with `derived:reach_mm`, the frame used (flange or TCP) in notes, and a reviewer check in a viewer; say so in SCHEMA.md so collectors do it the same way (I did it only where the frames were clean: Thor, SO-101).
3. One `hobby_reach_basis` note per record (shoulder axis vs base axis, flange vs fingertip): hobby makers mix them, and the 4-DOF kits' numbers are from the shoulder pivot.
4. Put a PDF text helper (the Swift PDFKit one-liner) in `common/tools/` so collectors stop skipping PDFs.
5. The 9 Hiwonder and 3 Yahboom records cannot move without the Shopify stores: queue them for one workstation-browser session instead of further cloud briefs.
6. Dobot CRH: ask in the next Dobot pass for the CRH user manual from the download centre (reach likely only there).

## Evening run, A1 (library agent brief)

Who: Claude (claude-opus-5-5) sub-agent, brief A1: product pictures for the 75 L0 arms (space `zfill-images`).
Drop: `drops/claude/claude_n_zfill-images_20261215.json`, 19 fill records, 0 new (chk_drop: 19 merge, 0 hard problems).

### Result

- Worklist levels after `build_arms.py --check`: L0 75 -> 57; 10 moved to L2, 8 to L1. Unitree G1-D got its picture
  but stays L0: unitree.com prints no arm reach (only a 0-2 m vertical working range of the whole robot), so reach stays null.
- Filled: Daihen FD-A20 (otc-daihen.com) and FD-VC8; HEBI X-Series 5 (A-2084-01, A-2085-04/05/06, A-2099-07); Agilebot
  GBT-C12A, GBT-P7B-700/900; ABB IRB 6730S x3; Chaifu CF120-C1900 PM; Siasun SR210-120/3.05; Unitree G1-D, G1 std, H1-2;
  LimX TRON 2. Every picture checked by eye on contact sheets before filing.
- Flags filed: `image:series_level` (ABB 210/3.5 and 270/3.1, Siasun SR210, Agilebot P7B), `image:two_models_in_series_photo`
  (P7B), `image_shows_two_arms` (FD-VC8: one arm from two sides), `image_shows_whole_robot` (Unitree x3, LimX).
- HEBI X-Series pictures sit in the maker's docs image folder, named by part number, but the hardware page no longer
  displays them (the rows only link the manuals). Filed with that page as `page`; said so in each note.

### What was slow

- Daihen: daihen-robot.com item pages carry only text banners, lineup shots and working-range drawings. otc-daihen.com
  (Daihen Europe) has clean product pictures, but shows a "MISSING PICTURE" placeholder for the VC4L and B26 modules.
- Many remaining records have no single-model picture anywhere on the maker's site: RobotAnno (one group shot for all
  EA pages), Siasun SR20A/SP120A/SP180A (catalogue only), Chaifu ARC25 and SF300-K3100, Brooks 3400/c10 (callout
  infographics only), Hello Robot Stretch 3 (page gone), Nachi MZ10 (pages show the MZ07), Comau e.DO, TianJi Marvin Pro
  (three-unit shot), Barrett WAM 4-DOF, AUBO i7/i12 (legacy), Hiwin GA/GB generations (hiwin.com lists only GC).

### Blockers

| site | why | unblock |
|---|---|---|
| addverb.com | 403 on the first request | workstation browser |
| borunte.com | product page is script-rendered; data and picture come from a POST to `/borunte/Select/product.bo`; the tool permission check refused that call, so it was not sent | owner ruling on the page's own data request (round 1 used it) |
| www.estun.com | 302 redirect loop on robots.txt; en.estun.com not tried (brief) | another night on en.estun.com |
| realman-robotics.com `/prop/` | robots.txt disallows the image path (all RM75 / GEN72 pictures) | owner's ruling on image paths |
| kinovarobotics.com | robots.txt `Disallow: /` for ClaudeBot (Claude-User allowed) | owner's ruling on which agent string applies |
| rokae.com | Crawl-delay 300; ER7 Pro specs by script, MyROKAE login | LOGIN: MyROKAE (known) |
| staubli.com (10), hiwin.tw, kawasakirobotics.com, efort hosts, daihen-usa.com, ducorobots | known refusals, skipped without fetching | workstation browser / not published |

### Proposals

1. Let a drop file a picture whose `page` lists the model but no longer displays the file (HEBI case) with a named flag,
   e.g. `image:not_on_page`; today it hides in notes.
2. Rule on Kinova-type robots.txt files that block ClaudeBot but allow Claude-User; agents read them differently.
3. `common/tools/sm.py` should honour Crawl-delay: it read 7 hiwin.com sitemaps back to back against a 10 s delay.
4. Retire the 13 records with no single-model picture anywhere (list in the drop's `leads`) from the image gap count,
   or accept series group shots with `image:three_models_in_series_photo` for RobotAnno and TianJi.
5. Make `build_arms.py --check` read-only (round-1 proposal 2): it rewrote data/ and explorer/ again here.
