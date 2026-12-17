---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-26 to 2026-11-30 (where and how to run solves)
  - tools/sim/README.md, tools/sim/hifi/README.md
---

# Compute

The simulation workstation: Slurm, the sim CLI, fast lane then hi-fi lane.

## Best current method

1. **Laptop is the brain, workstation the muscle.** Anything over about 2 minutes or more than one core goes through `sim submit` ([`tools/sim/README.md`](../../tools/sim/README.md)); the laptop runs quick checks, single-threaded geometry and figures only. Probes that might hang count too.
2. **`--dry-run` first,** then submit, then `sim wait <run_id> --fetch` as a background command.
3. **Fast lane first:** a new study's first runs take minutes, so the owner can check BCs and assumptions; overnight is the ceiling for any first campaign. Mesh refinement and GCI come after.
4. **Hi-fi twin on idle cores:** submit the finer version with `--hifi` (held, requeueable, displaced by active jobs) in chunks of tens of minutes, ordered so the first chunks already give a usable set ([`tools/sim/hifi/README.md`](../../tools/sim/hifi/README.md)). The coarse number stays the claim until the hi-fi result passes the usual checks.
5. **Size jobs by memory, not cores.** Fine 3-D meshes take ~17-18 GB each; budget runtime from a measured per-step time.
6. **`sim keep`** any run a claim or MANIFEST cites; raw results are pruned after 30 days.
7. **Images before interactive viewers:** render stills and slider frame sequences headless (ParaView `pvpython`, PyVista `off_screen`); the interactive GUI (pvserver) is the last resort.
8. **Kill what you started.** After a timed-out shell call, find and stop its solver child process.

## Methods

None yet beyond the tool docs linked above: add `methods/<name>.md` from [`_templates/method.md`](../_templates/method.md).

## Where this knowledge lives today

To be folded in here during the harvest:

- [`tools/sim/README.md`](../../tools/sim/README.md)
- [`tools/sim/JOB_SPEC.md`](../../tools/sim/JOB_SPEC.md)
- [`tools/sim/hifi/README.md`](../../tools/sim/hifi/README.md)
