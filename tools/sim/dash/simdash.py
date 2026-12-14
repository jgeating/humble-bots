#!/usr/bin/env python3
"""simdash: records how hard the simulation workstation works and serves a dashboard of it.

    python3 simdash.py serve [--port 8090]   sample every 5 s, write one row a minute, serve the page
    python3 simdash.py backfill              import the sysstat history (10-min CPU and memory) once

`serve` is started by simagent's crontab every minute under `flock -n`, so exactly one copy runs and a
crash or reboot heals within a minute. Rows go to metrics.sqlite next to this file (SIMDASH_DB overrides).
Standard library only; runs with the host's python3 as simagent, needs no root.

A "core" here is a physical core. Slurm hands out cores 0-9; cores 10-11 (logical CPUs 10, 11, 22, 23) are
the reserve for pvserver and logins (CoreSpecCount=2). A core counts as fully busy when its two hardware
threads add up to one busy CPU, so ten single-threaded solver threads read as ten busy cores.
"""
import argparse
import calendar
import glob
import json
import os
import sqlite3
import subprocess
import threading
import time
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

import dashdata

HERE = os.path.dirname(os.path.abspath(__file__))
DB = os.environ.get("SIMDASH_DB", os.path.join(HERE, "metrics.sqlite"))
TICK_S = 5

SCHEMA = """
CREATE TABLE IF NOT EXISTS samples (
  ts INTEGER PRIMARY KEY,        -- end of the minute, unix seconds
  busy_slurm REAL,               -- busy cores among Slurm's cores (0..10), minute average
  busy_res REAL,                 -- busy cores among the reserved cores (0..2)
  cores_alloc INTEGER,           -- cores Slurm had handed to jobs
  mem_alloc_mb INTEGER,          -- memory Slurm had handed to jobs
  mem_used_mb INTEGER,           -- MemTotal - MemAvailable
  running INTEGER, pend_ready INTEGER, pend_dep INTEGER, pend_cores INTEGER,
  tctl REAL,                     -- CPU control temperature, C
  mhz REAL                       -- mean clock of the busy Slurm cores
);
CREATE TABLE IF NOT EXISTS sar (ts INTEGER PRIMARY KEY, busy_all REAL, mem_used_mb INTEGER);
"""


def read(path):
    with open(path) as fh:
        return fh.read().strip()


def cpu_list(text):
    out = []
    for part in text.split(","):
        a, _, b = part.partition("-")
        out.extend(range(int(a), int(b or a) + 1))
    return out


def run(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=20).stdout
    except (OSError, subprocess.TimeoutExpired):
        return ""


def connect():
    db = sqlite3.connect(DB, timeout=30)
    db.executescript(SCHEMA)
    return db


def topology():
    """Physical cores in Slurm's order (by first logical CPU), each a tuple of logical CPUs, plus reserved indices."""
    seen = {}
    for path in glob.glob("/sys/devices/system/cpu/cpu[0-9]*/topology/thread_siblings_list"):
        sib = tuple(cpu_list(read(path)))
        seen[sib] = True
    cores = sorted(seen, key=lambda s: s[0])
    node = slurm_node()
    reserved = set(cpu_list(node["CPUSpecList"])) if node.get("CPUSpecList") not in (None, "", "(null)") else set()
    return cores, reserved


def slurm_node():
    text = run(["scontrol", "show", "node", "-o"])
    return dict(kv.split("=", 1) for kv in text.split() if "=" in kv)


def proc_stat():
    out = {}
    for line in read("/proc/stat").splitlines():
        if line.startswith("cpu") and line[3].isdigit():
            f = line.split()
            v = [int(x) for x in f[1:9]]
            out[int(f[0][3:])] = (sum(v), v[3] + v[4])
    return out


def tctl():
    for h in glob.glob("/sys/class/hwmon/hwmon*"):
        try:
            if read(f"{h}/name") == "k10temp":
                return int(read(f"{h}/temp1_input")) / 1000
        except OSError:
            pass
    return None


def mem_used_mb():
    m = {}
    for line in read("/proc/meminfo").splitlines():
        k, v = line.split(":")
        m[k] = int(v.split()[0])
    return (m["MemTotal"] - m["MemAvailable"]) // 1024


def queue():
    running = pend_ready = pend_dep = pend_cores = 0
    for line in run(["squeue", "-h", "-o", "%T|%C|%r"]).splitlines():
        state, cores, reason = line.split("|", 2)
        if state == "RUNNING":
            running += 1
        elif state == "PENDING":
            if reason.startswith("Dependency"):
                pend_dep += 1
            else:
                pend_ready += 1
                pend_cores += int(cores)
    return running, pend_ready, pend_dep, pend_cores


def sampler():
    cores, reserved = topology()
    db = connect()
    prev = proc_stat()
    acc_slurm = acc_res = acc_mhz = 0.0
    n = n_hot = 0
    minute = int(time.time()) // 60
    while True:
        time.sleep(TICK_S - time.time() % TICK_S)
        now = proc_stat()
        busy = {c: 1 - (now[c][1] - prev[c][1]) / max(1, now[c][0] - prev[c][0]) for c in now}
        prev = now
        core_busy = [min(1.0, sum(busy.get(c, 0) for c in sib)) for sib in cores]
        s = sum(b for i, b in enumerate(core_busy) if i not in reserved)
        acc_slurm += s
        acc_res += sum(b for i, b in enumerate(core_busy) if i in reserved)
        hot = [sib[0] for i, sib in enumerate(cores) if i not in reserved and core_busy[i] > 0.5]
        if hot:
            n_hot += 1
            acc_mhz += sum(int(read(f"/sys/devices/system/cpu/cpu{c}/cpufreq/scaling_cur_freq")) for c in hot) / len(hot) / 1000
        n += 1
        if int(time.time()) // 60 == minute:
            continue
        node = slurm_node()
        row = (minute * 60 + 60, round(acc_slurm / n, 3), round(acc_res / n, 3), int(node.get("CPUAlloc", 0)),
               int(node.get("AllocMem", 0)), mem_used_mb(), *queue(), tctl(), round(acc_mhz / n_hot) if n_hot else None)
        db.execute("INSERT OR REPLACE INTO samples VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", row)
        db.commit()
        acc_slurm = acc_res = acc_mhz = 0.0
        n = n_hot = 0
        minute = int(time.time()) // 60


def backfill():
    """Import sysstat's 10-minute CPU and memory history (the last seven days it keeps)."""
    db = connect()
    rows = 0
    for path in sorted(glob.glob("/var/log/sysstat/sa[0-9][0-9]")):
        text = run(["sadf", "-j", path, "--", "-u", "-r"])
        try:
            host = json.loads(text)["sysstat"]["hosts"][0]
        except (ValueError, KeyError, IndexError):
            continue
        ncpu = host["number-of-cpus"]
        for st in host["statistics"]:
            if "cpu-load" not in st:
                continue
            t = st["timestamp"]
            ts = calendar.timegm(time.strptime(f"{t['date']} {t['time']}", "%Y-%m-%d %H:%M:%S"))   # sadf -j writes UTC
            busy = (100 - st["cpu-load"][0]["idle"]) / 100 * ncpu      # busy logical CPUs ~ busy cores (one thread each)
            mem = st.get("memory", {}).get("memused")
            db.execute("INSERT OR REPLACE INTO sar VALUES (?,?,?)", (ts, round(min(busy, ncpu / 2), 3),
                                                                    mem // 1024 if mem else None))
            rows += 1
    db.commit()
    print(f"imported {rows} sysstat rows")


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlparse(self.path)
        static = {"/": ("index.html", "text/html; charset=utf-8"), "/index.html": ("index.html", "text/html; charset=utf-8"),
                  "/app.js": ("app.js", "text/javascript; charset=utf-8")}
        if url.path in static:
            name, ctype = static[url.path]
            body = open(os.path.join(HERE, name), "rb").read()
        elif url.path == "/api/data":
            rng = parse_qs(url.query).get("range", ["7d"])[0]
            try:
                body = json.dumps(dashdata.cached(DB, rng)).encode()
            except Exception as exc:          # a broken query must not kill the server
                self.send_error(500, str(exc))
                return
            ctype = "application/json"
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def sampler_or_die():
    """A dead sampler must end the process, so the crontab's next flock run starts a whole new one."""
    try:
        sampler()
    except BaseException:
        traceback.print_exc()
    os._exit(1)


def serve(port):
    try:                                    # stay off Slurm's cores: run where pvserver and logins run
        os.sched_setaffinity(0, set(cpu_list(read("/etc/sim/reserved-cpus"))))
        os.nice(5)
    except (OSError, ValueError):
        pass
    connect().close()
    threading.Thread(target=sampler_or_die, daemon=True).start()
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("command", choices=["serve", "backfill"])
    ap.add_argument("--port", type=int, default=8090)
    a = ap.parse_args()
    serve(a.port) if a.command == "serve" else backfill()
