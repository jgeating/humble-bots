# Actuator search coverage and stop rule

Owner, 2026-11-26: "make sure that chatgpt and gemini do exhaustive searches. Also, make sure that they
keep looking in subsequent nights until they're very certain there's nowhere else to look. Effort levels
should be very high. same goes for you."

The search runs every night (ChatGPT 01:00 runner, Claude 04:00 review, Gemini via Antigravity) until the
**stop rule** below holds. `build_actuators.py` totals every drop's `coverage` list into
`data/coverage.json`; the explorer's Sources tab shows it. Each night, pick the spaces with the fewest
nights and the highest last yield first, and go deep: page 2+, follow every lead, read every brand on a
distributor's brand page.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| cn-taobao | Taobao / Tmall: 关节模组, 一体化关节, 准直驱, 机器人关节电机, 谐波关节, 摆线关节, 行星关节, 机器狗电机 |
| cn-1688 | 1688 suppliers and factory stores (same terms + 关节执行器, 伺服关节) |
| cn-jd-xianyu | JD, Xianyu second-hand listings |
| aliexpress | stage 1: AliExpress search results (EN + CN titles), brand stores; list the maker behind each listing (common/prompts/aliexpress_two_stage.md) |
| aliexpress-makers | stage 2: each maker found on AliExpress looked up directly (own site, Alibaba, Made-in-China, 1688) for datasheets, drawings, CAD (owner 2026-12-14) |
| alibaba-mic | Alibaba.com, Made-in-China.com, Global Sources supplier lists |
| distributors | aifitlab, rcdrone, roboticscenter, seeedstudio, robotshop, openelab, torquemicro, emboparts, mybotshop, ozrobotics, digikey/mouser, foxtech, others found: every brand they carry |
| trade-shows | exhibitor lists: World Robot Conference Beijing, CIIF Shanghai, WAIC, Automatica, Hannover Messe, iREX Tokyo, Humanoids Summit, ROSCon |
| registries | 天眼查 / 企查查 / 爱企查 snippets for 关节模组 makers (as indexed by search; no login) |
| cn-forums | Zhihu, Bilibili, CSDN, 电子发烧友, 21ic, RoboMaster forum, 知乎专栏 teardowns |
| open-boms | GitHub / Gitee BOMs of open humanoids, quadrupeds, arms (K-Scale, Berkeley Humanoid, ODRI, mini-cheetah clones, LeRobot arms, OpenArm, ...) |
| west-forums | Reddit r/robotics r/ROS r/3Dprinting, Hackaday, ODrive / moteus / MJBots forums, YouTube reviews |
| region-jp-kr-tw | Japan, Korea, Taiwan makers (Nidec, Nabtesco, Harmonic Drive Systems, Hiwin, Rainbow, SBB, ...) |
| region-eu-us-other | Europe, US, Israel, India makers and startups (NEURA, Schaeffler, Kollmorgen, ...) |
| servo-class | smart servos and small joints (Dynamixel, Feetech, HiWonder, LewanSoul, Kondo, Herkulex, ...) |
| completeness | missing fields on rows already in the base (`data/registry.json` "missing") |
| cn-b2b-portals | Chinese B2B portals with CNY list prices: gys.cn, b2b.baidu.com, cn.made-in-china.com, hc360 (added 2026-11-28 from the cn-1688 pass) |

## Unsearchable spaces (owner 2026-12-04, HFB-0267)

Behind a login, so they cannot be searched without an account. They stay in the table, a drop may still report
on them, but they do not count toward the stop rule. Never sign in or work around the login.

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
| cn-1688 | login wall |
| cn-jd-xianyu | login wall |

## Drop `coverage` list (every drop, every night)

```json
"coverage": [{"space": "cn-taobao", "queries": ["关节模组 价格", "..."], "pages_read": 40,
              "new_records": 3, "new_fields": 25, "saturated": false,
              "notes": "page 3+ of 关节模组 only repeats known brands; 准直驱 not yet paged"}]
```
`saturated: true` means: you went at least two result pages past the last new find and every hit was
already in the registry. Blocked sites go in `blocked` and do not count as searched.

## Stop rule

A space is **exhausted** when two different nights (any agents) report it `saturated` with
`new_records: 0` and `new_fields: 0`. The search stops when every searchable space is exhausted (unsearchable ones above excluded), no drop added a
record for three nights in a row, and every open lead in the drops' `leads` lists is either ingested
or recorded as a dead end. Until then it continues every night. Claude's 04:00 review states the status
in the morning report and, when the rule is met, tells the owner and stands the stream down.

## Effort

Owner: effort levels very high; Claude may spend up to about 10 % of the weekly limit on this without
asking. Every agent: maximum reasoning effort, use the whole window, parallelise, follow leads to the end.
