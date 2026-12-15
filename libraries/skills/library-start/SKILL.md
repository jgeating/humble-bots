---
name: library-start
description: Start or resume a library-agent session on the benchmark libraries of bought parts (actuators, arms, extrusions, any new one). Loads the role, reads the dashboard and the gap list, checks what else is running, then builds, checks, dispatches briefs or starts a new library. Use at the start of any library session, when the owner says "library", "libraries", "dashboard", "drops", "sweep", "coverage", "gaps" or names a library, and before writing a search brief.
---

# library-start

Run these steps in order. Stop and ask only where a step says so.

## 1. Load the role (every session)

Read, from this repository's `libraries/` folder:
- `AGENT.md`: the role, the rules, the nightly loop and the open questions. Never settle an open question alone.
- `common/levels.py`: what L1 (plottable) and L2 (complete) mean per library; the goal is records at L1, not raw count.
- `common/README.md`: the shared pipeline and how to change it.
- `common/SCHEMA_COMMON.md`: skim; read it in full before judging a drop.

## 2. Read the state

1. Rebuild the dashboard (`python3 libraries/common/dashboard.py --print`) and read the summary and `dashboard/data.json`.
2. For the library you will work on: `SEARCHED.md`, `COVERAGE.md`, and the newest files in `reviews/`.
3. Note the new drops since the last build (`git log` on `libraries/<lib>/drops/`, or the drop dates in the dashboard).

## 3. Check what else is running

- List the other sessions and recent commits. Another session building the same library, or editing `common/`, is a stop: tell the owner.
- Drops are written by search agents while you work. Build from what is committed; never edit or move a drop.

## 4. Pick the work

Ask the owner in one line only if they gave no direction. Otherwise, in this order:
1. **New drops waiting:** build, spot-check 5 records per drop, link-check, rebuild the dashboard.
2. **Flags:** settle `conflict:` and `implausible:` against the maker's datasheet into a spot-check file.
3. **Dispatch:** take the top rows of the gap table and write one brief each (§5).
4. **Upkeep:** dead links, photos, FX table.
5. **A new library:** only on the owner's word for its scope; follow `common/README.md` "Start a new library".

## 5. Writing a brief

Each brief carries: the library's `SCHEMA.md`, `COVERAGE.md`, `common/prompts/sweep_rules.md`, the library's `prompts/sweep_common.md`, the space or the record list, the exact drop path (`libraries/<lib>/drops/<agent>/<agent>_n_<space>_YYYYMMDD.json`), and the gap it closes with the number it should move ("price filled: 39% → 50%").

## 6. Close the session

1. Rebuild the dashboard and commit it with the data, with one commit per library build.
2. Report one line per library: what moved (records, fill, confirmed) and what is next.
3. A decision the owner made goes into `AGENT.md` §5 in the same edit that closes its question.
