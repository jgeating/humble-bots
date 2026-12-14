#!/usr/bin/env python3
"""Write scope (protocol §2, decision 0002 R3): default-deny.

A path is `free` only if it is in the author's own workspace, in its own analysis/results/tick folder, in inbox/
(validated separately), or is the orchestrator's own daily report or scoreboard. `protocol/` needs two reviews and
the owner. Another agent's folder is `forbidden`. Everything else, including paths nobody listed (benchmarks/reference/,
cad/, pcba/, docs/, libraries/, root files) and the author's own rules file `<agent>/AGENTS.md` (§7), needs a peer `review`.
"""
from __future__ import annotations

import re

AGENTS = ("claude", "gemini", "chatgpt")
OWNED = re.compile(r"^(?:projects/[^/]+/analyses|benchmarks/results|updates/ticks)/(?P<owner>[^/]+)/")
ORCHESTRATOR_FILES = re.compile(r"^(?:updates/daily/[^/]+\.md|updates/scoreboard\.json)$")
FREE, REVIEW, PROTOCOL, FORBIDDEN = "free", "review", "protocol", "forbidden"


def classify(path: str, agent: str, orchestrator: str | None = None) -> tuple[str, str]:
    """(kind, reason) for one changed path on a branch authored by `agent`."""
    top = path.split("/", 1)[0]
    if top in AGENTS and top != agent:
        return FORBIDDEN, f"inside {top}/ (not {agent}'s workspace)"
    if path == f"{agent}/AGENTS.md":
        return REVIEW, "own rules file (protocol §7: rules files are reviewed like code)"
    if top == agent:
        return FREE, "own workspace"
    m = OWNED.match(path)
    if m:
        if m.group("owner") != agent:
            return FORBIDDEN, f"inside {m.group('owner')}'s analysis/results/ticks folder"
        return FREE, "own analysis/results/tick folder"
    if top == "inbox":
        return FREE, "inbox message (validated)"
    if top == "protocol":
        return PROTOCOL, "protocol change"
    if ORCHESTRATOR_FILES.match(path):
        if orchestrator and agent == orchestrator:
            return FREE, "orchestrator's daily report / scoreboard"
        return REVIEW, "daily report / scoreboard by a non-orchestrator"
    return REVIEW, "shared (default-deny)"


def orchestrator(roles_md: str) -> str | None:
    """The `protocol` row of ROLES.md names who runs the overnight cycle and so writes the daily report."""
    for line in roles_md.splitlines():
        cells = [c.replace("`", "").strip() for c in line.strip().strip("|").split("|")]
        if len(cells) > 1 and cells[0].split()[0:1] == ["protocol"] and cells[1] in AGENTS:
            return cells[1]
    return None


def needs_review(path: str, agent: str, orchestrator_: str | None = None) -> bool:
    return classify(path, agent, orchestrator_)[0] != FREE
