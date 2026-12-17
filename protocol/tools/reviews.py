#!/usr/bin/env python3
"""Review evidence for check_merge.py (protocol §2, decision 0002 R1/R2 and Gemini ANS-0024 item 1).

A review counts only when all of these hold:
  - it is an ANSWER with YAML frontmatter `verdict:` APPROVE | REQUEST-CHANGES | REJECT (prose is never parsed);
  - `from:` is a known agent other than the branch's author;
  - `re:` (or `branch:`) names the branch as an exact token, or names a REVIEW id whose own `re:`/`branch:` is
    exactly that branch (`re: REV-0006` resolves to `claude/penny-rcb-redesign`);
  - `commit:` is the branch head, or an ancestor of it after which every changed path is review-exempt for the
    author (inbox/, own workspace, own tick log): later review-relevant commits make the review stale;
  - the file is committed where the author cannot have forged it: on the base branch (main) or on a branch
    `origin/<reviewer>/*` of the agent named in `from:`. Files on the branch under review only map REV ids.
Per reviewer, the latest verdict (by `created`, then path) supersedes earlier ones. A latest REQUEST-CHANGES or
REJECT blocks the merge whether or not it is stale; only a fresh APPROVE approves.
"""
from __future__ import annotations

import re
import sys
from dataclasses import dataclass
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gitview  # noqa: E402
import inbox  # noqa: E402
import scope  # noqa: E402
from _root import REL  # noqa: E402

BRANCH = re.compile(r"^(claude|gemini|chatgpt)/\S+$")


@dataclass
class Review:
    agent: str
    verdict: str
    commit: str
    created: str
    source: str
    fresh: bool = False
    why: str = ""

    def __iter__(self):  # (agent, verdict) unpacking for callers of the v1 API
        return iter((self.agent, self.verdict))


def short(branch: str) -> str:
    return branch[len("origin/"):] if branch.startswith("origin/") else branch


def visible_messages(root: Path, base: str, head: str | None) -> tuple[list[tuple[str, dict]], list[tuple[str, dict]]]:
    """(trusted, all): trusted = base tree + each reviewer's own branches (own messages only); all adds the head tree."""
    seen: set[str] = set()
    trusted: list[tuple[str, dict]] = []
    everything: list[tuple[str, dict]] = []

    def take(ref: str, only_from: str | None, trust: bool) -> None:
        try:
            tree = gitview.Tree(root, ref, prefix=f"{REL}inbox/")
        except gitview.GitError:
            return
        for rel in tree.files(f"{REL}inbox/"):
            blob = tree.blob(rel)
            if not rel.endswith(".md") or blob in seen:
                continue
            fm = inbox.parse_fm(tree.read(rel))
            if fm is None or (only_from and fm.get("from") != only_from):
                continue
            seen.add(blob)
            everything.append((f"{ref}:{rel}", fm))
            if trust:
                trusted.append((f"{ref}:{rel}", fm))

    take(base, None, True)
    for agent in scope.AGENTS:
        for ref in gitview.refs(root, f"refs/remotes/origin/{agent}/"):
            take(ref, agent, True)
    if head:
        take(head, None, False)
    return trusted, everything


def review_targets(messages: list[tuple[str, dict]]) -> dict[str, set[str]]:
    out: dict[str, set[str]] = {}
    for _, fm in messages:
        if fm.get("type") == "REVIEW":
            out.setdefault(str(fm.get("id")), set()).update(short(t) for t in inbox.tokens([fm.get("re"), fm.get("branch")]) if BRANCH.match(short(t)))
    return out


def names_branch(fm: dict, branch: str, targets: dict[str, set[str]]) -> bool:
    for t in inbox.tokens([fm.get("re"), fm.get("branch")]):
        if short(t) == branch:
            return True
        if t in targets and targets[t] == {branch}:  # an id shared by several targets is ambiguous: ignored
            return True
    return False


def bind(root: Path, commit: str, head: str, author: str, orch: str | None) -> tuple[bool, str]:
    try:
        full = gitview.rev_parse(root, commit)
    except gitview.GitError:
        return False, f"commit {commit} not found"
    if not full:
        return False, f"commit {commit} not found"
    if full == head:
        return True, "bound to head"
    if not gitview.is_ancestor(root, full, head):
        return False, f"commit {commit[:12]} is not an ancestor of the head"
    later = [p for p in gitview.diff_names(root, full, head) if scope.needs_review(p, author, orch)]
    if later:
        return False, f"stale: {len(later)} review-relevant path(s) changed after {commit[:12]} (e.g. {later[0]})"
    return True, f"bound to ancestor {commit[:12]}; later changes are review-exempt"


def reviews_for(branch: str, head: str | None = None, base: str = "origin/main", root: Path | None = None, orch: str | None = None) -> list[Review]:
    """Latest structured verdict per reviewer for `branch`. Returns [] outside a git repository."""
    root = root or Path(inbox.ROOT)
    name = short(branch)
    author = name.split("/")[0]
    try:
        head = head or gitview.rev_parse(root, branch)
        trusted, everything = visible_messages(root, base, head)
    except gitview.GitError:
        return []
    targets = review_targets(everything)
    latest: dict[str, Review] = {}
    for src, fm in trusted:
        verdict = fm.get("verdict")
        if fm.get("type") != "ANSWER" or verdict not in inbox.VERDICTS or not names_branch(fm, name, targets):
            continue
        agent = fm.get("from")
        if agent not in scope.AGENTS or agent == author:
            continue
        r = Review(agent, verdict, str(fm.get("commit") or ""), str(fm.get("created") or ""), src)
        if r.commit:
            r.fresh, r.why = bind(root, r.commit, head, author, orch)
        else:
            r.why = "no commit: field"
        prev = latest.get(agent)
        if prev is None or (r.created, r.source) > (prev.created, prev.source):
            latest[agent] = r
    return sorted(latest.values(), key=lambda r: r.agent)


def colliding_ids(new_files: list[tuple[str, dict]], everything: list[tuple[str, dict]]) -> list[str]:
    """Newly added messages whose id is already used by a different sender anywhere visible (R9)."""
    owners: dict[str, set[str]] = {}
    for _, fm in everything:
        owners.setdefault(str(fm.get("id")), set()).add(str(fm.get("from")))
    out = []
    for rel, fm in new_files:
        others = owners.get(str(fm.get("id")), set()) - {str(fm.get("from"))}
        if others:
            out.append(f"{rel}: id {fm.get('id')} already used by {sorted(others)}; take a new one with inbox.py next-id")
    return out
