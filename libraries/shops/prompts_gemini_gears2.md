# Brief for Gemini: gear makers, stage 2 (check each on its own site)

Stage 1 (`prompts_gears.md`) listed about 105 gear makers and gear-cutting shops in the USA and Canada, mostly from
directories and buyer guides. Stage 2 checks each one on its own website and fills what a robot-drive buyer needs.

Input: the records in `data/shops.json` whose `processes` include `gear_cutting` (one list, about 105).
For each, open the company's own site (Products, Capabilities, Equipment, Quality pages and PDF brochures) and write
the same shop record again with the same `name` and `website`, so the builder merges it, filling:

- `notes`: gear types (spur, helical, bevel, worm, internal/ring, rack, spline, cycloidal, strain-wave parts),
  module range (mm; keep DP text in `stated`), largest diameter in mm, the quality class they state (AGMA or ISO,
  with the page), materials and heat treatment, ground or cut finish, whether they sell stock gears online;
- `machines`: gear hobbers, shapers, grinders, skivers and gear inspection (Gleason, Liebherr, Pfauter, Kapp-Niles,
  Reishauer, Mitsubishi, Fellows, Klingelnberg...) with make, model and count, from a public list only;
  `machine_list_url` and `machine_list_status`;
- `certs`, `industries` and `industries_stated` as the company states them; `min_order` and quoting method if stated;
- `status` `closed`, `acquired:<by>` or `not_found` when the site says so or is gone; never delete a record.

Rules as `prompts_gears.md`: cite a page each, null beats a guess, metric, never log in, create accounts, accept terms
or submit a form. Fetch the company sites directly; search only to find a missing site.

Write `gemini/shop_research/drops/gemini_n_gears2_<YYYYMMDD>.json` in geats (`"space": "gears2"`,
`"author": "gemini (<model>)"`), early and often, validated. Report in the room: how many were checked, closed or
not found, how many publish a gear machine list, and the 10 best for small-batch precision robot gears (fine module,
ground, AGMA 10+ / ISO 6 or better) with one line each.
