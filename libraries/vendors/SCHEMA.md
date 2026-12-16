# Vendor master schema

## Drop (what a search agent writes)

`drops/<agent>/claude_n_<space>_YYYYMMDD.json`

```json
{"drop": "claude_n_fans_20261215", "author": "claude-subagent (<model id>)", "date": "2026-12-15", "space": "fans",
 "searched": ["query or result page", "..."], "blocked": ["url: why"],
 "vendors": [{"name": "Sunon", "website": "https://www.sunon.com/", "country": "TW",
              "roles": ["maker"], "categories": ["fan"], "maker_behind": null, "lead": false,
              "source": {"url": "https://...", "kind": "own_site|search|directory|marketplace|list_article|distributor_linecard|forum|library_record",
                         "via": "query or site that led there", "accessed": "2026-12-15"},
              "notes": ""}]}
```

- `roles`: any of `maker`, `distributor` (distributor, reseller, shop, trading company), `robot_reseller`
  (a distributor whose range is robot-ready assemblies from many makers, sold by card in small quantities, e.g.
  RobotShop, Seeed Studio; always listed with `distributor` too; owner 2026-12-15), `marketplace` (`categories.json`). Empty when not known. An Alibaba supplier that only claims to make is `maker` with the note
  "claims manufacturer".
- `categories`: ids from `categories.json` only. The builder lists unknown ids as problems.
- `maker_behind`: maker name(s) a reseller's own page names for what it sells.
- `country`: ISO 3166-1 alpha-2 of the head office, or null.
- `lead`: a strong-looking vendor not yet pinned down (no website, unclear what it makes).

## Built record (`data/vendors.json` → `vendors[]`)

| Field | Stage | Meaning |
|---|---|---|
| `id` | 1 | slug of the name; stable once published (library records will cite it) |
| `name`, `aka` | 1 | most-used name across drops; other spellings |
| `website`, `country` | 1 | as found; `country` null when drops disagree (flag `country_differs:`) |
| `roles`, `categories` | 1 | union across drops |
| `maker_behind`, `maker_behind_ids` | 1–2 | the maker behind a reseller, linked to its vendor id where listed |
| `brands` | 2 | brands carried or resold (null until stage 2) |
| `data_access` | 2 | `public_datasheets`, `login`, `rfq_only`, `card_buyable` (list; null until stage 2) |
| `lead`, `stage`, `status` | 1 | `listed`, `lead`, `evaluate`, `drop`, `deep` |
| `spaces`, `sources`, `first_found` | 1 | which searches found it, each source with its drop and access date |
| `flags` | 1 | `role_unknown`, `website_unverified` (no cited page is on that domain), `unsourced` (no page cited: listed from memory; check first in stage 2), `country_differs:…`, `owner:reseller_not_maker` |
| `verified`, `extrusion` | 2 | the stage-2 check on the vendor's own site (`page`, `accessed`) and, for extrusion vendors, `profile_types`, `sells_by`, `drawings`, `cad`, `catalog_url`, `min_order`. A verified entry replaces discovery's website, country, base roles and extrusion categories |
| `owner` | – | the owner's verdict from `owner_review.json`, when there is one |

## Stable ids

`data/ids.json` maps every id to its name key and is kept across builds, so an id never changes once published.
Stage-2 drops name vendors by `id`; library records will cite the same id.

## What the libraries send back

`build_vendors.py` reads (never edits) every library drop whose `makers[]` entries carry a `vendor_id`:
`website`, `country`, `roles`, `status` (`dead`, `not_extrusion`) are applied to the vendor and logged in its
`corrections`; from the extrusions `vendor-list` drops, `stage2.tier` becomes the vendor's `sweep` verdict, which
`export_extrusions.py` uses as the tier. The owner's verdicts are applied after both and win.

## Profile, type and buyer (added 2026-12-15)

| Field | Meaning |
|---|---|
| `blurb` | at most 35 words on who the vendor is, from its own pages (space `profiles`, brief in the drop's `searched`); null until profiled |
| `brands` | other makers' brands it resells, as its pages name them |
| `profile` | page read, date, drop, status (`ok`, `unreachable`, `not_found`, `dead`) |
| `b2` | `B2C` (anyone can buy by card at listed prices), `B2B` (quote, account, MOQ), `both` (card checkout, business focus), null; `b2_basis` says where it came from |
| `sells` | `own` (own products only), `resale` (others' only), `both`, null: from the profile's `sells_own` / `resells`, else from roles |
| `type` | `robot_shop`, `supplier`, `maker`, `marketplace`, `unknown` (rules in `build_vendors.classify`; owner may set `type` in owner_review.json) |
| `shop_score`, `shop_why` | for shops, suppliers and marketplaces: range, reach, evidence, card checkout (`relevance.json` → `shop`) |
| `subtypes` | `<category>:<subtype>` for the part tree (`categories.json` subtypes; keyword-matched except checked extrusion profiles) |
| `libraries`, `sweep`, `corrections` | records per parts library; the extrusions library's sweep verdict; changes applied from collectors and profiles |

A profile's `sells_own` / `resells` add or remove the `maker` / `distributor` roles; the owner's verdicts are applied
after every drop, collector, profile and sweep, and win.

## Audience and research score (added 2026-12-16, [SCORING.md](SCORING.md))

| Field | Meaning |
|---|---|
| `audience` | `research_industrial`, `mixed`, `hobby_maker`, `education_competition`, or null (no evidence, or no robot-part category) |
| `audience_basis` | `by` (`owner`, `known`, `page`, `record`), `note` (a readable sentence quoting the vendor's own words, or the fact; null when the quote would be under five words), `terms` (the words counted), `page`, `accessed`, `drop` |
| `research` | research-grade signals: `ros`, `sdk`, `sim_model`, `academic`, `cad`, `datasheet`, each `{text, page, by}`: one whole sentence from the vendor's own page (`by: page`), a named public fact (`known`) or the owner's word (`owner`); null when none |
| `research_score`, `research_why` | 0..100 ranking for robot suppliers (vendors with a robot-part category), with every point's reason; null otherwise |

Drops: space `audience` (from `check_audience.py`: per vendor `status`, `pages`, `terms`, `hits` = per signal or audience up to 3 `{text, page, term}` whole sentences) and space
`audience-known` (per vendor `audience`, `basis`, `page`, optional `roles` where no drop named one, optional
`signals` = `{signal: the named fact}`). Both keep their entries under `"audience"`, not `"vendors"`, so they never create or merge vendors.
The owner may set `"audience"` and `"research": {signal: text}` in `owner_review.json`; they win.
