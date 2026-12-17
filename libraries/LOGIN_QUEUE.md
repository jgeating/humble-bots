# Sites that need an account

Agents never sign up or accept terms. They add a row here when the data they need is behind a login (owner
2026-12-15). The owner works through the queue in batches: he makes the account and accepts the terms, then sets
the row's status to `account ready`. The library agent arranges the fetch from the owner's workstation browser.

| Site | What is behind the login | Libraries | Added by | Date | Status |
|---|---|---|---|---|---|
| taobao.com / tmall.com | listings and prices of Chinese makers' own stores | actuators, arms, extrusions, fans | library agent (from COVERAGE.md) | 2026-12-15 | open |
| 1688.com | factory stores, wholesale prices, often the maker behind an AliExpress listing; about 40 Chinese barrel and module-profile makers have no other site (largest untouched pool) | actuators, arms, extrusions, fans | library agent (from COVERAGE.md) | 2026-12-15 | open |
| jd.com, goofish.com (Xianyu) | retail and second-hand listings | actuators | library agent (from COVERAGE.md) | 2026-12-15 | open |

| my.kuka.com | KUKA arm masses and full datasheets (58 records lack mass) | arms | arms collector | 2026-12-15 | open |
| shop.inometa.de | INOMETA prices per metre (the best-documented barrel maker found) | extrusions | extrusions collector | 2026-12-15 | open |
| tradekey.com | dimension table of the CNC Electric DNC barrel listing (members only); low value, one record | extrusions | library agent (evening run) | 2026-12-15 | open |

Statuses: `open` (needs the owner), `account ready` (owner made it), `fetched` (data is in a drop), `dropped` (not worth it).

## Blocked from the cloud, no login needed (workstation browser)

| Site | What | Why | Libraries | Date |
|---|---|---|---|---|
| wyspneumatic.com (WEIYINGSI) | size-table pictures for 17 DSBC / ADN barrel records | HTTP 403 | extrusions | 2026-12-16 |
| airhydraulic.com (Golden Asia) | maker site | HTTP 406 bot filter | extrusions | 2026-12-15 |
| szgylc.com (GYLC) | module profiles, 3D downloads | no connection from the cloud | extrusions | 2026-12-15 |
| industry.gov.au ADC die catalogue | Australian die library PDF | transfer fails mid-stream | extrusions | 2026-12-15 |
| Daeyeong Metal (KR) | cylinder-barrel maker site | TLS fails from the cloud | extrusions | 2026-12-15 |
| made-in-china.com, globalsources.com | supplier tables | 403 / 429 | extrusions, fans | 2026-12-15 |
| kawasakirobotics.com, robotics.kawasaki.com | arm datasheets | 403 / timeout | arms | 2026-12-15 |
| efort.com.cn | arm datasheets | 403 | arms | 2026-12-15 |
| doosanrobotics.com | spec pages (manual.doosanrobotics.com works) | 403 | arms | 2026-12-15 |
| staubli.com and other Cloudflare-fronted makers | arm datasheets | bot challenge | arms | 2026-12-15 |
| Shopify robot stores, anninrobotics.com, global.agilex.ai, hiwonder.com | prices, hobby-arm specs | 429 even at 1 request / 3 s | arms | 2026-12-15 |

## Needs a request for quote (owner sends)

| Who | Ask for | Libraries | Date |
|---|---|---|---|
| Chinese barrel makers (Autoair/Fangyuan, Chalco, Sinogar, XCPC, ...) | DXF of each section and kg/m, in the same mail | extrusions | 2026-12-15 |
