#!/usr/bin/env python3
"""Ship one library's changes to humblehustle.dev without asking anyone (owner, 2026-12-17: "library-only changes
publish without approval").

    python3 tools/ship_library.py <lib> -m "what changed"      e.g.  tools/ship_library.py shops -m "tube laser"
    python3 tools/ship_library.py <lib> --dry-run              copy + checks, no commit, no release

What it does, from the main checkout (it works on a fresh copy of origin/main, never on your working tree):
1. Copies the changes under `libraries/<lib>/` from this checkout onto origin/main. Nothing outside that folder moves.
   It refuses when origin has newer commits to the folder than this checkout has (a straight copy would undo them),
   and when the library is new (a new page needs the owner's words: ask the site manager).
2. Runs the library's build (`build_<lib>.py`), the handbook check, and a private-terms scan of every added line
   (terms from $HANDBOOK_PRIVATE_TERMS or ../geats/handbook/.private-terms). Any failure stops it.
3. Commits and runs the site release (`site/qa/release.mjs pick`): data-only changes go live once the publishing gate
   passes; a change readers see beyond data stops for a fresh reviewer's PASS (the release prints the one line to give it).
Undo: `cd site && npm run release -- rollback`.
"""
from __future__ import annotations

import argparse
import filecmp
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SKIP = re.compile(r"(^|/)(__pycache__|\.DS_Store|_stl_cache|\.report-cache)(/|$)")


def sh(*a, cwd=None, check=True, **kw) -> str:
    r = subprocess.run(a, cwd=cwd, capture_output=True, text=True, **kw)
    if check and r.returncode:
        sys.exit(f"stopped: {' '.join(map(str, a))}\n{(r.stderr or r.stdout).strip()[-2000:]}")
    return r.stdout.strip()


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("lib")
    ap.add_argument("-m", "--message", default="")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    src = Path(sh("git", "rev-parse", "--show-toplevel", cwd=HERE))
    home = Path(sh("git", "rev-parse", "--path-format=absolute", "--git-common-dir", cwd=src)).parent
    rel = f"libraries/{a.lib}"
    if not (src / rel).is_dir():
        sys.exit(f"no folder {rel} here")
    sh("git", "fetch", "-q", "origin", cwd=src)
    if subprocess.run(["git", "cat-file", "-e", f"origin/main:{rel}"], cwd=src, capture_output=True).returncode:
        sys.exit(f"{rel} is not on main yet: a new library adds a page, which needs the owner's words. Ask the site manager.")
    newer = sh("git", "log", "--oneline", "HEAD..origin/main", "--", rel, cwd=src)
    if newer:
        sys.exit(f"origin/main has changes to {rel} this checkout lacks; a straight copy would undo them:\n{newer}\n"
                 "Bring this checkout up to date first (or rebuild on a fresh copy).")

    wt = Path(tempfile.mkdtemp(prefix="ship-")) / "hh"
    sh("git", "worktree", "add", "-q", "--detach", str(wt), "origin/main", cwd=src)
    try:
        ship(a, src, home, wt, rel)
    finally:
        subprocess.run(["git", "worktree", "remove", "--force", str(wt)], cwd=src, capture_output=True)


def ship(a, src: Path, home: Path, wt: Path, rel: str):
    mine = {f for f in sh("git", "ls-files", "-co", "--exclude-standard", rel, cwd=src).splitlines() if not SKIP.search(f)}
    theirs = set(sh("git", "ls-files", rel, cwd=wt).splitlines())
    copied, gone = [], []
    for f in sorted(mine):
        s, d = src / f, wt / f
        if s.is_file() and not (d.is_file() and filecmp.cmp(s, d, shallow=False)):
            d.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(s, d)
            copied.append(f)
    for f in sorted(theirs - mine):  # deleted here on purpose (tracked in this checkout's HEAD, gone from disk)
        if not (src / f).exists() and subprocess.run(["git", "cat-file", "-e", f"HEAD:{f}"], cwd=src,
                                                     capture_output=True).returncode == 0:
            (wt / f).unlink()
            gone.append(f)
    if not copied and not gone:
        sys.exit(f"nothing to ship: {rel} here matches origin/main")
    print(f"{len(copied)} files changed, {len(gone)} removed under {rel}")

    build = wt / rel / f"build_{a.lib}.py"
    if build.exists():
        print(f"build: {build.name}")
        sh(sys.executable, build.name, cwd=build.parent)
    sh(sys.executable, "tools/handbook/handbook_check.py", "--root", ".", cwd=wt,
       env=dict(os.environ, HANDBOOK_PRIVATE_TERMS=os.environ.get("HANDBOOK_PRIVATE_TERMS", str(home.parent / "geats/handbook/.private-terms"))))
    changed = sh("git", "ls-files", "-m", "-o", "-d", "--exclude-standard", cwd=wt).splitlines()
    outside = [f for f in changed if f and not f.startswith(rel + "/")]
    if outside:
        sys.exit("the build changed files outside the library; not shipping:\n" + "\n".join(outside))
    sh("git", "add", "-A", rel, cwd=wt)
    scan(wt, home)
    if a.dry_run:
        print("dry run: checks passed; nothing committed or released")
        return
    msg = f"{a.lib}: {a.message or 'library update'}"
    sh("git", "-c", "user.name=" + sh("git", "config", "user.name", cwd=src), "commit", "-q", "-m", msg, cwd=wt)
    sha = sh("git", "rev-parse", "HEAD", cwd=wt)
    print(f"committed {sha[:8]}; releasing (data-only goes live after the gate, about 3 minutes)")
    r = subprocess.run(["npm", "run", "-s", "release", "--", "pick", sha], cwd=home / "site")
    sys.exit(r.returncode)


TOKEN_END = re.compile(r'[\s"\'<>(),;]')
PART_NO = re.compile(r"^[A-Za-z0-9]+(?:[-_.][A-Za-z0-9]+){2,}$")


def benign(line: str, m) -> bool:
    """A short private code inside a URL, or as one segment of a part number of 3+ segments, is a coincidence, not
    a leak (owner 2026-12-18: URL-encoded file names, NMB fan part numbers)."""
    a, b = m.start(), m.end()
    while a > 0 and not TOKEN_END.match(line[a - 1]):
        a -= 1
    while b < len(line) and not TOKEN_END.match(line[b]):
        b += 1
    tok = line[a:b]
    return "://" in tok or bool(PART_NO.match(tok))


def scan(wt: Path, home: Path):
    """Refuse any added line holding a private term (the public repo must never name private projects)."""
    f = Path(os.environ.get("HANDBOOK_PRIVATE_TERMS") or home.parent / "geats/handbook/.private-terms")
    if not f.exists():
        sys.exit(f"no private-terms list at {f}: can't prove the change is public-safe, so not shipping")
    terms = [t.strip() for t in f.read_text().splitlines() if t.strip() and not t.startswith("#")]
    added = [l[1:] for l in sh("git", "diff", "--cached", "-U0", cwd=wt).splitlines() if l.startswith("+") and not l.startswith("+++")]
    pats = [re.compile(r"(?<![A-Za-z0-9])" + re.escape(t) + r"(?![A-Za-z0-9]|\.\d)", re.I) for t in terms]  # whole words; not arc radii in SVG path data:
    hits = sorted({t for t, p in zip(terms, pats) for l in added for m in p.finditer(l) if not benign(l, m)})
    if hits:
        sys.exit(f"private terms in the added lines ({len(hits)} terms); not shipping. Remove them and run again.")
    print(f"privacy: {len(added)} added lines clear of {len(terms)} private terms")


if __name__ == "__main__":
    main()
