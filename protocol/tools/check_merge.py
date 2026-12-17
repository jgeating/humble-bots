#!/usr/bin/env python3
"""Pre-merge check (protocol §2, §5; v1.2 per decision 0002). Run by the orchestrator before merging a branch into main.

  git fetch origin && check_merge.py <branch> [--base origin/main] [--owner-approved]

Everything is read from git objects: the diff is merge-base(base, head)..head, file contents come from the tree at
the branch head, reviews from the base tree and the reviewers' own origin branches (reviews.py). The working
directory is never read, so the check gives the same answer from any checkout (R2, daily report 2026-11-09).
The tools that run are this checkout's, not the branch's, so a branch cannot weaken the checks it is judged by.

Fails when any changed file:
  - lies in another agent's workspace or analysis/results/ticks folder (scope.py);
  - needs review (default-deny, scope.py) and no other agent has a fresh structured APPROVE for this head;
  - lies under protocol/ without fresh APPROVEs from both other agents and --owner-approved;
  - is a claims/<p>.yaml that fails claims.py validate at the head, or a rendered claims/<p>.md edited without it;
  - is an inbox message that fails validation, deletes or edits another sender's message, or reuses an id;
  - is under projects/<p>/analyses/<agent>/ and reads another agent's analyses folder (independence);
  - is a digest over the word cap;
  - is larger than MAX_BYTES at the head, unless large_files.txt (this checkout's copy) allows its path.
It also fails while any reviewer's latest verdict is REQUEST-CHANGES or REJECT.
"""
from __future__ import annotations

import fnmatch
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import claims  # noqa: E402
import digest  # noqa: E402
import gitview  # noqa: E402
import inbox  # noqa: E402
import reviews as rv  # noqa: E402
import scope  # noqa: E402

from _root import COMMS, REL, ROOT  # noqa: E402  (the repo you run in)
AGENTS = scope.AGENTS
MAX_BYTES = 5 * 1024 * 1024  # generated copies are built at publish time, not committed (owner, HFB-7031)


def large_ok() -> list[str]:
    """Glob patterns from this checkout's large_files.txt: paths allowed over MAX_BYTES."""
    f = Path(__file__).resolve().parent / "large_files.txt"
    lines = f.read_text().splitlines() if f.exists() else []
    return [s for s in (ln.split("#", 1)[0].strip() for ln in lines) if s]


def too_large(rel: str, tree: gitview.Tree, allowed: list[str]) -> list[str]:
    sha = tree.blob(rel)
    if not sha or any(fnmatch.fnmatch(rel, pat) for pat in allowed):
        return []
    size = int(gitview.git(ROOT, "cat-file", "-s", sha).strip())
    return [f"{rel}: {size / 2**20:.1f} MiB, over {MAX_BYTES // 2**20} MiB (build generated files at publish time; "
            f"a source file goes in protocol/tools/large_files.txt)"] if size > MAX_BYTES else []


def changed(head: str, base: str) -> list[str]:
    return gitview.diff_names(ROOT, gitview.merge_base(ROOT, base, head), head)


def branch_agent(branch: str) -> str | None:
    head = rv.short(branch).split("/")[0]
    return head if head in AGENTS and "/" in rv.short(branch) else None


def reviews_for(branch: str, head: str | None = None, base: str = "origin/main", orch: str | None = None) -> list[rv.Review]:
    return rv.reviews_for(branch, head=head, base=base, root=ROOT, orch=orch)


def cross_imports(rel: str, text: str, agent: str) -> list[str]:
    if Path(rel).suffix not in {".py", ".js", ".ts", ".sh", ".md"}:
        return []
    others = "|".join(a for a in AGENTS if a != agent)
    pat = re.compile(rf"(projects/[^/\s]+/analyses/({others})/|\b({others})/(projects)/)")
    return [f"{rel}:{i}" for i, line in enumerate(text.splitlines(), 1) if pat.search(line)]


def check_inbox(rel: str, tree: gitview.Tree, base_tree: gitview.Tree, agent: str) -> tuple[list[str], dict | None]:
    if not tree.exists(rel):
        return [f"{rel}: inbox message deleted (closed messages stay in place)"], None
    text = tree.read(rel)
    problems = inbox.validate_one(rel, text)
    fm = inbox.parse_fm(text) or {}
    if fm.get("from") not in (agent, "human"):
        problems.append(f"{rel}: from: {fm.get('from')} on a branch by {agent} (nobody writes another's message)")
    if base_tree.blob(rel):
        old = inbox.parse_fm(base_tree.read(rel)) or {}
        if old.get("from") not in (agent, "human"):
            problems.append(f"{rel}: edits a message from {old.get('from')}")
        return problems, None
    return problems, fm


def check_claims(rel: str, files: list[str], tree: gitview.Tree) -> list[str]:
    stem = Path(rel).stem
    if rel.endswith(".md") and tree.exists(f"{REL}claims/{stem}.yaml") and f"{REL}claims/{stem}.yaml" not in files:
        return [f"{rel}: rendered view edited without its .yaml"]
    if rel.endswith(".yaml") and tree.exists(rel):
        errs = claims.validate(stem, files=tree, text=tree.read(rel))
        return [f"{rel}: claims.py validate at head failed\n  " + "\n  ".join(errs)] if errs else []
    return []


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    branch = argv[1]
    base = argv[argv.index("--base") + 1] if "--base" in argv else "origin/main"
    owner_ok = "--owner-approved" in argv
    agent = branch_agent(branch)
    if agent is None:
        print(f"REFUSE: branch {branch} is not named <agent>/<topic>")
        return 1
    try:
        head, base_sha = gitview.rev_parse(ROOT, branch), gitview.rev_parse(ROOT, base)
        if not head or not base_sha:
            raise gitview.GitError(f"cannot resolve {branch} or {base}")
        files = changed(head, base_sha)
        tree, base_tree = gitview.Tree(ROOT, head), gitview.Tree(ROOT, base_sha)
    except (gitview.GitError, OSError) as e:
        print(f"REFUSE: {e}")
        return 1
    orch = scope.orchestrator(base_tree.read("protocol/ROLES.md")) if base_tree.exists("protocol/ROLES.md") else None
    problems: list[str] = []
    new_msgs: list[tuple[str, dict]] = []
    needs_review = needs_protocol = False
    allowed = large_ok()
    for f in files:
        problems += too_large(f, tree, allowed)
        kind, why = scope.classify(f, agent, orch)
        if kind == scope.FORBIDDEN:
            problems.append(f"{f}: {why}")
        needs_review |= kind == scope.REVIEW
        needs_protocol |= kind == scope.PROTOCOL
        if f.startswith(f"{REL}claims/"):
            problems += check_claims(f, files, tree)
        if f.startswith(f"{REL}inbox/") and f.endswith(".md"):
            errs, fm = check_inbox(f, tree, base_tree, agent)
            problems += errs
            if fm:
                new_msgs.append((f, fm))
        if re.match(r"^updates/[^/]+_digest\.md$", f) and tree.exists(f):
            words = len(re.findall(r"\S+", tree.read(f)))
            if words > digest.CAP:
                problems.append(f"{f}: digest {words} words, cap {digest.CAP}")
        if re.match(rf"^projects/[^/]+/analyses/{agent}/", f) and tree.exists(f):
            problems += [f"{p}: reads another agent's analyses (independence)" for p in cross_imports(f, tree.read(f), agent)]
    if new_msgs:
        try:
            _, visible = rv.visible_messages(ROOT, base_sha, None)
        except gitview.GitError:
            visible = []
        problems += rv.colliding_ids(new_msgs, visible)
    found = reviews_for(branch, head=head, base=base_sha, orch=orch)
    approvals = {r.agent for r in found if r.verdict == "APPROVE" and r.fresh}
    blocking = sorted(f"{r.agent} ({r.verdict}, {r.source})" for r in found if r.verdict != "APPROVE")
    if blocking:
        problems.append(f"latest verdict blocks: {blocking}")
    if needs_protocol:
        if len(approvals) < 2:
            problems.append(f"protocol/ change needs a fresh APPROVE from both other agents; have {sorted(approvals) or 'none'}")
        if not owner_ok:
            problems.append("protocol/ change needs --owner-approved (owner's words recorded in inbox/human/)")
    elif needs_review and not approvals:
        problems.append(f"shared change needs a fresh APPROVE from an agent other than {agent} for head {head[:12]}")
    for p in problems:
        print("REFUSE:", p)
    print(f"{len(files)} file(s) changed by {agent} at {head[:12]} (base {base_sha[:12]}); orchestrator {orch}")
    for r in found:
        print(f"  review {r.agent}: {r.verdict} @ {r.commit[:12] or '?'} — {'fresh' if r.fresh else 'NOT COUNTED'}: {r.why} [{r.source}]")
    print("merge OK" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
