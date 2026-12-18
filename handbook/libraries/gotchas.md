---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-07 to 2026-12-09]
---

# Parts libraries: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Data file over the artifact publish limit

**Symptom:** publishing the explorer fails on one large JSON file.
**Cause:** the pretty-printed data passed the per-file limit (~32 MiB).
**Workaround:** write JSON minified (`separators=(',', ':')`) and split into a core file and a detail file loaded after first paint.

## Spec tables printed as images

**Symptom:** the manual is found but text extraction gets no motor table.
**Cause:** makers paste tables as pictures.
**Workaround:** render the page with PyMuPDF at ~220 dpi and read it by eye; flag each value `read_from_image:<field>`.

## Maker site down or rate-limited

**Symptom:** the maker's documents page returns 502 or 429.
**Cause:** small maker hosting.
**Workaround:** shop CDNs that resell the part often host the same manual; a Wayback snapshot of the documents page can reveal the storage-bucket URLs. Never retry a refusing host another way ([sweep rules](../../libraries/common/prompts/sweep_rules.md)).

## Inertia side unstated

**Symptom:** a rotor inertia looks 100× off against similar parts.
**Cause:** the manual doesn't say whether it is motor-side or output-side.
**Workaround:** decide by magnitude and flag it; never silently convert.

## Business directories refuse automated reading

**Symptom:** Thomasnet, GlobalSpec, Yellow Pages, Manta and similar return 403 or a bot check.
**Cause:** they block automated clients.
**Workaround:** use fetchable sources: association member lists, state manufacturing directories, federal contractor
listings, the brand's own where-to-buy page, and guessed shop domains. Never get past a bot check another way.

## Two agents sharing one scratch helper overwrite each other's drops

**Symptom:** one region's shops appear in another region's drop.
**Cause:** parallel agents wrote helper scripts under the same name in a shared scratch folder.
**Workaround:** give every agent its own scratch subfolder in the brief.

## A shop's machine list names no maker

**Symptom:** a fleet of 5-axis machines scores as "0% premium" in Value.
**Cause:** the shop lists counts by type only, so maker-based rules skip the rows.
**Workaround:** classify by machine type as well as maker (`shops/value.py` `tier`).

