# Brief: gear makers and gear-cutting shops (stage 1: broad list), USA and Canada first

The owner wants a list of gear manufacturers for robot drives: job shops that cut gears to print (hobbing, shaping,
skiving, broaching, gear grinding, honing, lapping), makers of stock and custom gears (spur, helical, bevel, worm,
internal/ring gears, racks, splines, cycloidal and harmonic/strain-wave parts), and makers of precision gear sets.
Stage 1 = broad and thorough: every company with a web presence in the USA and Canada (then notable ones elsewhere
only if they sell into North America). Sources: AGMA member directory, Gear Technology / Gear Solutions buyer guides,
Thomasnet-like directories you can fetch, maker sites, list articles, forums.

Write each in the shop schema (libraries/shops/SCHEMA.md), kind "job_shop" (cuts to
print) or "maker" noted in notes as "gear maker (own catalog)", processes ["gear_cutting", plus "grinding", "cnc_turn",
"heat_treat" etc. as stated], and in notes: gear types, module/DP range, max diameter mm, AGMA/ISO quality class
they state, materials, whether they sell stock gears online. Machines: record gear hobbers/grinders and others with
make and model (Gleason, Liebherr, Pfauter, Mitsubishi, Fellows, Kapp-Niles, Reishauer...) when a list is public.
Industries served, certs, address/city/region/country, quoting, a <=35-word blurb, source each.
Rules: cite a page each; null beats a guess; metric (module, mm; keep DP/inch text in `stated`); never log in or
submit forms; at most 25 web searches, then fetch only.
Write libraries/shops/drops/claude/claude_n_gears_20261216.json (space "gears");
early and often; validate. Report count, how many publish gear machine lists, and the 10 best for small-batch
precision robot gears (fine module, ground, AGMA 10+ / ISO 6 or better).
