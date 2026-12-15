# Sweep rules (every library)

Read with the library's own `prompts/sweep_common.md` (goal and field notes), its `SCHEMA.md`, `COVERAGE.md`
and `libraries/common/SCHEMA_COMMON.md` (drop envelope and sourcing). Your space and output path are named
in your brief. Check `<lib>/data/registry.json` first: a record already there gets the same name so it merges;
fill its `missing` fields. Read `<lib>/SEARCHED.md` too: do not repeat a query or a page listed there, start
with spaces it marks *not searched* or with few pages read, and never retry a host it lists as blocked by the site.
AliExpress is searched in two stages (find the maker there, then go to the maker directly):
[`aliexpress_two_stage.md`](aliexpress_two_stage.md). Put every maker found in the drop's `makers` list.

- Every number cites a source URL and today's access date through `field_src`. Copy it as published; never fix
  or guess; unknown = null; doubts in `flags`. Metric; imperial-only pages: convert and flag `converted_units`.
- Prefer the maker's datasheet or product page; distributor, marketplace and forum pages count but say so in `kind`.
- If a site refuses you (403, 429, login, captcha), add `"<url>: <why>"` to `blocked` and move on; never retry it
  another way (other tool, client, endpoint or user agent). Never contact sellers, never sign in, never ask for quotes.
- Do not read anything under `gemini/` or `chatgpt/`. Do not edit any file except your drop.
- Fill the drop's `coverage` list for your space with an honest `saturated` verdict (SCHEMA_COMMON.md).

Lessons from the 2026-12-15 collectors (one per library):
- **Fill before adding.** Each library's `common/levels.py` entry says what a record needs to plot (L1). Fill L1 for a
  maker's whole range before opening a new maker.
- **Re-read every catalogue a past drop cited, to the last page.** A first pass often takes one table (one catalogue
  gave 87 more profiles on a second read).
- **A fill drop names the record's `id`** (from `data/registry.json`) and repeats vendor and name, so it merges even
  when it adds a field of the duplicate key. It files only the field it fills (plus its source), nothing re-typed.
- **Vendor findings go in structured fields** on the drop's `makers[]` entry, with its `vendor_id`: `website`,
  `country`, `roles`, `status` (`dead` / `not_extrusion` / ...) and `stage2.tier` where the library has tiers. The vendor
  master reads these automatically; free text in `stage2.notes` needs a person.
- **Correcting a value** a review found wrong: a fill record with `"supersedes": {"<field>": "reviews/<file>"}`
  (SCHEMA_COMMON.md). Nothing else replaces a value; a plain second value only raises a conflict. Arms round 2
  left 105 open conflicts this way. `<lib>/chk_drop.py` prints `WILL CONFLICT <field>` for each such value: fix them
  before filing.
- **Your doubts become flags.** Any value you derived, inferred from symmetry or read off a drawing carries a flag
  (`from_drawing:<field>`, `derived:<field>`, `doubt:<field>`): checkers look at those first. On 2026-12-15 all 11
  wrong extrusion values were derived or misread values, none was a copied number.
- **Dimension tables and published totals beat drawings.** Build geometry from the maker's printed dimensions and check
  it against a published total (kg/m, free-air flow); never read sizes off a drawing's pixel scale.
- **Specs printed as pictures** can be typed by eye; flag each such value `read_from_image:<field>`. Third-party robot
  libraries (robodk.com and the like) are a last resort, flagged `aggregator_source:<field>`, and never override a maker's value.
- **The maker's own page wins.** In the 2026-12-15 arms conflict review, every value from an aggregator (RoboDK,
  robozaps), a search summary or a regional distributor lost to the maker's figure when checked. Watch for pages that
  print option values without saying so (extended joint ranges, a reach valid only in one payload mode) and for a
  sibling model's sheet pasted onto another model.
- **Variants printed under one name** (a maker table listing the same part number twice with different speeds or
  families) get distinct names in the drop, e.g. the family letter appended. The builder keeps two records of one
  drop apart when they carry different explicit ids, but a later drop naming that name cannot tell them apart.
- **Use the flag names already in use**, not new spellings of the same idea: `read_from_image`, `from_drawing`,
  `derived`, `doubt`, `aggregator_source`, `search_summary_only`, `payload_is_maximum`. Arms has drifted to four
  names for "search summary only" and two for "read from a picture".
- **Vector PDFs first.** Curves and outlines in a vector PDF are exact paths; read them directly (a P-Q curve, a section).
- A 5xx (520, 502) is a transient origin error, not a refusal: try once more later in the run.
- **Open each maker the same way:** read robots.txt, then the sitemap (lists every product page), then the data request
  the product page itself makes (often a clean table), then the catalogue PDF. Respect robots.txt.
- **Parallel agents share one network address.** A brief that splits work across agents gives each host family (all
  Shopify stores, one CDN, one maker group) to one agent only, and starts the agents a few minutes apart.
- **Tools:** `common/tools/sm.py` (sitemap URLs by pattern), `common/tools/pg.py` (one product page: title, og:image,
  ranked product images, spec lines), `common/fetch.sh` (raw file to the private repository), `<lib>/chk_drop.py` where it
  exists (dry-check a drop: which records merge, which are new; writes nothing).
- **Pace yourself.** At most about one request a second to one host. At the first 429 or a slowdown, stop that host for
  the run and record it in `blocked`. That holds inside a script's loop too: break out at the first 403 or 429
  (a loop on 2026-12-15 sent 24 more requests after the first refusal). A refused host is never retried under another browser identity or client (one
  helper did this on 2026-12-15; nothing it got was used).
- Raw files you fetch go to the private repository with their URL, date and SHA-256 (`libraries/common/fetch.sh`),
  never into this repository.

Output: ONE JSON file at the path in your brief, valid JSON, no comments, in the SCHEMA_COMMON.md envelope.
Validate it with: `python3 -c "import json,sys;json.load(open(sys.argv[1]))" <path>`
Finish with a 5-line summary: records, makers covered, fields most often missing, prices found, blocked sites.
