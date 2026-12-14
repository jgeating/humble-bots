#!/usr/bin/env python3
"""Read-only views of committed git trees (protocol v1.2, decision 0002).

check_merge.py evaluates the immutable tree at a branch head, never the working directory, so a checkout's
uncommitted or unrelated files cannot supply passing evidence (finding R2). Everything here shells out to git
with `cwd=root` and reads objects only; nothing writes to the index or the working tree.
"""
from __future__ import annotations

import subprocess
from pathlib import Path


class GitError(RuntimeError):
    pass


def git(root: Path, *args: str, check: bool = True) -> str:
    r = subprocess.run(["git", *args], cwd=root, capture_output=True, text=True, errors="replace")  # binary blobs (PNG) must not crash a text read
    if check and r.returncode:
        raise GitError(f"git {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout


def rev_parse(root: Path, ref: str) -> str:
    return git(root, "rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}").strip()


def is_ancestor(root: Path, older: str, newer: str) -> bool:
    return subprocess.run(["git", "merge-base", "--is-ancestor", older, newer], cwd=root, capture_output=True).returncode == 0


def merge_base(root: Path, a: str, b: str) -> str:
    return git(root, "merge-base", a, b).strip()


def diff_names(root: Path, old: str, new: str) -> list[str]:
    return sorted(filter(None, git(root, "diff", "--name-only", "--no-renames", old, new).splitlines()))


def refs(root: Path, prefix: str) -> list[str]:
    """Ref names under `prefix` (e.g. refs/remotes/origin/gemini/), short form."""
    out = git(root, "for-each-ref", "--format=%(refname:short)", prefix, check=False)
    return [r for r in out.splitlines() if r and not r.endswith("/HEAD")]


class Tree:
    """Files of one commit. `read` returns text from the object store; `exists` also accepts directory prefixes."""

    def __init__(self, root: Path, rev: str, prefix: str | None = None):
        self.root, self.rev = root, rev
        self._blobs: dict[str, str] = {}
        for line in git(root, "ls-tree", "-r", "--full-tree", rev, *(["--", prefix] if prefix else [])).splitlines():
            meta, path = line.split("\t", 1)
            self._blobs[path] = meta.split()[2]
        self._cache: dict[str, str] = {}

    def files(self, prefix: str = "") -> list[str]:
        return sorted(p for p in self._blobs if p.startswith(prefix))

    def blob(self, path: str) -> str | None:
        return self._blobs.get(path)

    def exists(self, path: str) -> bool:
        path = path.rstrip("/")
        return path in self._blobs or any(p.startswith(path + "/") for p in self._blobs)

    def read(self, path: str) -> str:
        sha = self._blobs.get(path)
        if sha is None:
            raise FileNotFoundError(f"{path} not in {self.rev[:12]}")
        if sha not in self._cache:
            self._cache[sha] = git(self.root, "cat-file", "blob", sha)
        return self._cache[sha]

    def read_bytes(self, path: str) -> bytes:
        sha = self._blobs.get(path)
        if sha is None:
            raise FileNotFoundError(path)
        return subprocess.run(["git", "cat-file", "blob", sha], cwd=self.root, capture_output=True, check=True).stdout


class WorkDir:
    """Same interface over a directory on disk (used by the per-agent tools run inside a worktree)."""

    def __init__(self, root: Path):
        self.root = root

    def files(self, prefix: str = "") -> list[str]:
        base = self.root / prefix if prefix else self.root
        start = base if base.is_dir() else base.parent
        return sorted(str(p.relative_to(self.root)) for p in start.rglob("*") if p.is_file() and str(p.relative_to(self.root)).startswith(prefix))

    def exists(self, path: str) -> bool:
        return (self.root / path).exists()

    def read(self, path: str) -> str:
        return (self.root / path).read_text(errors="ignore")

    def read_bytes(self, path: str) -> bytes:
        return (self.root / path).read_bytes()
