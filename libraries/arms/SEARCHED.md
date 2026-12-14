# What has been searched for robot arms

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

9 drops · 12 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| aliexpress-makers | not searched | 0 | – | – | 0 | 0 | 0 | – |
| industrial-west | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 13 | 11 | 27 | no |
| industrial-jp-kr-tw | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 11 | 15 | 31 | no |
| industrial-cn | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 1 | 12 | 54 | no |
| cobots-west | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 14 | 14 | 29 | no |
| cobots-asia | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 16 | 13 | 61 | no |
| research | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 8 | 6 | 36 | no |
| open-hobby | searched | 3 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 54 | 26 | 46 | no |
| humanoid-mobile | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 0 | 10 | 17 | no |
| aliexpress | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-13 | 32 | 30 | 17 | no |
| marketplaces | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 6 | 3 | 4 | no |
| region-eu-small | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-13 | 5 | 13 | 26 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |
| cn-1688 | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

aliexpress-makers

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| FAIRINO | 2026-12-13 | 3 | not chased | – | – | – |
| Elephant Robotics | 2026-12-13 | 1 | direct source on file | – | – | – |
| Hiwonder | 2026-12-13 | 6 | direct source on file | – | – | – |
| Waveshare | 2026-12-13 | 4 | direct source on file | – | – | – |
| WLKATA | 2026-12-13 | 2 | direct source on file | – | – | – |
| Yahboom | 2026-12-13 | 5 | direct source on file | – | – | – |

6 makers seen on AliExpress; 1 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aliexpress.us | 302 to login.aliexpress.com/login.aliexpress.us cookie-sync redirect chain (login/JS wall, no product data); not retried another way, all re | 2026-12-13 | 1 |
| fanuc.eu | www.fanuc.eu, new.abb.com, en.wikipedia.org, crossco.com, robodk.com: WebFetch could not resolve host (network allowlist); not retried. All  | 2026-12-13 | 1 |
| global.agilex.ai | global.agilex.ai, openelab.io, www.scan.co.uk, robotshop.com, robodk.com: WebFetch could not resolve host (outside session allowed network d | 2026-12-13 | 1 |
| library.e.abb.com | HTTP 403 (used the German IRB 2600 datasheet instead, a different document) | 2026-12-13 | 1 |
| mitsubishifa.co.th | HTTP 403 | 2026-12-13 | 1 |
| motoman.com | HTTP 403 | 2026-12-13 | 1 |
| resources.mecademic.com | resources.mecademic.com, docs.niryo.com, www.igus.eu, robodk.com, robots.ros.org: WebFetch DNS failure (host outside session network allowli | 2026-12-13 | 2 |
| robotics.kawasaki.com | connection failed (no HTTP response) | 2026-12-13 | 1 |
| seeedstudio.com | www.seeedstudio.com, dobot-robots.com, www.dobot-robots.com, cdn.shopify.com, www.robotlab.com, robodk.com, robotis.us, evelta.com, qviro.co | 2026-12-13 | 1 |
| universal-robots.com | www.universal-robots.com, www.ufactory.cc, www.robotshop.com, robodk.com, www.fanucamerica.com: WebFetch failed with getaddrinfo ENOTFOUND ( | 2026-12-13 | 1 |
| webfetch | WebFetch: every host failed DNS (www/docs/store.trossenrobotics.com, global.agilex.ai, robots.ros.org, en.wikipedia.org: getaddrinfo ENOTFOU | 2026-12-13 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| new.abb.com | connection reset by proxy (HTTP/2 INTERNAL_ERROR), not retried | 2026-12-13 | 1 |

## How far each space went

### industrial-west (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 13 pages, 3 new records, saturated no. datasheet pass; KUKA page lacks repeatability/mass; Comau not touched
  Queries (5): ABB IRB 1200/1100/2600 datasheets · KUKA KR AGILUS product page · Staubli TX2/TS2 datasheets · Mecademic Meca500 brochure · igus ReBeL product pages
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial_20261213**: 0 pages, 24 new records, saturated no. WebFetch blocked; search summaries only; far from exhausted
  Queries (6): ABB · KUKA · Staubli · Mecademic · Comau · igus

### industrial-jp-kr-tw (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 11 pages, 3 new records, saturated no. Denso, Hiwin (404), Mitsubishi (403), Yaskawa GP7-GP25 (403/JS) not read; RS080N connection failed
  Queries (5): FANUC LR Mate/M-10/M-20 datasheets · Kawasaki RS007N/R-series brochure · Epson LS-B manual · Yaskawa GP50 page · Nachi R7709E
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial_20261213**: 0 pages, 28 new records, saturated no. WebFetch blocked; search summaries only; far from exhausted
  Queries (10): FANUC · Yaskawa · Epson · Denso · Kawasaki · Mitsubishi · Nachi · Hiwin · Delta · Hyundai

### industrial-cn (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 1 pages, 6 new records, saturated no. Borunte, Efort, Estun, Siasun not fetched this pass
  Queries (1): Inovance robot selection brochure 2026
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_regional_20261213**: 0 pages, 48 new records, saturated no. Page fetch was blocked network-wide; all numbers are from web-search result summaries (flag snippet_only). Turin, Ti5, Topstar, Szgh, Systemantics: nothing found.
  Queries (11): ESTUN ER series specs · Efort ER specs · Siasun SR/GCR specs · Inovance IR-R · Borunte BRTIRUS (EN+CN) · STEP SR/SA · HSR JR · Peitian · Chaifu/Turin (CN) · Lebai LM3 · Ti5/Topstar/Szgh/Addverb/Systemantics

### cobots-west (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 14 pages, 1 new records, saturated no. UR3e/5e/10e/16e/20/30, Franka FR3, Kinova Gen3 x3, Doosan M/H/A series (8 incl. M0617 new) from maker pages; ABB, FANUC, KUKA not read (404 / JS / no connection).
  Queries (6): UR datasheets · UFactory store · Franka datasheet · Kinova Gen3 page · Doosan manual · Kassow home
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots_20261213**: 0 pages, 28 new records, saturated no. WebFetch unavailable; search snippets only; joint ranges, speeds, IP, power, controller not captured.
  Queries (8): 

### cobots-asia (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 16 pages, 0 new records, saturated no. Dobot CR3/5/10/16, JAKA Zu 3/5/7/12/18, Elite EC66, UFactory xArm5/6/7/Lite6/850, TM5-900 conflicting; AUBO, Flexiv, Rokae, Han's, Nova not read.
  Queries (5): Dobot CR pages · JAKA Zu pages · Elite EC66 datasheet · UFactory pages · Techman TM5-900
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots_20261213**: 0 pages, 61 new records, saturated no. Same limitation. Han's, Agile Robots, Neura, Dobot CR20 missing or thin.
  Queries (8): 

### research (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 8 pages, 0 new records, saturated no. PiPER full spec from user manual plus store price; Z1 Air/Pro spec table with joints; ARX, Galaxea not reached.
  Queries (5): AgileX PiPER manual and store · Trossen WidowX AI / ViperX · Unitree Z1 · Franka · Kinova
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_research_20261213**: 0 pages, 36 new records, saturated no. Page fetch unavailable; summaries only. Needs a rerun with working WebFetch to confirm every number.
  Queries (1): 22 web searches, see searched

### open-hobby (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 4 pages, 0 new records, saturated no. Niryo docs and Dobot pages are JS-only shells; myCobot pages not read
  Queries (3): Waveshare RoArm pages · Elephant mechArm datasheet · SO-ARM100 GitHub
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_open-hobby_20261213**: 50 pages, 42 new records, saturated no. Most data from search summaries (maker sites not resolvable); price quality medium; many payload/reach unpublished.
  Queries (19): SO-101/SO-100 kits · Koch v1.1 · Elephant myCobot/mechArm/myPalletizer/myArm · uArm · Waveshare RoArm · Dobot · AR4 · Moveo · Thor · PAROL6 · OpenArm · OpenMANIPULATOR-X · Hiwonder · Yahboom · Rotrics · Braccio · WLKATA · Poppy Ergo Jr · Niryo
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_research_20261213**: 0 pages, 4 new records, saturated no. partial; Koch, Moveo, Thor, uArm etc. not searched
  Queries (4): OpenArm · AR4 · SO-101 · OpenManipulator-X

### humanoid-mobile (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoid-mobile_20261213**: 0 pages, 17 new records, saturated no. WebFetch failed on every host (DNS blocked), so every value comes from WebSearch result summaries only, flagged search_snippet_only; no joint tables, no actuator links made. Re-run with fetch access.
  Queries (10): 

### aliexpress (searched)

- **2026-12-13 · claude-subagent (claude-opus-5-5) · claude_n_aliexpress_20261213**: 32 pages, 17 new records, saturated no. AliExpress pages unfetchable (login cookie-sync redirect); 30 web searches restricted to aliexpress domains plus 2 fetch attempts. Every record is summary_only from search snippets; prices are seller asking prices and often show inflated strikethroughs. Not saturated: FAIRINO FR3/FR10, generic 10 kg cobots, SCARA, myCobot 320, Unitree Z1, AgileX PiPER listings remain unconfirmed. new_records counts records filed, some merge into existing registry ids.
  Queries (30): aliexpress SO-ARM101 LeRobot · aliexpress myCobot 280 · aliexpress.us 6 axis desktop robot arm price · site:aliexpress robot arm 6 DOF desktop · site:aliexpress SO-ARM101/SO-101 · site:aliexpress Hiwonder xArm ArmPi · site:aliexpress Waveshare RoArm · site:aliexpress Yahboom DOFBOT · site:aliexpress Dobot Magician · site:aliexpress FAIRINO cobot 5kg · site:aliexpress 6DOF 2KG stepper AR4 · site:aliexpress Elephant myCobot/mechArm/myPalletizer · site:aliexpress Hiwonder LeArm MaxArm miniArm · site:aliexpress UFACTORY Lite 6 xArm · site:aliexpress AgileX PiPER · site:aliexpress FR5 922mm price · site:aliexpress WLKATA Mirobot · site:aliexpress Seeed/Waveshare SO-ARM101 price · site:aliexpress small 6-axis industrial arm · site:aliexpress Unitree Z1/myCobot 320/Magician Lite · site:aliexpress ArmPi FPV · site:aliexpress AR4 kit · site:aliexpress 10kg welding arm · site:aliexpress desktop SCARA · site:aliexpress polishing cobot item · site:aliexpress 2KG stepper price · site:aliexpress UFACTORY xArm price · site:aliexpress Hiwonder xArm 1S specs · site:aliexpress 20KG/25KG servo arm · site:aliexpress Waveshare SO-ARM101 / RoArm-M3 Pro

### marketplaces (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_open-hobby_20261213**: 6 pages, 4 new records, saturated no. AliExpress/Amazon not directly fetchable; eBay/aggregator snippets only.
  Queries (3): AliExpress 6DOF aluminum arm · eBay 6DOF kit · robotshop/openelab/Amazon listings

### region-eu-small (searched)

- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 5 pages, 0 new records, saturated no. overlaps industrial-west
  Queries (3): igus ReBeL · Staubli · Mecademic
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_regional_20261213**: 0 pages, 26 new records, saturated no. Wandelbots (software only), Schunk, Robotnik, Haddington Dexter, Enabled Robotics: no usable specs. Korea/Taiwan/India/JP lines (Hiwin, Rainbow, Neuromeka, Hyundai, Kawasaki, Doosan, Addverb) added under this drop for lack of a better space.
  Queries (10): igus ReBeL · Niryo Ned2 · Mecademic Meca500 · Kassow KR · fruitcore HORST · Productive Robotics OB7 · Neura LARA · Staubli TX2 · Comau e.DO · Schunk/Haddington/Robotnik/Wandelbots

