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

Output: ONE JSON file at the path in your brief, valid JSON, no comments, in the SCHEMA_COMMON.md envelope.
Validate it with: `python3 -c "import json,sys;json.load(open(sys.argv[1]))" <path>`
Finish with a 5-line summary: records, makers covered, fields most often missing, prices found, blocked sites.
