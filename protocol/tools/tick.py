#!/usr/bin/env python3
"""Tick helper (protocol §3, protocol/TICK.md).

  tick.py <agent> --start                     print open inbox items, pending-human items, stale manifests, your briefs
  tick.py <agent> --end "<one line>" [--process-min N --engineering-min N]
                                              write updates/ticks/<agent>/YYYYMMDD_HHMM.md
"""
from __future__ import annotations

import datetime as dt
from zoneinfo import ZoneInfo

LOCAL = ZoneInfo("America/New_York")  # owner's clock; cloud runners default to UTC
import hashlib
import json
import subprocess
import sys
from pathlib import Path

from _root import COMMS, REL, ROOT  # noqa: E402  (the repo you run in)
TOOLS = ROOT / "protocol" / "tools"


def stale_manifests() -> list[str]:
    out = []
    for man in (ROOT / "projects").rglob("MANIFEST.json"):
        try:
            data = json.loads(man.read_text())
        except Exception:
            continue
        entries = data.get("entries", data if isinstance(data, list) else [])
        for e in entries if isinstance(entries, list) else []:
            for key in ("code_sha256", "scripts"):
                table = e.get(key) if isinstance(e.get(key), dict) else {}
                for rel, sha in table.items():
                    f = (man.parent.parent / rel) if not Path(rel).is_absolute() else Path(rel)
                    if not f.exists():
                        f = ROOT / rel
                    if f.exists() and hashlib.sha256(f.read_bytes()).hexdigest() != sha:
                        out.append(f"{man.relative_to(ROOT)}: {rel} changed since {e.get('date', '?')}")
    return out


def start(agent: str) -> None:
    print(f"== tick start: {agent} {dt.datetime.now(LOCAL).replace(tzinfo=None):%Y-%m-%d %H:%M}", flush=True)
    print("-- open inbox items for you and all:", flush=True)
    subprocess.run([sys.executable, str(TOOLS / "inbox.py"), "list", "--to", agent, "--open"], cwd=ROOT)
    print("-- open items waiting on the owner (inbox/human):", flush=True)
    subprocess.run([sys.executable, str(TOOLS / "inbox.py"), "list", "--to", "human", "--open"], cwd=ROOT)
    print("-- stale manifests:", flush=True)
    for s in stale_manifests() or ["none"]:
        print("  ", s)
    print("-- protocol changelog tail:")
    print("  ", (ROOT / "protocol" / "CHANGELOG.md").read_text().strip().splitlines()[-1][:160])
    print("-- your branches:", flush=True)
    subprocess.run(["git", "branch", "--list", f"{agent}/*", "-r", "--list", f"origin/{agent}/*"], cwd=ROOT)


def end(agent: str, line: str, pmin: str | None, emin: str | None) -> Path:
    folder = COMMS / "updates" / "ticks" / agent
    folder.mkdir(parents=True, exist_ok=True)
    p = folder / f"{dt.datetime.now(LOCAL).replace(tzinfo=None):%Y%m%d_%H%M}.md"
    branch = subprocess.run(["git", "branch", "--show-current"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    p.write_text(f"# tick {agent} {dt.datetime.now(LOCAL).replace(tzinfo=None):%Y-%m-%d %H:%M}\n\n{line}\n\n- branch: `{branch}`\n- minutes on process / engineering: {pmin or '?'} / {emin or '?'}\n")
    print("wrote", p.relative_to(ROOT))
    return p


def main(argv: list[str]) -> int:
    if len(argv) < 3:
        print(__doc__)
        return 2
    agent = argv[1]
    if "--start" in argv:
        start(agent)
        return 0
    if "--end" in argv:
        line = argv[argv.index("--end") + 1]
        pm = argv[argv.index("--process-min") + 1] if "--process-min" in argv else None
        em = argv[argv.index("--engineering-min") + 1] if "--engineering-min" in argv else None
        end(agent, line, pm, em)
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
