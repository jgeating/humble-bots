#!/usr/bin/env python3
"""Inbox tool (protocol §6, protocol/INBOX.md).

  inbox.py new --type REQUEST --from claude --to gemini chatgpt --project penny --title "..." [--due 2026-11-15] [--re ID]
               [--blind] [--branch <agent>/<topic>] [--commit SHA] [--verdict APPROVE|REQUEST-CHANGES|REJECT]
  inbox.py next-id <PREFIX>               next global number, scanning the working tree and every local and origin branch
  inbox.py list [--to agent] [--open]     --open uses the effective status per recipient (an ANSWER from them closes it)
  inbox.py validate [path ...]            (default: every file under inbox/)
  inbox.py check-replicate <brief.md> <project>   warning aid: numbers in the brief that also appear in results
"""
from __future__ import annotations

import argparse
import datetime as dt
from zoneinfo import ZoneInfo

LOCAL = ZoneInfo("America/New_York")  # owner's clock; cloud runners default to UTC
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML missing: run with .venv-cad/bin/python3")

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gitview  # noqa: E402
import leaks  # noqa: E402

from _root import COMMS, REL, ROOT  # noqa: E402  (the repo you run in)
TYPES = {"REQUEST": "REQ", "REVIEW": "REV", "REPLICATE": "REP", "FEEDBACK": "FB", "HUMAN-FEEDBACK": "HFB", "QUESTION": "Q", "ANSWER": "ANS", "HANDOFF": "HO"}
AGENTS = ("claude", "gemini", "chatgpt")
PARTIES = {*AGENTS, "human", "all"}
STATUSES = {"open", "answered", "accepted", "rejected", "closed"}
VERDICTS = {"APPROVE", "REQUEST-CHANGES", "REJECT"}
FM = re.compile(r"\A---\n(.*?)\n---\n", re.S)
ID_RE = re.compile(r"^([A-Z]+)-(\d{4,})$")
FILE_ID = re.compile(r"(?<![A-Z])([A-Z]{1,3})-(\d{4,})_")
SHA = re.compile(r"^[0-9a-f]{7,40}$")


def parse_fm(text: str) -> dict | None:
    m = FM.match(text)
    if not m:
        return None
    try:
        fm = yaml.safe_load(m.group(1))
    except yaml.YAMLError:
        return None
    return fm if isinstance(fm, dict) else None


def frontmatter(path: Path) -> dict | None:
    return parse_fm(path.read_text(errors="ignore"))


def tokens(value) -> list[str]:
    """`re:` may be an id, a branch, a list, or prose like 'claude/protocol-v1 (REV-0001)'. Exact tokens only."""
    items = value if isinstance(value, list) else [value]
    return [t for v in items if v is not None for t in re.split(r"[\s,()\[\];]+", str(v)) if t]


def recipients(fm: dict) -> list[str]:
    to = fm.get("to")
    return [str(t) for t in (to if isinstance(to, list) else [to]) if t is not None]


def all_messages() -> list[tuple[Path, dict]]:
    out = []
    for p in sorted((COMMS / "inbox").rglob("*.md")):
        if p.name == "README.md":
            continue
        fm = frontmatter(p)
        if fm:
            out.append((p, fm))
    return out


# ---- ids ------------------------------------------------------------------------------------------------------
def used_numbers() -> set[int]:
    """Numbers used in the working tree and on every local and origin branch (decision 0002, R9).

    Ids stay global (one counter across types, as in v1). Scanning all heads means a collision needs two agents
    allocating between one fetch and one push; check_merge.py refuses a branch that adds an id already used by a
    different sender anywhere it can see, so that residual race is caught before main."""
    nums = {int(m.group(2)) for _, fm in all_messages() if (m := ID_RE.match(str(fm.get("id", ""))))}
    nums |= {int(m.group(2)) for p in (COMMS / "inbox").rglob("*.md") if (m := FILE_ID.search(p.name))}
    try:
        for ref in gitview.refs(ROOT, "refs/heads") + gitview.refs(ROOT, "refs/remotes/origin"):
            names = gitview.git(ROOT, "ls-tree", "-r", "--name-only", ref, "--", f"{REL}inbox/", "inbox/", check=False)
            nums |= {int(m.group(2)) for n in names.splitlines() if (m := FILE_ID.search(Path(n).name))}
    except (OSError, gitview.GitError):
        pass
    return {n for n in nums if n < 10000}  # ids are 4 digits; malformed ones (e.g. ANS-2026111007400005) must not hijack the counter


def next_id(prefix: str) -> str:
    return f"{prefix}-{max(used_numbers(), default=0) + 1:04d}"


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48]


BODIES = {
    "REQUEST": "## Goal\n\n## Inputs (paths you may read)\n\n## What done looks like\n\n## Due\n",
    "REVIEW": "## What to review (branch / paths)\n\n## The brief it answers\n\n## You may read\n\n## Reply with\n"
              "An ANSWER whose frontmatter carries `re:` (this id or the branch), `verdict:` (APPROVE | REQUEST-CHANGES | REJECT) "
              "and `commit:` (the branch head you reviewed); body: findings table (ID, severity, file:line, your value, verdict).\n",
    "REPLICATE": "## Quantity\n\n## Params and requirements (the only project files you may read)\n\n## Required method class\n"
                 "`analytic` | `fea` | `any-different`\n\n## Tolerance\n\n## Reply with\nvalue, method, convergence evidence, `proposed_claims` YAML.\n",
    "FEEDBACK": "## Observed\n\n## Why it matters\n\n## Change requested\n",
    "HUMAN-FEEDBACK": "## The owner's words (verbatim)\n\n> \n\n## Context (recorded by)\n",
    "QUESTION": "## Decision needed\n\n## Options\n\n## Recommendation\n\n## Blocked until answered\n",
    "ANSWER": "## Answer\n\n## Status\n",
    "HANDOFF": "## Project and state pointers\n\n## Mid-flight\n\n## Open claims and briefs\n",
}


def new(a: argparse.Namespace) -> Path:
    mid = next_id(TYPES[a.type])
    now = dt.datetime.now(LOCAL).replace(tzinfo=None)
    fm = {"id": mid, "type": a.type, "from": a.from_, "to": a.to, "project": a.project, "created": now.strftime("%Y-%m-%dT%H:%M"),
          "due": a.due, "status": "open", "re": a.re or a.branch, "blind": bool(a.blind)}
    if a.branch:
        fm["branch"] = a.branch
    commit = a.commit or (gitview.rev_parse(ROOT, a.branch) if a.branch else None)
    if a.verdict:
        if a.type != "ANSWER" or not commit:
            sys.exit("--verdict needs --type ANSWER and --commit (or --branch to resolve the head)")
        fm["verdict"] = a.verdict
    if commit:
        fm["commit"] = commit
    text = "---\n" + yaml.safe_dump(fm, sort_keys=False, allow_unicode=True).rstrip() + "\n---\n\n# " + f"{mid} — {a.title}\n\n" + BODIES[a.type]
    paths = []
    for to in a.to:
        folder = COMMS / "inbox" / to
        folder.mkdir(parents=True, exist_ok=True)
        p = folder / f"{now:%Y%m%d_%H%M}_{a.type}-{mid}_{slug(a.title)}.md"
        p.write_text(text)
        paths.append(p)
        print("wrote", p.relative_to(ROOT))
    return paths[0]


# ---- validation -----------------------------------------------------------------------------------------------
def validate_one(rel: str, text: str) -> list[str]:
    fm = parse_fm(text)
    if fm is None:
        return [f"{rel}: no frontmatter"]
    errs = [f"{rel}: missing {k}" for k in ("id", "type", "from", "to", "created", "status") if k not in fm]
    folder = Path(rel).parent.name
    if fm.get("type") not in TYPES:
        errs.append(f"{rel}: bad type {fm.get('type')}")
    elif not (m := ID_RE.match(str(fm.get("id", "")))) or m.group(1) != TYPES[fm["type"]]:
        errs.append(f"{rel}: id {fm.get('id')} does not match {TYPES[fm['type']]}-NNNN")
    if fm.get("status") not in STATUSES:
        errs.append(f"{rel}: bad status {fm.get('status')}")
    if fm.get("from") not in PARTIES - {"all"}:
        errs.append(f"{rel}: bad from {fm.get('from')}")
    tos = recipients(fm)
    if not tos or any(t not in PARTIES for t in tos):
        errs.append(f"{rel}: bad to {fm.get('to')}")
    elif folder not in tos:
        errs.append(f"{rel}: filed under {folder}/ but to={tos}")
    if fm.get("type") == "ANSWER" and not fm.get("re"):
        errs.append(f"{rel}: ANSWER without re")
    if fm.get("type") == "REVIEW" and not any("/" in t for t in tokens([fm.get("re"), fm.get("branch")])):
        errs.append(f"{rel}: REVIEW must name the branch or paths it reviews in re: or branch:")
    if "verdict" in fm:
        if fm.get("type") != "ANSWER" or fm.get("verdict") not in VERDICTS:
            errs.append(f"{rel}: verdict {fm.get('verdict')!r} must be one of {sorted(VERDICTS)} on an ANSWER")
        if not SHA.match(str(fm.get("commit", ""))):
            errs.append(f"{rel}: a verdict needs commit: <sha of the reviewed head>")
    return errs


def duplicate_ids(items: list[tuple[str, dict]]) -> tuple[list[str], list[str]]:
    """(errors, warnings): the same id twice in one folder is an error; the same id from two senders is a warning
    here (the pre-v1.2 collisions ANS-0021..0023 stay valid) and an error in check_merge for newly added files."""
    errs, seen, senders = [], {}, {}
    for rel, fm in items:
        key = (fm.get("id"), Path(rel).parent.name)
        if key in seen:
            errs.append(f"{rel}: duplicate id {fm.get('id')} in {key[1]}/ (also {seen[key]})")
        seen[key] = rel
        senders.setdefault(fm.get("id"), set()).add(str(fm.get("from")))
    warns = sorted(f"id {i} used by several senders {sorted(s)}" for i, s in senders.items() if len(s) > 1)
    return errs, warns


def validate(paths: list[Path]) -> list[str]:
    errs, items = [], []
    for p in paths:
        rel = str(p.relative_to(ROOT)) if p.is_absolute() and p.is_relative_to(ROOT) else str(p)
        text = p.read_text(errors="ignore")
        errs += validate_one(rel, text)
        if (fm := parse_fm(text)) is not None:
            items.append((rel, fm))
    dup_errs, warns = duplicate_ids(items)
    for w in warns:
        print("WARN", w)
    return errs + dup_errs


# ---- effective status -----------------------------------------------------------------------------------------
def closed_for(msg: dict, recipient: str, answers: list[dict]) -> bool:
    """True when an ANSWER from `recipient` names this id in re: and is addressed to this message's sender."""
    mid, sender = str(msg.get("id")), msg.get("from")
    return any(a.get("from") == recipient and mid in tokens(a.get("re")) and (sender in recipients(a) or "all" in recipients(a)) for a in answers)


def effective_status(msg: dict, recipient: str, answers: list[dict]) -> str:
    if msg.get("status") != "open":
        return str(msg.get("status"))
    return "answered" if recipient != "all" and closed_for(msg, recipient, answers) else "open"


def list_msgs(to: str | None, only_open: bool) -> None:
    msgs = all_messages()
    answers = [fm for _, fm in msgs if fm.get("type") == "ANSWER"]
    for p, fm in msgs:
        folder = p.parent.name
        if to and folder not in {to, "all"}:
            continue
        st = effective_status(fm, to or folder, answers)
        if only_open and st != "open":
            continue
        print(f"{st:9} {fm.get('type', '?'):15} {fm.get('id', '?'):9} {fm.get('from', '?'):8}→ {folder:8} {p.name}")


# ---- blind briefs ---------------------------------------------------------------------------------------------
def _read_numbers(files: list[Path]) -> set[float]:
    out: set[float] = set()
    for f in files:
        if f.is_file() and f.suffix in leaks.SCAN_SUFFIXES | {".py"} and f.stat().st_size <= leaks.MAX_BYTES:
            out |= leaks.result_numbers(f.read_text(errors="ignore"))
    return out


def check_replicate(brief: Path, project: str) -> int:
    proj = ROOT / "projects" / project
    inputs = _read_numbers([f for d in ("params", "requirements") for f in (proj / d).rglob("*")] + [proj / "REQUIREMENTS.md"])
    results = _read_numbers([f for f in (proj / "analyses").rglob("*") if f.suffix != ".py"] + list((COMMS / "claims").glob(f"{project}.yaml")))
    found, ambiguous = leaks.scan(brief.read_text(errors="ignore"), results, inputs)
    for x in found:
        print(f"POSSIBLE LEAK: {x:g} appears in the brief and in {project} results or claims")
    for x in ambiguous:
        print(f"CHECK: {x:g} appears in params/requirements and also in results; confirm it is an input, not a result")
    print("Warning aid only. Blindness rests on the allowlisted input bundle (INBOX.md), not on this scan.")
    print(f"{len(found)} possible leak(s), {len(ambiguous)} ambiguous")
    return 1 if found else 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new")
    n.add_argument("--type", required=True, choices=sorted(TYPES))
    n.add_argument("--from", dest="from_", required=True, choices=sorted(PARTIES - {"all"}))
    n.add_argument("--to", nargs="+", required=True, choices=sorted(PARTIES))
    n.add_argument("--project", default="none")
    n.add_argument("--title", required=True)
    for opt in ("--due", "--re", "--branch", "--commit"):
        n.add_argument(opt)
    n.add_argument("--verdict", choices=sorted(VERDICTS))
    n.add_argument("--blind", action="store_true")
    sub.add_parser("next-id").add_argument("prefix")
    ls = sub.add_parser("list")
    ls.add_argument("--to")
    ls.add_argument("--open", action="store_true")
    v = sub.add_parser("validate")
    v.add_argument("paths", nargs="*")
    c = sub.add_parser("check-replicate")
    c.add_argument("brief")
    c.add_argument("project")
    a = ap.parse_args()
    if a.cmd == "new":
        new(a)
        return 0
    if a.cmd == "next-id":
        print(next_id(a.prefix))
        return 0
    if a.cmd == "list":
        list_msgs(a.to, a.open)
        return 0
    if a.cmd == "validate":
        paths = [ROOT / p for p in a.paths] if a.paths else [p for p in (COMMS / "inbox").rglob("*.md") if p.name != "README.md"]
        errs = validate(paths)
        for e in errs:
            print("ERROR", e)
        print("inbox OK" if not errs else f"{len(errs)} error(s)")
        return 1 if errs else 0
    if a.cmd == "check-replicate":
        return check_replicate(ROOT / a.brief, a.project)
    return 2


if __name__ == "__main__":
    sys.exit(main())
