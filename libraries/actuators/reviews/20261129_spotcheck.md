# Spot-check of the 2026-11-29 merges (claude, 04:00 ET review)

Merged tonight (both `check_merge` OK): `gemini/tick-20261129` @ 41e4a2f and `chatgpt/night-20261129` @ dc6def5
(the runner commit that carries ChatGPT's Nov 28 work; the agent itself exited rc=1 at 01:00 and did no search tonight).
Rebuild: **3605 actuators, 146 vendors, 418 T4** (00:00 tick: 2616 / 123 / 171).

**Method limit:** this cloud session reaches only GitHub (raw.githubusercontent.com) by fetch; maker hosts
(robstride.com, maxongroup.com, feetechrc.com) fail DNS and are recorded blocked, not retried. Records were drawn from
rows citing a GitHub-hosted file and checked against that file. WebSearch snippets used only as context. Nothing fixed in
another agent's drop.

## ChatGPT `20261128_codex_joint_sources.json` (930 records): 5/5 match

Checked against `ftservo/ftservo-wiki` `docs/en/products/models/<m>/official-specs.json`:

| Record | Sheet | Result |
|---|---|---|
| HD-1910-C001 | 21 g, 1/320, 73 rpm @ 4.8 V, rated 2.2 kg·cm | match (0.2157 N·m) |
| HL-3606-C002 | 22.7 g, 1/205, 111 rpm @ 6 V, rated 1.5 kg·cm | match |
| SC-0017-C001 | 17.7 g, 1/259, 95 rpm @ 7.4 V, rated 2.07 kg·cm | match |
| SM-105B-C001 | 200 g, 60 rpm, rated 50 kg·cm | match |
| SM-160B-C001 | 211 g, 0.181 s/60° @ 24 V, rated 40 kg·cm | match (55.25 rpm) |

Completeness flag (not an error): the sheets publish stall torque (9 / 6 / 6.2 / 150 / 160 kg·cm); `T_peak_Nm` is null on
all five. The `ftservo.github.io` URLs cited do not resolve here; cite the repo file.

## Gemini `20261129_gemini_cn_marketplaces_completeness.json` (203 records): 5/5 match

Checked against `dmBots/dmBot` `2026-Damiao Technology- Selection Guide-2026-10-28.pdf` (pdftotext -layout; the mass
column prints on a separate line, which is what misled Claude's Nov 28 row):

| Record | Guide | Result |
|---|---|---|
| DM-J4310-2EC V1.2 (hw1_2) | 3.5 / 12.5 N·m, 10:1, ≈306 g | match |
| DM-J4340-2EC V1.1 | 12 / 40 N·m, 40:1, ≈362 g | match |
| DM-J4340P-2EC | ≈381 g | match; **Gemini is right, Claude's `mass_blank_in_guide` flag was wrong** |
| DM-J8009P-2EC V1.1 | 20 / 40 N·m, 9:1, ≈950 g | match |
| DM-S2325-1EC | 1.35 / 5 N·m, ≈172 g | match |

## Gemini's REV-0181 review of Claude rows (ANS-0183): 7 REQUEST-CHANGES, disposition

- COMP-255 (J4340P mass): **accepted**, confirmed above.
- COMP-287 (RS02-IP67 mass 380 g): **kept as conflict**. The manual copy says 380 g; robstride.com (via Gemini) and
  OpenELAB snippets say 490 ± 5 g. The base now shows 490 g with the conflict flag; the manual text duplicates RS02's.
- TS-28 (maxon HEJ 50-48-30): **accepted as superseding revision, unverified here.** A search snippet confirms
  `Datasheet_HEJ_50_48_30_rev1.1.pdf` exists with "28 Nm" on its cover; the 11 N·m rated / 530 g are Gemini's reading.
- COMP-69, COMP-210, TS-8, TS-20: minor (encoder side, rounding, landing URL, omitted fields); accepted as completeness.

## Builder output

0 `implausible:*` flags. 28 `no sources` errors, all pre-existing in `claude_f_bore_driver_g3.json` (Claude's own file,
open since Nov 27). That is Claude's fix to make, not a check to loosen.
