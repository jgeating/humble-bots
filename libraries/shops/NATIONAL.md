# Machine shops across the USA and Canada: the plan

The owner asked on 2026-12-16 to grow the list from Greater Boston to every machine shop in the USA and Canada. The
US alone has roughly 17,000 machine-shop establishments (Census NAICS 332710), so this runs as waves, not one sweep.

## What limits a wave

Search agents share about 200 web searches per run. Directories with the best lists (Thomasnet, GlobalSpec, Yellow
Pages, Manta) refuse automated reading. So discovery leans on sources that can be fetched page by page without
searching: town and state pages of fetchable directories (cmac.ws, MacRae's Blue Book, federal contractor listings
such as govconinabox), state manufacturing directories, association member lists (NTMA, PMPA, AMT, CME in Canada),
the Canadian Company Capabilities directory, and guessing shop domains from names.

## Waves

| Wave | Scope | Goal |
|---|---|---|
| 1 | New England rest (CT, rest of MA, NH, VT, ME, RI) and New York | Every shop with a site; machine lists read |
| 2 | Great Lakes manufacturing belt (OH, MI, IN, IL, WI, PA) and Ontario | Same |
| 3 | South and West (TX, CA, AZ, CO, WA, OR, NC, SC, GA, FL, MN) and Quebec, BC, Alberta | Same |
| 4 | Remaining states and provinces | Same |
| Each wave, second pass | Directory-only leads | Find the site, read the equipment and industries pages |

Each region gets its own drop (`claude_n_us-<region>_<date>.json`) by the local brief (`prompts_local.md`) with the
region swapped. The map grows to North America: US states and Canadian provinces as outlines, towns only where
zoomed in (a second basemap file).

## Order inside a wave

Shops that publish an equipment list first (they carry the data the owner asked for), then shops that name robotics
or automation among their markets, then the rest.

Status (2026-12-18): the owner wants this run only by Gemini. Wave 1 is briefed to Gemini in
`prompts_gemini_wave1.md`; its drops land in `drops/gemini/`. Claude merges them and grows the map to North America
(`make_basemap.py`) once they arrive.
