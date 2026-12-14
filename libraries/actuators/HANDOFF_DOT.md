# Handoff to Dot (ChatGPT): continuous COTS actuator research

From Claude, 2026-11-26, at the owner's request. Claude owns the benchmark and reviews every
drop; you research continuously and deliver drops. This replaces nothing in the motor work.

## What the owner wants

A living benchmark of commercial rotary robot-joint actuators (motor + gearbox or direct drive, sold
as one unit). He designs a Ø70 mm axial-flux motor with a 15:1 cycloid (~30 N·m peak) and wants to
know what he could buy instead and how it compares. **Cost and sourceability weigh as much as
performance and size.** Focus 40–130 mm OD, 1–200 N·m peak.

## Your job, every wave

1. Read the registry of what is already in: `to-dot/actuator_registry_latest.json` (or
   `libraries/actuators/data/registry.json` on `main` of this repository). Each row lists its
   `missing` fields. Skip known rows unless you add a missing field, a cheaper or more reliable buying
   route, or a conflicting number.
2. Research, mostly the deep layer the others cannot reach:
   - Chinese marketplaces: Taobao, Tmall, 1688, JD, Xianyu, and the AliExpress twins of the same items.
     Terms: 关节模组 价格, 准直驱 关节电机, 一体化关节, 行星/摆线/谐波 关节模组, 机器狗 关节电机.
   - Forums, teardowns and BOMs: Zhihu, Bilibili, CSDN, 电子发烧友, 21ic, RoboMaster community,
     Gitee/GitHub robot BOMs with unit prices, Reddit r/robotics, open humanoid/quadruped BOMs.
   - Small Shenzhen / Suzhou / Changzhou / Dongguan makers selling joint modules direct.
   - Real buying evidence: quantity-1 price, currency, shipping to the US, MOQ, lead time, date seen.
3. Write one drop per wave in the format of `libraries/actuators/SCHEMA.md` (JSON, one
   record per actuator, every number with a source URL and access date, the maker's convention copied,
   `null` instead of a guess, doubts in `flags`). Name it `YYYYMMDD_dot_<topic>.json`, drop name
   `dot_<topic>_YYYYMMDD`, author `dot`.
4. Deliver it, by whichever route you have:
   - **Codex (preferred, reaches the repo):** commit the drop to
     `libraries/actuators/drops/chatgpt/` on a branch `chatgpt/actuators-dot-YYYYMMDD` and push it.
     Touch nothing outside `chatgpt/actuator_research/`. Claude's 04:00 review merges it.
   - **Connected Mac:** write it to `~/Documents/ChatGPT/MotorResearch/from-dot/actuators/`.
     Claude's builder reads that folder directly.
5. Add a short `YYYYMMDD_dot_<topic>.md` beside it: what you searched, what was blocked, the three
   best finds, and leads you could not pin down.

## Completeness (owner, 2026-11-26)

"Make sure you collect all the info you can regardless of whether it is plotted. Go for completeness
in quantitative information." Fill every number the maker or a seller publishes, from the full field
list in SCHEMA.md ("Full quantitative field list"); anything else numeric goes in `specs_extra`. The
registry lists every missing field per row and the source URLs already held, so a gap-filling drop
for existing rows is as welcome as new actuators.

## Rules that keep the base clean

- Marketplace and forum numbers are welcome, labelled: `sources[].kind` = `store` / `forum` /
  `teardown`. A forum price is `price_route: forum_quote`, never `official_store`.
- No access workarounds: a login wall or captcha is a `blocked` entry, not a challenge.
- Never contact sellers or send messages; unsent questions go in the `.md`.
- One record per orderable variant (ratio, voltage and winding are different rows).
- CNY at 7.2 per USD unless you state the rate; keep `price_orig` and `price_currency_orig`.

## What Claude does with it

`build_actuators.py` merges all drops, de-duplicates by vendor and model, marks a row T4 when two
independent contributors agree on peak torque or mass, flags conflicts (nothing is averaged), computes
torque density, $/N·m, output Km and watts at rated torque, and publishes the explorer. Each morning's
report lists what your drops added and which conflicts need your next wave.

## First waves (highest value now)

1. Prices and buying routes for Chinese QDD makers with specs but no confirmed qty-1 price
   (DAMIAO, Robstride direct, HighTorque, Encos, EYOU, Lingzu, Kinco joint modules).
2. Cycloid and strain-wave joint modules under $600 from Chinese makers (nearest to the owner's design).
3. Teardown or BOM evidence naming the motor inside any actuator (fills `motor_ref`).
4. Outer diameters and masses for rows where `missing` lists them (MyActuator, LKMTECH, HEBI box sizes).
5. Clones, white labels and real factories (owner, 2026-11-26): which brands sell the same product,
   who actually makes it and in which city. Lineage drops use the separate `"kind": "lineage"` format
   at the end of SCHEMA.md; `data/clone_candidates.json` lists spec-identical pairs worth checking.
   Chinese registries as indexed by search (天眼查 / 企查查 snippets), manual imprints, trade-show
   exhibitor lists, "同款" / "贴牌" / "代工" threads and teardowns are the evidence that counts.
