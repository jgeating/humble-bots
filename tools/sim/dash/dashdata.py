"""dashdata: builds the dashboard's JSON from metrics.sqlite, Slurm accounting, job cgroups and run folders.

Allocation and queue history come from Slurm accounting (sacct), so they reach back to the first job even
before the recorder ran. Busy cores, memory in use, clock and temperature come from the recorder's
one-minute rows, and before those existed from sysstat's ten-minute rows (marked "sar").
"""
import glob
import json
import os
import sqlite3
import subprocess
import threading
import time
from datetime import datetime

RUNS = "/srv/sim/runs"
HEALTH = "/srv/sim/health/health.json"
RANGES = {"24h": (86400, 60), "7d": (7 * 86400, 900), "30d": (30 * 86400, 3600), "all": (None, 3600)}
FIELDS = "JobID,JobName,User,State,Submit,Eligible,Start,End,ElapsedRaw,AllocCPUS,ReqMem,TotalCPU,ExitCode,WorkDir"
HARDWARE = {   # sim/PC_SPEC.md and lscpu; theoretical bandwidth = 8 channels x 2400 MT/s x 8 bytes
    "cpu": "AMD Threadripper PRO 3945WX, 12 cores (Zen 2), 2 CCDs / 4 CCXs, 64 MB L3",
    "memory": "128 GB DDR4-2400 ECC, 8 x 16 GB, all 8 channels",
    "mem_bw_theory_gbs": 153.6, "ccds": 2, "cores": 12, "slurm_cores": 10,
}
_cache, _lock = {}, threading.Lock()


def run(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=30).stdout
    except (OSError, subprocess.TimeoutExpired):
        return ""


def epoch(s):
    return None if s in ("", "Unknown", "None", "N/A") else int(datetime.fromisoformat(s).timestamp())


def seconds(s):
    days, _, s = s.rpartition("-")
    parts = [float(x) for x in s.split(":")]
    while len(parts) < 3:
        parts.insert(0, 0.0)
    return (int(days) if days else 0) * 86400 + parts[0] * 3600 + parts[1] * 60 + parts[2]


def mem_mb(s):
    s = s.rstrip("nc")
    scale = {"K": 1 / 1024, "M": 1, "G": 1024, "T": 1024 * 1024}
    return float(s[:-1]) * scale[s[-1]] if s and s[-1] in scale else float(s or 0)


def cgroup(job_id):
    """CPU seconds and peak memory of a running job, from its cgroup."""
    for d in glob.glob(f"/sys/fs/cgroup/system.slice/*slurmstepd.scope/job_{job_id}"):
        try:
            usec = int(open(f"{d}/cpu.stat").readline().split()[1])
            peak = int(open(f"{d}/memory.peak").read()) / 2**20
            return usec / 1e6, peak
        except (OSError, ValueError, IndexError):
            pass
    return None, None


def jobs(since):
    names = FIELDS.split(",")
    out = {}
    text = run(["sacct", "-a", "-n", "-P", "-S", datetime.fromtimestamp(since).strftime("%Y-%m-%dT%H:%M:%S"),
                "-o", FIELDS])
    for line in text.splitlines():
        f = dict(zip(names, line.split("|")))
        base, _, step = f["JobID"].partition(".")
        if step:
            if base in out:
                out[base]["cpu_s"] = max(out[base]["cpu_s"], seconds(f["TotalCPU"]))
            continue
        out[base] = {"id": int(base), "name": f["JobName"], "user": f["User"], "state": f["State"].split()[0],
                     "submit": epoch(f["Submit"]), "eligible": epoch(f["Eligible"]), "start": epoch(f["Start"]),
                     "end": epoch(f["End"]), "elapsed": int(f["ElapsedRaw"] or 0), "cores": int(f["AllocCPUS"] or 0),
                     "req_mem_mb": mem_mb(f["ReqMem"]), "cpu_s": seconds(f["TotalCPU"]), "exit": f["ExitCode"],
                     "run": os.path.basename(f["WorkDir"]) if f["WorkDir"].startswith(RUNS) else None,
                     "mem_peak_mb": None}
    for j in out.values():
        if j["state"] == "RUNNING":
            j["cpu_s"], j["mem_peak_mb"] = cgroup(j["id"])
        elif j["run"]:
            try:
                s = json.load(open(f"{RUNS}/{j['run']}/summary.json"))
                j["mem_peak_mb"] = s["resources"].get("mem_peak_mb")
                if j["cpu_s"] < 1:                    # cancelled jobs lose their step accounting in sacct
                    j["cpu_s"] = s["resources"].get("cpu_time_s") or j["cpu_s"]
            except (OSError, ValueError, KeyError):
                pass
        if j["state"] == "PENDING":
            j["cores"] = j["cores"] or 0
        busy_s = (j["elapsed"] or 0) * j["cores"]
        j["cpu_eff"] = round(j["cpu_s"] / busy_s, 3) if j["cpu_s"] and busy_s else None
    return sorted(out.values(), key=lambda j: j["submit"] or 0)


def overlap(a, b, lo, hi):
    return max(0, min(b, hi) - max(a, lo))


def job_series(js, t, bucket, now):
    """Bucket averages of cores and memory handed out, and of jobs waiting (for cores, or for another job)."""
    alloc, mem, wait_res, wait_dep = ([0.0] * len(t) for _ in range(4))
    for j in js:
        start, end = j["start"], j["end"] or now
        # Eligible is Unknown while a dependency holds the job, and stays so if it is cancelled before it runs.
        eligible = j["eligible"] or (j["submit"] if start else end)
        for i, b0 in enumerate(t):
            b1 = b0 + bucket
            if start and start < b1 and end > b0:
                frac = overlap(start, end, b0, b1) / bucket
                alloc[i] += j["cores"] * frac
                mem[i] += j["req_mem_mb"] * frac
            first = start or j["end"] or now                    # never started: waited until cancelled
            if j["submit"] and j["submit"] < b1 and first > b0:
                wait_dep[i] += overlap(j["submit"], min(eligible, first), b0, b1) / bucket
                wait_res[i] += overlap(max(eligible, j["submit"]), first, b0, b1) / bucket
    r = lambda xs: [round(x, 3) for x in xs]
    return r(alloc), r(mem), r(wait_res), r(wait_dep)


def recorded(db, t, bucket, since):
    """Busy cores, memory in use, temperature and clock per bucket: recorder rows first, sysstat before them."""
    by = {}
    q = (f"SELECT (ts/{bucket})*{bucket}, avg(busy_slurm), avg(mem_used_mb), max(tctl), avg(mhz), avg(busy_res) "
         "FROM samples WHERE ts>=? GROUP BY 1")
    for b, busy, mu, tc, mhz, res in db.execute(q, (since,)):
        by[b] = {"busy": busy, "mem": mu, "tctl": tc, "mhz": mhz, "res": res, "src": "rec"}
    first = db.execute("SELECT min(ts) FROM samples").fetchone()[0] or 2**40
    # A sysstat row is the average of the 10 minutes before its time stamp: spread it over those buckets.
    q = "SELECT ts, busy_all, mem_used_mb FROM sar WHERE ts>=? AND ts<? ORDER BY ts"
    for ts, busy, mu in db.execute(q, (since - 600, first)):
        for b in range((ts - 600) // bucket * bucket, ts, bucket):
            by.setdefault(b, {"busy": busy, "mem": mu, "tctl": None, "mhz": None, "res": None, "src": "sar"})
    col = lambda k, nd=2: [None if by.get(b, {}).get(k) is None else round(by[b][k], nd) for b in t]
    return {"busy": col("busy"), "busy_res": col("res"), "mem_used_mb": col("mem", 0), "tctl": col("tctl", 1),
            "mhz": col("mhz", 0), "src": [by.get(b, {}).get("src") for b in t]}


def union_h(spans, lo, hi):
    """Hours inside [lo, hi] covered by at least one of the (start, end) spans."""
    total, reach = 0, lo
    for a, b in sorted((max(a, lo), min(b, hi)) for a, b in spans if b > lo and a < hi):
        if b > reach:
            total += b - max(a, reach)
            reach = b
    return total / 3600


def kpis(js, series, bucket, lo, now, cores):
    hours = (now - lo) / 3600
    cap = cores * hours
    alloc_h = sum(j["cores"] * overlap(j["start"], j["end"] or now, lo, now) for j in js if j["start"]) / 3600
    known = [(b, s) for b, s in zip(series["busy"], series["alloc"]) if b is not None]
    busy_h = sum(min(b, cores) for b, _ in known) * bucket / 3600
    cover_h = len(known) * bucket / 3600
    started = [j for j in js if j["start"] and j["start"] >= lo]
    res_wait = [j["start"] - (j["eligible"] or j["start"]) for j in started]
    done = [j for j in js if j["end"] and j["end"] >= lo]
    ran = [(j["start"], j["end"] or now) for j in js if j["start"]]
    idle_h = hours - union_h(ran, lo, now)
    waits = []
    for j in js:
        first = j["start"] or j["end"] or now
        eligible = j["eligible"] or (j["submit"] if j["start"] else first)
        waits.append((max(eligible, j["submit"] or eligible), first))
    backlog_h = union_h(waits, lo, now)
    return {"hours": round(hours, 1), "capacity_core_h": round(cap, 1), "alloc_core_h": round(alloc_h, 1),
            "alloc_pct": round(100 * alloc_h / cap, 1) if cap else None,
            "busy_core_h": round(busy_h, 1), "busy_cover_h": round(cover_h, 1),
            "busy_pct": round(100 * busy_h / (cores * cover_h), 1) if cover_h else None,
            "jobs_started": len(started), "jobs_done": len(done),
            "jobs_failed": sum(1 for j in done if j["state"] not in ("COMPLETED", "CANCELLED")),
            "res_wait_mean_min": round(sum(res_wait) / len(res_wait) / 60, 1) if res_wait else None,
            "res_wait_max_min": round(max(res_wait) / 60, 1) if res_wait else None,
            "backlog_h": round(backlog_h, 1), "idle_h": round(idle_h, 1)}


def node():
    text = run(["scontrol", "show", "node", "-o"])
    n = dict(kv.split("=", 1) for kv in text.split() if "=" in kv)
    mem_total = int(n.get("RealMemory", 0)) - int(n.get("MemSpecLimit", 0) or 0)
    return {"state": n.get("State"), "cores": int(n.get("CPUEfctv", HARDWARE["slurm_cores"])),
            "cores_alloc": int(n.get("CPUAlloc", 0)), "mem_mb": mem_total, "mem_alloc_mb": int(n.get("AllocMem", 0))}


def queue():
    out = []
    for line in run(["squeue", "-h", "-o", "%i|%j|%T|%C|%m|%M|%r|%E"]).splitlines():
        i, name, state, cores, mem, elapsed, reason, dep = line.split("|", 7)
        out.append({"id": int(i), "name": name, "state": state, "cores": int(cores), "mem": mem, "elapsed": elapsed,
                    "reason": reason, "dependency": dep if dep != "(null)" else ""})
    return out


def scaling():
    found = sorted(glob.glob(f"{RUNS}/scaling-*/raw/scaling.json"), key=os.path.getmtime)
    if not found:
        return None
    d = json.load(open(found[-1]))
    d["run"] = found[-1].split("/")[-3]
    return d


def build(db_path, rng):
    span, bucket = RANGES[rng]
    now = int(time.time())
    db = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True, timeout=30)
    firsts = [db.execute(f"SELECT min(ts) FROM {t}").fetchone()[0] for t in ("samples", "sar")]
    js = jobs(now - span - 3 * 86400 if span else 0)
    firsts.append(min((j["submit"] for j in js if j["submit"]), default=None))
    origin = firsts[2] or firsts[0] or now          # in service since the first Slurm job
    lo = max(origin, now - span) if span else origin
    t = list(range(lo // bucket * bucket, now, bucket))
    alloc, mem, wait_res, wait_dep = job_series(js, t, bucket, now)
    series = {"t": t, "alloc": alloc, "mem_alloc_mb": [round(m) for m in mem], "wait_res": wait_res,
              "wait_dep": wait_dep, **recorded(db, t, bucket, lo)}
    n = node()
    health = {}
    try:
        h = json.load(open(HEALTH))
        health = {k: h.get(k) for k in ("written", "ok", "problems", "uptime_hours", "temperatures_c", "disk")}
    except (OSError, ValueError):
        pass
    db.close()
    shown = [j for j in js if (j["end"] or now) >= lo]
    return {"now": now, "range": rng, "bucket_s": bucket, "since": lo, "hardware": HARDWARE, "node": n,
            "queue": queue(), "health": health, "series": series,
            "kpi": kpis(js, series, bucket, lo, now, n["cores"]), "jobs": shown[-300:], "scaling": scaling()}


def cached(db_path, rng):
    rng = rng if rng in RANGES else "7d"
    with _lock:
        hit = _cache.get(rng)
        if hit and time.time() - hit[0] < 30:
            return hit[1]
    data = build(db_path, rng)
    with _lock:
        _cache[rng] = (time.time(), data)
    return data
