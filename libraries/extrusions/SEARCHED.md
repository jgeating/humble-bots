# What has been searched for closed aluminium profiles

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

7 drops · 9 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| aliexpress-makers | not searched | 0 | – | – | 0 | 0 | 0 | – |
| pneumatic-oem | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 3 | 7 | 23 | no |
| metals-shops | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 9 | 2 | 0 | no |
| extrusion-catalogs | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 8 | 1 | 0 | no |
| custom-extruders | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 6 | 2 | 6 | no |
| pneumatic-tube-cn | searched | 3 | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) | 2026-12-14 | 93 | 9 | 207 | no |
| pneumatic-tube-eu | searched | 2 | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) | 2026-12-14 | 20 | 8 | 60 | no |
| aliexpress | searched | 2 | claude-subagent (claude-opus-5-5) | 2026-12-14 | 40 | 33 | 1 | no |
| marketplaces | searched | 2 | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) | 2026-12-14 | 42 | 7 | 25 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |
| cn-1688 | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

aliexpress-makers

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| (no maker named in AliExpress results) | 2026-12-14 | 1 | no_site | – | nothing | claude-subagent (claude-opus-5-5) |
| Foshan Sinogar Aluminium Co., Ltd. | 2026-12-14 | 0 | partial | sedinoaluminium.com | per-metre list prices (USD 3.5-80/m, MOQ 1-2 m), section photos | claude-subagent (claude-opus-5-5) |
| Ningbo Xinchao Automatization Component Co., Ltd. (XCPC) | 2026-12-14 | 0 | partial | xcpcpneumatic.en.made-in-china.com | per-metre price ranges, MOQ 10 m, photos | claude-subagent (claude-opus-5-5) |
| Omar srl | 2026-12-14 | 0 | done | omar-alluminio.it, omar-alluminio.it | 53 dimensioned section drawings (7 series), alloy, finish | claude-subagent (claude-opus-5-5) |
| Technomatic Group | 2026-12-14 | 0 | done | technomaticgroup.gr | bore, barrel OD, kg/m for 7 sizes | claude-subagent (claude-opus-5-5) |
| Yueqing Fangyuan Pneumatic Component Co., Ltd. (Autoair) | 2026-12-14 | 0 | done | aircylindertube.com | letter tables + series drawings for 21 tube series (134 sizes) | claude-subagent (claude-opus-5-5) |

6 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| alibaba.com | HTTP 410 to curl 2026-12-14, not retried | 2026-12-13, 2026-12-14 | 2 |
| aliexpress item pages | AliExpress item pages: not attempted (login wall per brief) | 2026-12-14 | 1 |
| aliexpress.com | (and wholesale-cylinder-barrel-1-meter-aluminum, wholesale-air-cylinder-profile-barrel-63mm): _____tmd_____/punish captcha redirect 2026-12- | 2026-12-14 | 1 |
| aliexpress.us | item pages 302-redirect to login.aliexpress.com/sync_cookie_read.htm -> login.aliexpress.us/sync_cookie_write.htm -> back to the item (cooki | 2026-12-13 | 1 |
| aluminium-warehouse.co.uk | curl connect failure (HTTP 000) 2026-12-13; not a refusal, not retried | 2026-12-13 | 1 |
| camozzi.com | HTTP 403 to curl | 2026-12-13 | 1 |
| directindustry.com | HTTP 403 Cloudflare challenge via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| drp.hydro.com | curl connect failure (HTTP 000, no response) 2026-12-13; not a site refusal, not retried | 2026-12-13 | 1 |
| eastaihydraulic.en.made-in-china.com | eastaihydraulic.en.made-in-china.com product pages mZPaSiGbJltI, VdgtenUxIHGL, uFPtLrgosiGz, VwzaOQUKhIfi: HTTP 404 from curl (listing remov | 2026-12-13 | 2 |
| ebay.com | HTTP 403 (eBay error page) via curl 2026-12-13, not retried | 2026-12-13 | 1 |
| ebay.de | HTTP 403 via curl 2026-12-13, not retried | 2026-12-13 | 1 |
| first attempt via webfetch (session netw | First attempt via WebFetch (session network, since allowed) failed ENOTFOUND for chalcoaluminum.com, hts-alu.com, eastaihydraulic.en.made-in | 2026-12-13 | 1 |
| first attempt, session network (since al | first attempt, session network (since allowed): pdf.directindustry.com: DNS failure, not in session allowlist | 2026-12-13 | 3 |
| gabrian.com | www.gabrian.com: ENOTFOUND 2026-12-13 | 2026-12-13 | 1 |
| get-it-made.co.uk | get-it-made.co.uk: ENOTFOUND 2026-12-13 | 2026-12-13 | 1 |
| globalsources.com | HTTP 403 via curl 2026-12-13, not retried | 2026-12-13 | 1 |
| hts-alu.com | HTTP 520 (Cloudflare 'error code: 520', origin error) on two plain curl GETs 2026-12-14; not a refusal, not retried another way; HTS section | 2026-12-14 | 1 |
| mecafluid.eu | HTTP 403 to curl | 2026-12-13 | 1 |
| metals4u.co.uk | HTTP 403 via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| metalsdepot.com | HTTP 403 Cloudflare 'Just a moment' challenge via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| old.hydro.com | curl connect failure (HTTP 000) 2026-12-13; not retried | 2026-12-13 | 1 |
| onlinemetals.com | HTTP 403 Cloudflare challenge via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| parker.com | HTTP 403 to curl | 2026-12-13 | 1 |
| pdf.directindustry.com | HTTP 403 to curl | 2026-12-13 | 2 |
| session network (since allowed) | session network (since allowed): www.mcmaster.com, www.metalsdepot.com, www.directindustry.com, us.misumi-ec.com, www.onlinemetals.com, drp. | 2026-12-13 | 1 |
| stuermer-machines.com | 404 (search hit, page gone) | 2026-12-13 | 1 |
| uk.rs-online.com | HTTP 403 via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| us.misumi-ec.com | HTTP 403 Akamai Access Denied via curl 2026-12-13; site refusal, not retried | 2026-12-13 | 1 |
| xcpc.com.cn | no connection (HTTP 000) 2026-12-14; guessed hosts, not a site refusal | 2026-12-14 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| ftp.festo.com | and Documentation/2014/EN/DNC_EN.PDF: curl exit 000 (TLS handshake fails, unknown CA via proxy, even with proxy CA bundle); not an HTTP refu | 2026-12-13 | 1 |

## How far each space went

### pneumatic-oem (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_pneumatic-oem_20261213**: 3 pages, 23 new records, saturated no. Only Chalco published section tables (outer, bore, corner hole d). No OEM (Festo, SMC, Airtac, Metal Work etc.) sells bare barrel or shows tube mass/price; Camozzi/Parker/Mecafluid/DirectIndustry 403, ftp.festo.com unreachable. No prices or mass found; Chalco is RFQ, MOQ 500 kg.
  Queries (7): ISO 15552 aluminium profile tube barrel price per metre · Festo DNC profile barrel dimensions corner hole datasheet · pneumatic cylinder profile tube ISO 15552 buy by the metre · ISO 15552 aluminium cylinder profile tube bore 32-63 per metre price buy · pneumatic cylinder barrel extrusion profile ISO 15552 section drawing weight kg/m · Festo DNC-40 barrel profile mass per metre drawing pdf · aluminum cylinder tube ISO 15552 DSBC supplier price per meter 6063 T5

### metals-shops (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_metals-shops_20261213**: 9 pages, 0 new records, saturated no. Web search worked, but WebFetch cannot resolve any shop host (Misumi, Metals Depot, directindustry, Bimba). No shop page read. Search found no per-metre shop listing of ISO 15552 barrel profile; Misumi corner holes appear only as an end-tapping alteration on plain tube. Second attempt 2026-12-13: hosts mcmaster, metalsdepot, onlinemetals, misumi (us), directindustry, drp.hydro.com all ENOTFOUND in WebFetch; still zero pages read. Curl pass 2026-12-13: McMaster 200 but JS-rendered shell, no data; Metals Depot, OnlineMetals, directindustry, Misumi US 403 (recorded blocked); Hydro PDF connect failure. Zero records. Curl sweep: Speedy Metals, alu-verkauf, McMaster (JS shell) read: only plain tube, no corner-bore closed profile; Metals Depot, OnlineMetals, Misumi US, Metals4U, RS 403; Aluminium Warehouse no connect. Honest zero yield; no shop sells ISO 15552 barrel profile by the metre in what was reachable.
  Queries (2): aluminium profile ISO 15552 cylinder tube extrusion bore 40 corner holes buy per metre · Misumi aluminum square pipe with corner holes extrusion hollow profile

### extrusion-catalogs (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_metals-shops_20261213**: 8 pages, 0 new records, saturated no. Not searched beyond one query; fetching blocked by network allowlist. Hydro/Alumil/Bonnell/Gutmann/item24 not attempted. Second attempt 2026-12-13: hosts mcmaster, metalsdepot, onlinemetals, misumi (us), directindustry, drp.hydro.com all ENOTFOUND in WebFetch; still zero pages read. Curl pass 2026-12-13: McMaster 200 but JS-rendered shell, no data; Metals Depot, OnlineMetals, directindustry, Misumi US 403 (recorded blocked); Hydro PDF connect failure. Zero records. Curl sweep: item24, Bosch Rexroth, Minitec, Alumil, Bonnell, Gutmann home/search pages fetched (200), no closed corner-hole section found (item24 only round D30 tubes and open T-slot); Hydro PDFs unreachable; directindustry 403. Zero yield.
  Queries (1): cylinder barrel profile aluminium extruded ISO 15552 tube cut to length shop price

### custom-extruders (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_marketplaces_20261213**: 6 pages, 6 new records, saturated no. Six suppliers stating MOQ/die/lead time recorded as kind other: Wellste, Gabrian, Get It Made, HLH Rapid, HTS, Chalco. US job extruders not reached.
  Queries (2): custom aluminum extrusion small run MOQ die cost lead time · aluminium extrusion die cost MOQ India

### pneumatic-tube-cn (searched)

- **2026-12-14 · claude-subagent (claude-opus-5-5) · claude_n_drawings_20261214**: 10 pages, 0 new records, saturated no. Section images for 63 existing profiles (61 with a drawing link newly filled), 6 CHF hole pitches filled. No supplier publishes DXF/STEP/IGES, and no drawing prints every dimension of the closed outline (all are letter-dimension schematics: no corner radii, slot or cavity geometry), so zero exact sections. HTS page HTTP 520. Gabrian, Get It Made and HLH records are custom-extrusion terms with no profile, so no section image applies (their stock photos were rejected 2026-12-13). Drawings also settle column legends: Chalco A = outer for all blog series; ACE B and CHF C = hole pitch; DNC_B table B contradicts its drawing; CP95 drawing shows no round corner holes; Chalco SI/SU S = lug-tip envelope; Wellste T = hole pitch.
  Queries (1): revisit of existing supplier pages for section images, CAD and dimensioned drawings: Chalco (blog + knowledge page), Wellste (page + catalog PDF), East Ai (Made-in-China), CNC Electric (TradeKey), HTS Alu, Gabrian, Get It Made, HLH Rapid
- **2026-12-14 · claude-subagent (claude-opus-5-5) · claude_n_new-extruders_20261214**: 75 pages, 141 new records, saturated no. New makers with own sites: Yueqing Fangyuan/Autoair (Wenzhou; 21 series tables + drawings), Foshan Sinogar (per-metre prices), XCPC Ningbo (MIC per-metre prices). Many MIC hits are custom extruders without tables (leads). Not saturated: VPC catalogue, other Yueqing/Ningbo kit makers and Chinese-language own sites remain.
  Queries (5): Ningbo pneumatic cylinder aluminium profile tube manufacturer SC SI DNC · 气缸型材 缸筒 铝型材 SI SC 规格表 · "cylinder tube" aluminium profile "kg/m" SI SC DNC table · "4-d1" cylinder tube aluminum profile table · MIC hot-china-products x17 terms
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_pneumatic-tube_20261213**: 8 pages, 66 new records, saturated no. Chalco, HTS Alu dimension tables ingested (no wall, mass or price); Eastai MIC page gives only USD 4.3/kg MOQ 1000 kg; Chinese-language queries and Alibaba not tried
  Queries (3): ISO 15552 cylinder tube price per meter made-in-china · Ningbo aluminum cylinder tube DNC SI manufacturer · indiamart pneumatic cylinder aluminium profile tube

### pneumatic-tube-eu (searched)

- **2026-12-14 · claude-subagent (claude-opus-5-5) · claude_n_new-extruders_20261214**: 20 pages, 60 new records, saturated no. Omar srl (Milan) 53 drawings across ISO 15552 square, mickey-mouse, tie-rod, short-stroke, ISO 21287 compact and Light series; Technomatic (GR) 7 rows with kg/m. Poland/Turkey searches found only complete cylinders.
  Queries (4): profil aluminiowy do siłowników pneumatycznych ISO 15552 · pnömatik silindir alüminyum profil boru ISO 15552 · pneumatic cylinder profile tube supplier Turkey profil boru · DIN 59705 / Omar alluminio
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_pneumatic-tube_20261213**: 0 pages, 0 new records, saturated no. search results were only complete cylinders (Festo, Tameson, eBay) and plain round tube; no EU seller of bare ISO 15552 barrel by the metre found
  Queries (4): Zylinderrohr ISO 15552 Meter kaufen · profile aluminium tube verin ISO 15552 · Profilrohr Ersatz DNC-40 · spare cylinder barrel ISO 15552 sold by length

### aliexpress (searched)

- **2026-12-14 · claude-subagent (claude-opus-5-5) · claude_n_new-extruders_20261214**: 10 pages, 0 new records, saturated no. No bare closed barrel profile on any page; captcha (punish) began after ~10 queries, so stopped and recorded blocked.
  Queries (10): cylinder kit aluminum tube · SC cylinder tube aluminum · DNC cylinder barrel profile · ISO15552 profile tube · compact cylinder tube profile · pneumatic cylinder kits · electric push rod aluminum profile housing · servo cylinder tube aluminum profile 60 · aluminum profile with four holes square tube · SI cylinder profile
- **2026-12-13 · claude-subagent (claude-opus-5-5) · claude_n_aliexpress_20261213**: 30 pages, 1 new records, saturated no. 22 AliExpress search pages (first page of 12 results each) and 8 web searches. AliExpress search returns complete cylinders, repair kits, round pipe and hoses; only one bare closed profile surfaced (electric-cylinder barrel profile 45/52/63/75, store not shown). No ISO 15552 / DNC / SI square barrel profile was listed bare on any page read. Item pages are unreachable (login cookie redirect loop), so sizes, per-size prices and stores could not be read; result pages 2+ not read. Not saturated: deeper result pages and item detail were not reachable/read.
  Queries (23): pneumatic cylinder tube profile · cylinder barrel aluminum profile · pneumatic cylinder barrel · cylinder tube aluminum · electric cylinder aluminum profile · pneumatic cylinder tube · cylinder profile aluminum tube · sc cylinder barrel · electric cylinder housing · dnc cylinder tube · aluminum cylinder barrel tube · pneumatic cylinder aluminum profile · cylinder body tube · honed aluminum tube · air cylinder tube aluminum · electric cylinder profile · square aluminum tube with holes · servo electric cylinder barrel · aluminum profile cylinder tube 32mm · linear actuator aluminum profile housing · pneumatic cylinder pipe aluminum · cylinder tube · + 8 web searches restricted to aliexpress domains

### marketplaces (searched)

- **2026-12-14 · claude-subagent (claude-opus-5-5) · claude_n_new-extruders_20261214**: 30 pages, 3 new records, saturated no. MIC listings give per-metre price ranges (XCPC US$7.30-15.20/m DNC/ADN, MOQ 10 m) but no per-size geometry. Alibaba search blocked.
  Queries (2): made-in-china search terms (17) · alibaba trade search (captcha)
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_marketplaces_20261213**: 12 pages, 22 new records, saturated no. Per-metre prices essentially absent: B2B listings price per kg/ton or per m with MOQ 1000 m and masked ranges; AliExpress/Amazon/eBay/IndiaMART yield only complete cylinders (eBay and Global Sources 403). Geometry came from Chalco and Wellste tables (7+4+9 records), quote-only.
  Queries (5): made-in-china DNC cylinder tube · alibaba cylinder tube per meter · indiamart aluminium cylinder tube · aliexpress cylinder barrel · per-metre DNC price

