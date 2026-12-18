---
owner: library-master
status: working
last_reviewed: 2026-12-18
sources: [libraries/vendors/README.md, libraries/vendors/RANKING.md, libraries/vendors/SCORING.md, libraries/shops/SCHEMA.md, libraries/shops/VALUE.md, libraries/shops/NATIONAL.md]
---

# Vendor lists: Components, Systems and Manufacturing

**Use it when:** adding vendors or shops, re-ranking them, or growing either list.
**Result you get:** `libraries/vendors` (the Components, Systems page) and `libraries/shops` (the Manufacturing page),
both rebuilt from drops and published through the release gate.

## How the two lists are built

| | Components, Systems (`libraries/vendors`) | Manufacturing (`libraries/shops`) |
|---|---|---|
| Record | a company that makes, resells or lists robot parts | a machine shop, finisher, network or digital factory |
| Drops | `drops/claude/claude_n_<space>_<date>.json`, `vendors[]` (SCHEMA.md) | same path, `shops[]` (SCHEMA.md); machine catalog drops carry `models[]` |
| Build | `python3 build_vendors.py` | `python3 build_shops.py` (also writes `data/models.json` through `catalog.py`) |
| Merge key | website domain, then name key, then `aliases.json` | website domain, then name key; a resolve drop names the shop exactly and adds `resolves` |
| Ids | `data/ids.json`, stable once published | same |
| Owner's word | `owner_review.json`, applied last | `review.json` (`not_shop`) |
| Default order | `rank` (RANKING.md): web familiarity, robot-part fit, major brands resold | `fit` (robot parts, distance) beside `value` (VALUE.md: likely to quote low) |

## Steps

1. **Discovery sweep.** Write a brief (see `shops/prompts_*.md`, `extrusions/prompts/vendor_sweep.md`): scope, the
   schema path, the drop path, a search cap per agent, "cite a page per record, null beats a guess, never log in,
   submit forms or accept terms". One agent per region or category; give each its own scratch folder.
2. **Resolve pass.** Directory-only leads (no website) go to resolve agents in batches of about 45:
   guess domains and fetch them first, search only when guessing fails (`shops/prompts_resolve.md`).
   A record they cannot place gets `status` `not_found`, `no_site`, `closed` or `acquired:<by>`, never deleted.
3. **Profiles and brands.** Vendor blurbs, B2B/B2C and own vs resale come from the vendor's own pages (space
   `profiles`). Brands a reseller carries come best from each brand's own where-to-buy page (space
   `brand-resellers`); that sweep's notes are working notes and never shown (`WORK_NOTE_SPACES`).
4. **Familiarity.** Download the public Tranco top-million list and run `python3 vendors/popularity.py <csv> <list id>`
   (shared hosts such as github.io never count), then rebuild.
5. **Machine catalog.** Split the shops' maker + model pairs into batches of about 170 (`prompts_models.md`); agents fill
   axes, travels, spindle and the maker's page and photo URL from maker pages. Then
   `python3 shops/check_images.py` (keeps only photos that load) and
   `<cad venv>/bin/python3 shops/fetch_images.py --raw <scratch>`, which writes `shops/img/<sha16>.webp` and
   `shops/data/thumbs.json`. The page loads only those local files.
6. **Release** from your own worktree on `origin/main`, one or two features per release
   ([publishing](publishing.md), site rules in `site/qa/RULES.md`).

## Check it worked

- Both builds print `problems 0` (vendors) and a shop count with no unknown process, industry or machine type.
- Components opens with the vendors a robotics engineer knows near the top (Seeed Studio, RobotShop, Génération
  Robots, MyBotShop); Manufacturing opens on All with every filter folded, and Value puts small Haas-class shops
  without heavy certifications first.
- No file under `libraries/` names a `/Users/` path, a scratch path or a person.

## Open work (2026-12-18)

- Manufacturing across the USA and Canada in waves (`shops/NATIONAL.md`): Gemini only (owner, 2026-12-18), wave 1 in
  `shops/prompts_gemini_wave1.md`. Claude merges the drops and grows the map to North America when they arrive.
- Gear makers, stage 2: Gemini only (owner, 2026-12-18), `shops/prompts_gemini_gears2.md`.
- Cost calibration (`shops/VALUE.md`) is parked: no quotes for now (owner, 2026-12-18).
- Brand list: merge near-duplicate brand spellings that differ by more than a suffix (for example "Seeed" and
  "Seeed Studio"); de-duplicate `maker_behind`.
- About 1,000 vendors still have no profile (blurb, B2B/B2C); forum digging for each vendor's niche has not started.
