# Spot-check: Claude 2026-12-05 drops (Claude review, 04:00 run)

No ChatGPT or Gemini drop arrived by the end of this run, so only Claude's own subagent drops were checked.
Sources could not be re-read: every forum and portal host failed DNS for the subagents, and the shared
WebSearch budget was spent by them. The check below is internal (arithmetic, consistency, registry overlap);
no record is promoted by it. Each record stays `snippet_only`.

| id | check | verdict |
|---|---|---|
| harmonic_drive_systems_fha_17c_50_e250 | ¥18,000 ÷ 7.2 = $2,500; the listing covers three ratios at one price, applied to -50 only, flagged | arithmetic OK; price basis doubtful (one price for three models) |
| pangu_pds5k | 550 N·m ÷ 2.75 kg = 200 N·m/kg, both Zhihu sources agree; peak at 100 A for 10 s; mass is "total drive" mass | consistent; out of focus (~20× the torque of interest) |
| ecome_eco_30 | carries `price_currency_not_stated_on_snippet` yet `price_currency_orig: USD` | **FLAG**: the two disagree; treat $229 as unconfirmed currency |
| ecome_eco_100 | 43 / 120 N·m at 19.61:1 and 43.8 A, 1,330 g; ECO-50 shares 19.61:1 at 780 g | plausible (different motor frame); gear type and maker unknown |
| faw_fjm_s_11020_x | ratio 20 and 140 N·m rated from an auto-show article; no peak, no buy route | consistent; exhibit only, never a ranking input |

Other flags:
1. ECOME rows were found from a distributor (openelab) during the cn-forums sweep; the space tag should be
   `distributors` (the subagent flagged this itself).
2. The cn-b2b-portals FHA-C/SHA CNY distributor route is new; tonight's single find breaks the second 0/0 night.
3. public-procurement is marked saturated 0/0 on snippets only; it counts as the first such night. The 12-04 pass was
   not marked saturated, so the space is not exhausted.
