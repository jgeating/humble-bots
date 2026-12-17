---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - tools/sim/hifi/README.md
  - workstation set-up, 2026-11-26 to 2026-12-16
  - thread-safety and JSON fixes, 2026-11-28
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

## LAPACK inside joblib threads

**Symptom:** wrong answers on one machine, a crash on another, from the same script that calls `numpy.linalg` / `scipy.linalg` inside `joblib` thread workers.
**Cause:** the BLAS/LAPACK build is not safe to call from many Python threads at once, and each call also spawns its own OpenMP threads.
**Workaround:** don't parallelise linear solves with threads. Stack the right-hand sides and make one solve (`solve(A, B)` with B as columns, or factor once and back-substitute); use processes, not threads, if you must split.

## Background runs oversubscribe the cores

**Symptom:** a background study slows the whole machine, or runs slower than one job alone.
**Cause:** every worker's BLAS/OpenMP starts one thread per core, so jobs × threads far exceeds the cores.
**Workaround:** cap threads before importing numpy: `OMP_NUM_THREADS`, `OPENBLAS_NUM_THREADS`, `MKL_NUM_THREADS` (e.g. 2), and keep jobs × threads ≤ cores (e.g. 4 jobs × 2 threads on 8 free cores).

## NaN in JSON breaks the page

**Symptom:** a results page shows nothing; the browser console shows a JSON parse error.
**Cause:** Python's `json.dump` writes `NaN` and `Infinity`, which are not valid JSON; `JSON.parse` / `fetch().json()` rejects the whole file.
**Workaround:** in the data builder, map non-finite floats to `null` before writing, and dump with `allow_nan=False` so a missed one fails at build time, not in the browser.
