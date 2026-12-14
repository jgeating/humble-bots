# Robot arm library

Owner request 2026-12-13. Same layout and rules as `../actuators/`; shared code in `../common/` (README there).

| File | Role |
|---|---|
| `SCHEMA.md` | record format, field list, derived figures of merit, actuator link |
| `COVERAGE.md` | search spaces, unsearchable spaces, stop rule |
| `prompts/sweep_common.md`, `prompts/manual_hunt.md` | briefs for sweep and manual-hunt agents |
| `libraries/arms/drops/claude/` | Claude's drops (`claude_n_<space>_YYYYMMDD.json`); Gemini's and ChatGPT's beside it in `drops/gemini/`, `drops/chatgpt/` |
| `build_arms.py` | merge, plausibility flags, actuator links, figures of merit → `data/arms.json`, `data/registry.json`, `explorer/` |
| `manual_gaps.py` | ranked family gaps → `reviews/manual_gaps.md` |
| `fetch_images.py`, `photos/` | thumbnails and their by-eye review (`photos/REVIEW.md`, `photos/rejects.txt`) |
| `reviews/` | spot checks (`*_spotcheck.md`, findings as flags in `*_spotcheck_flags.json`), link check, gaps |
| `explorer/index.html` | the page: reach vs payload, payload/mass, price; hover photo; per-value sources |

    python3 libraries/arms/build_arms.py --check
    python3 libraries/common/linkcheck.py libraries/arms/data/arms.json arms --strict
    python3 libraries/arms/manual_gaps.py
    python3 libraries/arms/fetch_images.py --raw <scratch>   # network; then review per photos/REVIEW.md

Kick-off caveat (2026-12-13): the first six sweeps ran while the session's page fetcher was blocked, so their values
come from web-search summaries (`basis:search_summary`, hollow dots). Two datasheet passes then read maker pages and
merged onto those rows; a spot check of 30 found the summary values matched readable pages, with misses and
unsupported values flagged per record.
