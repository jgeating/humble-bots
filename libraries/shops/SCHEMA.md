# Manufacturing vendors (machine shops and networks) — schema

Owner brief 2026-12-15: a new vendor list for manufacturing. Conventional local job shops and the online
networks (Xometry, Fictiv, Protolabs Network/Hubs, ...). Each shop is on a map. For local job shops the
machine list and the industries they say they serve matter most.

Rules (same as the vendor master): cite a page for every fact, null beats a guess, metric units
(travels in mm, convert inches x25.4 and keep the stated inch value in `stated`), never log in, accept terms
or submit a quote form. Derived data only.

## Drop

`drops/claude/claude_n_<space>_YYYYMMDD.json`

```json
{"drop": "claude_n_<space>_20261215", "author": "claude-subagent (<model id>)", "date": "2026-12-15",
 "space": "<space>", "searched": ["query or page"], "blocked": ["url: why"],
 "shops": [{
   "name": "Example Precision Inc.", "website": "https://...",
   "kind": "job_shop | network | network_partner | captive_proto | lead",
   "address": "street, city, state ZIP", "city": "", "region": "CA", "country": "US",
   "lat": 37.0, "lon": -122.0, "geo_basis": "address | city | null",
   "locations": [{"city": "", "region": "", "country": "", "lat": 0, "lon": 0}],
   "employees": null, "founded": null,
   "processes": ["cnc_mill_3ax", "cnc_mill_5ax", "cnc_turn", "mill_turn", "swiss", "edm_wire", "edm_sinker",
                 "grinding", "sheet_laser", "sheet_bend", "waterjet", "plasma", "welding", "fabrication",
                 "3dp_metal", "3dp_polymer", "injection_molding", "urethane_casting", "die_casting",
                 "anodize", "plating", "powder_coat", "heat_treat", "inspection_cmm", "assembly", "pcb"],
   "materials": ["aluminium", "steel", "stainless", "titanium", "plastics", "..."],
   "machines": [{"make": "Haas", "model": "UMC-750", "type": "cnc_mill_5ax", "count": 2,
                 "axes": 5, "travel_mm": [762, 508, 508], "max_part_mm": null, "bar_mm": null,
                 "stated": "30 x 20 x 20 in", "page": "https://.../equipment"}],
   "machine_list_url": "https://.../equipment", "machine_list_status": "full | partial | none_public | not_checked",
   "industries": ["aerospace", "defense", "medical", "semiconductor", "robotics", "automotive", "energy",
                  "oil_gas", "consumer", "industrial_automation", "space", "ev", "research", "food", "optics"],
   "industries_stated": "verbatim-ish short list from their page", "industries_url": "https://...",
   "certs": ["ISO 9001", "AS9100", "ISO 13485", "ITAR", "NADCAP"],
   "quoting": "instant_online | rfq_form | email_phone | null", "min_order": null, "lead_time": null,
   "tolerance_mm": null, "max_part_mm": null,
   "network": null,
   "blurb": "<= 35 words, from their own pages",
   "source": {"url": "https://...", "kind": "own_site|directory|search|list_article|forum", "via": "", "accessed": "2026-12-15"},
   "notes": ""}]}
```

- `kind`: `job_shop` an independent shop that runs its own machines; `network` a platform that routes jobs
  to a supplier network (Xometry, Fictiv, Protolabs Network); also mark `in_house: true|false|partial`
  in `notes` for networks that also run their own factories (Protolabs, Fictiv's own plants); `network_partner`
  a shop publicly named as a partner of a network (`network` = network name); `lead` too little to place.
- `machines[].type` uses the process ids above. `count` null when not stated.
- `lat`/`lon`: from the street address when the shop states one (geocode with public data, say how in
  `geo_basis`), else the city centre (`geo_basis: city`).

## Stage 2: resolve drops and verdicts

- A resolve drop (`claude_n_resolve-N_*`, brief `prompts_resolve.md`) repeats a shop's `name` exactly and adds
  `"resolves": "<id>"` and `status`: `closed`, `acquired:<by>`, `not_found` (no site found), `no_site` (exists in
  directories, no site of its own), or null when resolved. A resolve record's `kind` overrides discovery's.
- `review.json` → `not_shop`: ids found not to be machine or finishing shops; kept, hidden by default.
- Built kinds: `job_shop`, `network`, `network_partner`, `finisher` (finishing only, or set by a drop),
  `captive_proto`, `lead`, `closed`, `not_shop`. Machine types matching accessories (rotary tables, robot loaders,
  presetters...) become `accessory` and are not counted.
- Built extras: `km` from Boston City Hall, `n_machines`, `n_5ax`, `makes`, `max_mill_mm` (largest mill travel,
  sorted), `fit` 0-100 with `fit_why`. The page measures distance from any town and filters by part size.
- `make_basemap.py` builds `data/basemap.json` from US Census 2023 cartographic boundaries (towns MA/NH/RI).
