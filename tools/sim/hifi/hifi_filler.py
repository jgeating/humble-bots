#!/usr/bin/env python3
"""Low-priority high-fidelity lane on the workstation (owner's rule, 2026-11-27): hi-fi jobs run only on cores no active
study wants, and give them back within a minute when one is waiting.

Hi-fi jobs are ordinary Slurm batch jobs submitted held (`sim submit --hifi`: name prefix `hifi-`, `--hold`,
`--requeue`). Slurm here has no preemption and no usable priority weights (PreemptType none, all PriorityWeight* 0, and
changing that needs root), so this filler, run every minute from simagent's crontab, does the scheduling:

  1. An active (non-hifi) job is waiting for resources and hi-fi jobs are running: requeue-hold the youngest hi-fi
     job(s) until the oldest waiting active job fits. A requeued job restarts from its first step later; keep hi-fi
     jobs short (tens of minutes) so little work is lost.
  2. No active job is waiting and no released hi-fi job is still pending: release the oldest held hi-fi job if it fits
     in the free cores and memory now. One per tick.

Standard library only. Every action goes to stdout (cron appends it to hifi.log). `--dry-run` prints what it would do.
"""
from __future__ import annotations

import subprocess
import sys
import time

PREFIX = "hifi-"
WAITING = {"Resources", "Priority", "None", ""}     # reasons of an active job that is ready to run but has no room


def is_held(reason: str) -> bool:
    """User hold ("JobHeldUser") or a requeue-hold ("job requeued in held state")."""
    return reason.startswith("JobHeld") or "held" in reason.lower()


def run(*cmd: str) -> str:
    return subprocess.run(cmd, check=True, text=True, capture_output=True).stdout


def mem_mb(s: str) -> int:
    n, u = (s[:-1], s[-1]) if s[-1] in "KMGT" else (s, "M")
    return int(float(n) * {"K": 1 / 1024, "M": 1, "G": 1024, "T": 1024 ** 2}[u])


def jobs() -> list[dict]:
    out = run("squeue", "-h", "-o", "%i|%j|%T|%r|%C|%m|%S|%V")
    rows = []
    for line in out.splitlines():
        i, name, state, reason, cpus, mem, start, submit = line.split("|")
        rows.append({"id": int(i), "name": name, "state": state, "reason": reason, "cpus": int(cpus),
                     "mem": mem_mb(mem), "start": start, "submit": submit, "hifi": name.startswith(PREFIX)})
    return rows


def free() -> tuple[int, int]:
    kv = dict(f.split("=", 1) for f in run("scontrol", "show", "node", "-o").split() if "=" in f)
    cpus = int(kv.get("CPUEfctv", kv["CPUTot"])) - int(kv["CPUAlloc"])
    mem = int(kv["RealMemory"]) - int(kv.get("MemSpecLimit", 0) or 0) - int(kv["AllocMem"])
    return cpus, mem


def log(msg: str) -> None:
    print(time.strftime("%Y-%m-%d %H:%M:%S"), msg, flush=True)


def tick(dry: bool) -> None:
    js = jobs()
    cpus, mem = free()
    waiting = sorted((j for j in js if not j["hifi"] and j["state"] == "PENDING" and j["reason"] in WAITING),
                     key=lambda j: j["id"])
    running = sorted((j for j in js if j["hifi"] and j["state"] == "RUNNING"), key=lambda j: j["start"], reverse=True)
    if waiting:
        need = waiting[0]
        for j in running:
            if cpus >= need["cpus"] and mem >= need["mem"]:
                break
            log(f"yield: requeue-hold {j['id']} {j['name']} for active {need['id']} {need['name']}")
            if not dry:
                run("scontrol", "requeuehold", str(j["id"]))
            cpus, mem = cpus + j["cpus"], mem + j["mem"]
        return
    if any(j["hifi"] and j["state"] == "PENDING" and not is_held(j["reason"])
           and j["reason"] != "Dependency" for j in js):
        return                                          # a released hi-fi job is still starting
    held = sorted((j for j in js if j["hifi"] and j["state"] == "PENDING" and is_held(j["reason"])),
                  key=lambda j: j["id"])
    for j in held:
        if j["cpus"] <= cpus and j["mem"] <= mem:
            log(f"fill: release {j['id']} {j['name']} ({j['cpus']} cores, {j['mem'] // 1024} GB; free {cpus} cores, {mem // 1024} GB)")
            if not dry:
                run("scontrol", "release", str(j["id"]))
            return


if __name__ == "__main__":
    try:
        tick("--dry-run" in sys.argv)
    except subprocess.CalledProcessError as exc:
        log(f"error: {' '.join(exc.cmd)}: {exc.stderr.strip()}")
        sys.exit(1)
