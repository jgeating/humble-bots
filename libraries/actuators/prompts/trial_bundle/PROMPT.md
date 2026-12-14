# Deep search: COTS robot-joint actuators, with China market digging (trial run, 2026-11-26)

You are one of three independent researchers (Claude, ChatGPT, Gemini) building a benchmark of
commercial off-the-shelf rotary robot-joint actuators (motor + gearbox or direct drive, sold as one
unit, often with driver and encoder). The owner is designing a Ø70 mm axial-flux motor + 15:1
cycloid actuator (~30 N·m peak) and wants to know what he could BUY instead or compare against.
He weighs COST and SOURCEABILITY as heavily as torque density and size.

Work alone; you will not see the other researchers' results.

## Do two passes

1. Broad pass (≈30 %): well-known vendors, English and Chinese official sites and stores.
2. Deep pass (≈70 %): the hard-to-find layer. Search in Chinese. Dig into:
   - Taobao / Tmall / 1688 / JD / Xianyu listing titles and prices (search-result snippets are fine
     when the pages block), AliExpress listings of the same products.
   - Forums and teardown/price threads: Zhihu (知乎), Bilibili video descriptions, CSDN, 电子发烧友,
     机器人论坛, RoboMaster community, 21ic, Gitee/GitHub open-source robot BOMs listing joint
     motors with prices, Reddit r/robotics and the OpenDog/Berkeley-Humanoid/K-Scale/Mini-Pi BOMs.
   - Small Shenzhen / Suzhou / Changzhou makers selling 关节模组 directly (often unknown in the West).
   Useful terms: 关节模组 价格, 准直驱 关节电机, 一体化关节 淘宝, 摆线 关节模组, 谐波关节模组 报价,
   行星关节模组, 机器狗 关节电机 拆解, 人形机器人 关节 成本 拆解, 外转子 关节电机 减速, 1688 关节电机.
   Prefer makers and products the Western internet barely knows.

## Output

Write ONE file `drop.json` in the current directory, valid JSON, shaped:
{"drop": "<codex|gemini>_trial_20261126", "author": "<you>", "date": "2026-11-26",
 "searched": [...queries and sites...], "blocked": [...],
 "leads": [{"name": "...", "url": "...", "why_not_ingested": "..."}],
 "records": [...one object per actuator, fields per SCHEMA.md in this folder...]}

Rules: every number has a source URL in `sources` and `field_src`; copy the published number and
convention, never guess (null instead); prices at quantity 1 with currency and route; CNY ÷ 7.2;
flag forum/marketplace-only numbers. Breadth beats completeness: name, vendor, ratio, OD, mass,
peak torque, price and one source make a useful row. Aim for 30+ records, at least half from the
deep pass. Finish with a short summary: records, vendors, which were deep-pass finds.
