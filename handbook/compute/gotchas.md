---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - tools/sim/hifi/README.md
  - workstation set-up, 2026-11-26 to 2026-12-16
---

# Compute: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Slurm has no preemption without root

**Symptom:** low-priority jobs block active studies.
**Cause:** preemption and priority weights need root to configure.
**Workaround:** a cron filler that releases held `hifi-` jobs into free resources and requeue-holds the youngest when active work waits ([hi-fi lane](../../tools/sim/hifi/README.md)).

## Slurm config regeneration refuses with queued jobs

**Symptom:** the genconf step won't apply.
**Cause:** jobs are queued.
**Workaround:** wait for the queue to drain, or apply with `--force` knowingly; restart services that read the reserved-core list afterwards.

## Timed-out shell calls leave solvers running

**Symptom:** the machine stays loaded after an agent's command timed out.
**Cause:** the shell call ends; its Python child does not.
**Workaround:** after any timeout, find and stop the child process.

## Cross-session messages held

**Symptom:** a message between two agent sessions never arrives.
**Cause:** the sessions run in different permission modes.
**Workaround:** run both in the same mode, or relay through a file or the room.

## Results uploaded with the case

**Symptom:** slow submits, bloated run folders.
**Cause:** output fields written inside the case directory.
**Workaround:** write large outputs outside the case folder.
