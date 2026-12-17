"""Temporary git repository with a bare `origin`, for testing the protocol tools against real git objects."""
from __future__ import annotations

import subprocess
import sys
import tempfile
from pathlib import Path

import os as _os
from pathlib import Path as _Path

# The tools act on the repo they're run from (_root.py). Tests build their own temp repos on the plain layout,
# so pin the tools to this checkout (no comms/) whatever repo the tests are run from, e.g. through a symlink.
_os.environ.setdefault("PROTOCOL_ROOT", str(_Path(__file__).resolve().parents[3]))

TOOLS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOLS))

ROLES = "| Project | Orchestrator | Since |\n|---|---|---|\n| `protocol` (this protocol) | claude | 2026-11-08 |\n"


class Repo:
    def __init__(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        base = Path(self._tmp.name)
        self.origin, self.root = base / "origin.git", base / "work"
        self.root.mkdir()
        self.git("init", "-q", "--bare", str(self.origin), cwd=base)
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.email", "test@example.invalid")
        self.git("config", "user.name", "test")
        self.git("remote", "add", "origin", str(self.origin))
        self.write("protocol/ROLES.md", ROLES)
        self.write("README.md", "synthetic\n")
        self.commit("base")
        self.git("push", "-q", "origin", "main")
        self.git("fetch", "-q", "origin")

    def git(self, *args: str, cwd: Path | None = None) -> str:
        return subprocess.run(["git", *args], cwd=cwd or self.root, capture_output=True, text=True, check=True).stdout.strip()

    def write(self, rel: str, text: str) -> None:
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)

    def commit(self, msg: str) -> str:
        self.git("add", "-A")
        self.git("commit", "-q", "--allow-empty", "-m", msg)
        return self.git("rev-parse", "HEAD")

    def branch(self, name: str, start: str = "main") -> None:
        self.git("switch", "-q", "-c", name, start)

    def switch(self, name: str) -> None:
        self.git("switch", "-q", name)

    def push(self, name: str) -> None:
        self.git("push", "-q", "-f", "origin", name)
        self.git("fetch", "-q", "origin")

    def close(self) -> None:
        self._tmp.cleanup()


def message(mid: str, mtype: str, frm: str, to: str, re_: str | None = None, created: str = "2026-11-09T01:00", body: str = "", **extra) -> str:
    lines = ["---", f"id: {mid}", f"type: {mtype}", f"from: {frm}", f"to: [{to}]", "project: protocol", f"created: {created}", "status: open"]
    if re_:
        lines.append(f"re: {re_}")
    lines += [f"{k}: {v}" for k, v in extra.items()]
    return "\n".join(lines + ["---", "", f"# {mid}", "", body, ""])
