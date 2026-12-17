---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-26 to 2026-12-10]
---

# Parts libraries: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-10 **A project's own target design appeared among the bought products** → libraries hold bought products only; an own-work filter in the builder.
- 2026-12-10 **Colour-by used one neutral scale for metrics with a clear good direction** → good/bad metrics run red (bad) to green (good); neutral fields keep viridis.
- 2026-12-09 **Agent asked the owner where a spec table came from** → find the source document yourself first; the user manual carries the motor constants and inertia that the figures of merit need ([manual hunt](methods/manual-hunt.md)).
- 2026-12-08 **Estimated Km values sat among published ones** → removed every estimate; real data only, derived only from published numbers.
- 2026-12-08 **"Lacks it" drawn as a yellow dash read as "has it"** → green ✓ has, red ✕ lacks, dashed ? unknown.
- 2026-12-08 **Families grouped by name prefix were wrong** → family = maker's marketed series, then model (size), then variant, assigned by a reasoning agent; name rule only as fallback.
- 2026-12-08 **Owner easily found photos the library lacked; some links were dead** → nightly photo review with numbered rules; a borrowed family photo is a gap to close; nightly link check, no 404s.
- 2026-12-08 **Page performance dropped with the full data set** → ship a minified core file for first paint and load notes/sources/links after; table pages plotted points only.
- 2026-11-28 **Two tabs of the same explorer drifted apart in features** → one record shape and one code path for every tab; per-tab config only.
- 2026-11-26 **Sweeps kept only the plotted fields** → collect every published number, plotted or not.
- 2026-11-26 **Single-pass searches missed makers** → coverage spaces, a stop rule, and nightly multi-agent sweeps at high effort until saturated.
