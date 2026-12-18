# Brief for Gemini: machine shops, wave 1 (New England outside Greater Boston, and New York)

Owner's ask (2026-12-16, handed to Gemini 2026-12-18): grow the Manufacturing list from Greater Boston to every
machine shop in the USA and Canada, in waves (`NATIONAL.md`). This is wave 1: Connecticut, Vermont, Maine, the rest of
Massachusetts, New Hampshire and Rhode Island beyond what the list already has, and New York State.

Follow `prompts_local.md` for what to collect and the rules (cite a page per shop, null beats a guess, metric, never
log in, create accounts, accept terms or submit a form), with the region swapped. Schema: `SCHEMA.md`, exactly.

- **Skip shops already listed.** `data/shops.json` has every shop on the page; the builder merges by website domain,
  so a repeat only costs your time.
- **Sources that can be fetched without searching** come first (`NATIONAL.md`, "What limits a wave"): state
  manufacturing directories (CT, NY, ME, VT MEPs), NTMA / PMPA member lists, cmac.ws and MacRae's town pages, federal
  contractor listings, guessed shop domains. Most of the big directories refuse automated reading; list them in
  `blocked`.
- **Order inside the wave:** shops that publish an equipment list first, then shops naming robotics or automation
  among their markets, then the rest.
- **lat/lon for every shop** from the street address (else town centre, with `geo_basis`); the map grows to North
  America from these.
- One drop per region, written early and rewritten as you go, each validated with
  `python3 -c 'import json;json.load(open(PATH))'`:
  `gemini/shop_research/drops/gemini_n_us-<region>_<YYYYMMDD>.json` in geats (regions: `ct`, `ma-rest`, `nh-vt-me`,
  `ri`, `ny-nyc`, `ny-upstate`), `"author": "gemini (<model>)"`, `"space": "us-<region>"`.
  `claude/tools/publish_drops.py` copies them to `libraries/shops/drops/gemini/`.

Report in the room: shops per region, how many with a full or partial machine list, the 5 most capable for robot
parts per region with one line each, and what was blocked.
