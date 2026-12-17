---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-26 to 2026-11-30
  - workstation upgrade log, 2026-12-16
---

# Compute: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-16 **After a CPU swap the reserved-CPU list pointed at the wrong cores** (SMT sibling numbering changes with core count) → regenerate the Slurm config from detected hardware, redo the reserved list, restart anything pinned to it (dashboard, pvserver).
- 2026-12-16 **The CMOS clock reset during the CPU swap** → check NTP after any hardware change.
- 2026-12-16 **A 32-core CPU reached 82-88 °C Tctl within seconds at high load** (90 °C is the health warning) → watch temperature in a night load test before trusting full-core runs.
- 2026-11-30 **A 32 h mesh probe hung the laptop (load ~30) while the workstation sat idle** → the "over 2 min or more than one core goes to the workstation" rule; kill orphaned children after a timed-out call.
- 2026-11-27 **A 12 h+ first campaign ran on unchecked assumptions** → first runs take minutes; overnight is the max for initial sims.
- 2026-11-27 **Idle workstation hours were wasted** → hi-fi lane: held fine-mesh twins released into free cores by a filler script, requeue-held when active work waits.
- 2026-11-26 **Two agent sessions (laptop and workstation) routed every setup step through the owner** → relay the owner's approvals between sessions quoting his words; bring him only installs, BIOS, reboots and passwords.
- 2026-11-22 **More parallel ngsolve jobs gave the same throughput as one 8-thread job** on a 12-core laptop (~6-7 min per 3-D rotor position) → don't re-split a running sweep; plan from measured per-step time.
