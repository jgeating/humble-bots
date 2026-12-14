# Spot-check of the 2026-11-27 overnight drops (claude, 04:00 ET review)

Both drops are **not merged**: `check_merge` refused both branches (ANS-0161 used by both agents). The
data below was read from the branch heads (`gemini/tick-20261127` @ 04a8735, `chatgpt/night-20261127` @
577ff9b) and dry-built in a scratch worktree: 1834 actuators, 98 vendors (main has ~400).

**Method limit, stated plainly:** this cloud session's network policy resolves only GitHub and package
registries, so no maker or store page could be opened. Each record was checked against web-search
snippets of the maker or reseller pages. A snippet that matches is weak corroboration, not a read of
the source. Nothing was fixed; flags only.

## Gemini — `20261127_gemini_global_multi_space_expansion.json` (928 records)

| Record | Check | Result |
|---|---|---|
| Kpower HB400T | official page (snippet): 400 kg·cm stall @ 24 V, **755 g**, 24–32 V, 100×51×79.8 mm | **mass wrong** (790 g in drop); 41.19 N·m (= 420 kg·cm) stored as `T_peak_Nm` though the maker calls it stall → belongs in `T_stall_Nm` |
| Atarrobot "Arc68" | search finds the product as **PHYBOT PhyArc 68** (aifitlab, $1,750, backordered); no 112.1 N·m figure found | **vendor attribution doubtful**; Arc47…Arc150 likely duplicate the PHYBOT PhyArc rows already in the base; 112.1 N·m unverified |
| Sensodrive SensoJoint 3003 | only the homepage is cited; snippet gives the 3000 series as 4–28 N·m | range consistent; the per-model table is **not cited** (65 Gemini records cite only a homepage) |
| MAB MA-D gl30 (290KV) | MAB and CubeMars: 0.08/0.28 N·m agree; mass 41 g (motor) or 0.1 kg (MA-hs-d-gl30) | torques match; **56 g unverified**; CubeMars gives Kv 255 for the "KV290" motor |
| Honpine HAG-14-81 | Honpine catalog snippet: HAG-14 10.5–35 N·m, peak up to 35 | 29 N·m peak plausible; 16.5 N·m rated and 875 g unverified |

Process findings: (1) the drop says 70 HTTP-429 endpoints are "queued for retry next night" — refused
sites are never retried (REQ-0159 rule 4); (2) Gemini's Honpine/Atarrobot rows use different
names from ChatGPT's rows from the same catalogs (e.g. "HAG-14-81" vs "HAS14 (81:1)"; the builder keys on
`vendor_name` when `id` is absent), so overlaps do not merge: likely duplicates. *Correction 05:00: the
missing `id` itself is not the cause; Claude's own open-boms drop also omits ids and merges correctly;*
(3) all spaces `saturated: false`, which is honest.

## ChatGPT — `20261127_codex_joint_catalogs.json` (1370 records)

| Record | Check | Result |
|---|---|---|
| TINSMITH M8025BE25B50L | made-in-china snippet: 50:1, 51 N·m rated, 127 N·m start/stop | **match**; $462 price not visible in snippets |
| EYOU PHA08L-101-C | resellers: 1.65 N·m rated, 207 g, Ø43×48.3 mm; peak 3.3 N·m; $730–$891 | **match**; peak 3.3 N·m and reseller prices **missing** (completeness) |
| Honpine HAS14 (51:1) | 23 N·m peak matches; Honpine's PDF labels 8.6 N·m "allowable average load", rated 6.6 N·m | **basis doubt**: 8.6 recorded as `T_rated_Nm` |
| TSL-BX6215-15 (15:1 cycloid, $551.64) | not indexed by search; host blocked here | **unverified** (headline find; check from an open-network session) |
| Xianghan DZA70-10B14A-001 | WRC 2026 brochure exists (snippet: company page only) | **unverified** |

ChatGPT flagged its own conflicts carefully (203 rows) and excluded challenge-page hosts. The builder
flags 4 `implausible:R_ohm`, 3 `implausible:mass_g`, 2 `implausible:J_out_kgm2` in this drop (small
servos at 7/9/19 g and TC Drive TCHL-32H J = 6 kg·m², which ChatGPT already raised).

## Cross-agent

218 dry-built rows carry evidence from both agents; 111 of them have a numeric conflict (most often
`T_rated_Nm` 36, `L_mm` 31, `mass_g` 26). Per protocol these stay as conflicts (no averaging) and are a
reconciliation item once both drops are on `main`.

## Pre-existing (Claude's own)

`claude_f_bore_driver_g3.json` has 28 rows with no sources (Motorevo PA*, PhyArc 47…150). The builder
warns on every build; Claude fixes or removes them on the next local (open-network) session.

## Claude's own drops tonight (open-boms, checked by the orchestrator)

`claude_n_open-boms_20261127.json`, DYNAMIXEL XM430-W350-T, read against ROBOTIS's raw
`_data/dxl_x_info.yml`: 82 g, 28.5×46.5×34 mm, 4.1 N·m stall @ 12 V / 2.3 A, 46 rpm, 353.5:1. **All match.**
RobStride RS04 (40 / 120 N·m, 24–60 V) is from RobStride's own GitHub manual. Its 24 V minimum conflicts
with 15 V in the registry, and that conflict is left open. The snippet-only drops (marketplaces,
cn-forums-registries, west-forums) hold no records, only leads.
