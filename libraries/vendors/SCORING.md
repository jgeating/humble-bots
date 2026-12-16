# How robot suppliers are ranked (research score)

Owner, 2026-12-16: *"RevRobotics is primarily for FRC/First robotics. I'm looking for professional grade/academic
robots, like unitree and other research grade hardware. Not high school competitions."*

## Why REV ranked first before

The old ranking had no idea who a vendor sells to. REV got +40 for selling an actuator (the NEO), +20 as a maker, the
full +25 for being in the US, card checkout, public drawings and being found by three searches. In the robot-shop view
it tied RobotShop at 77 and came first; AndyMark (10th), ServoCity (13th) and Studica (22nd) rode the same points.
Nothing in the score could tell an FRC kit from a research platform.

## The method

Every vendor with a robot-part category gets `research_score` (0 to 100; the parts add up to 100 at most). Weights are
in `relevance.json` → `research_score`; code in `audience.py`.

| Part | Points | Why |
|---|---|---|
| **Audience**: research/industrial · mixed · not established · hobby/maker · education/competition | 30 · 15 · 8 · 5 · 0 | The owner's question, so it weighs most. FRC/FTC/VEX and school-kit vendors drop 30 below a research vendor: pushed down, never hidden. Unknown sits just above hobby, so missing evidence neither helps nor buries. |
| **Research-grade signals** on the vendor's own pages: ROS 6, SDK/API 5, URDF/MuJoCo/Isaac model 6, research use (universities, labs, papers) 5, CAD 4, datasheets 4; at most 25 | 0–25 | What a lab needs to put the part to work. Counted only for research, mixed or unknown audiences: an Arduino SDK is not a research signal. |
| **Product class**: platform, arm, actuator 20; force/torque 18; lidar, vision, gripper 16; driver, encoder, gearbox 14; motor 12; sensor 10; hobby servo, compute 8 | 8–20 | What the vendor makes, best category counts. |
| **Role**: maker 15, robot reseller 8, distributor or unknown 5 | 5–15 | The maker holds the datasheet and the design; a reseller is a buy route. |
| **Evidence**: own page read 4, in a parts library 3, found by 2+ searches 3 | 0–10 | Trust in the record. |
| Penalties: unconfirmed lead −10, unsourced −10 | | |
| Price band | 0 | Reserved. No price band is recorded yet; null beats a guess. |

The same audience call also moves the existing rankings, only where a robot part is concerned: research/industrial
+10, hobby/maker −15, education/competition −30, plus up to +12 for the signals, on `score` (when a robot category is
the vendor's best), on the robot categories' `cat_score`, and on a robot shop's `shop_score`. Fan and extrusion
rankings do not move.

## Where the audience comes from (strongest first)

1. The owner: `owner_review.json` → `"audience"` on a vendor.
2. Well-known public facts: drop space `audience-known`, one line of basis and the vendor's own page each (42 vendors).
3. The vendor's own pages: `check_audience.py` reads the home page and one about page (robots.txt honoured, 1 request
   per second per host, stops at the first 403 or 429, no logins). It counts distinct terms per audience
   (competition terms such as FRC, FTC, VEX, FIRST, STEM, K-12, classroom; hobby terms; research and industrial terms).
   The biggest side wins; if the runner-up has at least half as many and 2 or more, the vendor is `mixed`. The drop
   keeps the terms and short snippets as evidence; raw pages stay in scratch.
4. The vendor's own blurb and notes in the record, by the same rule.
5. Nothing: `audience` null.

## Six examples

| Vendor | Research score | Why |
|---|---|---|
| Unitree Robotics | 97 (2nd) | research/industrial (quadrupeds and humanoids used as research platforms) 30, SDK + ROS + URDF/MuJoCo + research use 22, actuator 20, maker 15, evidence 10 |
| Franka Robotics | 93 (3rd) | research arm with ROS, SDK, sim models and university pages 30 + 25, arm 20, maker 15, in a library 3. It was 48 before: no role recorded, arm weighted low |
| CubeMars | 79 (25th) | research/industrial 30, datasheets 4, actuator 20, maker 15, evidence 10. Few research signals read on its pages |
| RobotShop | 50 (176th) | mixed (makers, schools, researchers) 15, actuator 20, reseller 8, evidence 7. Still first among robot shops (77) because mixed costs nothing there |
| REV Robotics | 45 (231st of 788) | education/competition 0, no research signals counted, actuator 20, maker 15, evidence 10. Robot-shop view: 1st → 20th |
| AndyMark | 42 (278th) | the FRC kit-of-parts supplier: education/competition 0, platform 20, maker 15, evidence 7. Robot-shop view: 10th → 37th |

Rebuild: `python3 libraries/vendors/build_vendors.py`. New page check:
`python3 libraries/vendors/check_audience.py --top 150 --raw <scratch folder>` (writes `drops/claude/claude_n_audience_<date>.json`).
