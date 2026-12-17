"""Where the protocol tools work: the repository you run them in, not the one they live in.

One copy of the tools serves every repo that uses the protocol (the private project repo runs them through thin
shims). ROOT is $PROTOCOL_ROOT, else the repo of the script path as typed
(protocol/tools/<tool>.py, symlinks not resolved), else the git top level of the current directory, else this checkout. Repos that
keep the inbox, claims and updates under comms/ (the 2026-12-14 layout) get COMMS = ROOT/comms, else ROOT.
"""
import os
import subprocess
import sys
from pathlib import Path


def _root() -> Path:
    env = os.environ.get("PROTOCOL_ROOT")
    if env:
        return Path(env).resolve()
    # Run as a script through a symlink (the private repo links these files): the path as typed names that repo.
    script = Path(os.path.abspath(sys.argv[0])) if sys.argv and sys.argv[0].endswith(".py") else None
    if script and script.parent.name == "tools" and script.parent.parent.name == "protocol":
        return script.parents[2]
    try:
        out = subprocess.run(["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True, check=True)
        return Path(out.stdout.strip()).resolve()
    except (OSError, subprocess.CalledProcessError):
        return Path(__file__).resolve().parents[2]


ROOT = _root()
COMMS = ROOT / "comms" if (ROOT / "comms").is_dir() else ROOT
REL = "comms/" if COMMS != ROOT else ""   # prefix for paths inside git trees: f"{REL}inbox/"
