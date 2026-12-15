"""Three-way sync plan for master parameters (SPEC.md decision 8 and proposed decision 11).

  desired  what the YAML says now (frames.params)
  pushed   what the agent last wrote to Fusion (state file sync_state.json, committed with the YAML)
  current  what Fusion holds now (read through the bridge)

Per parameter:
  current == pushed             -> Fusion untouched since the last push: write desired if it differs   (push)
  current != pushed             -> changed by hand in Fusion: never overwrite while the agent is in charge   (conflict)
  current == desired            -> already in step (noop), whoever changed it
  missing in Fusion             -> create (create)
  in Fusion, not in the YAML    -> left alone, reported (orphan)
Values compare within TOL in their own unit (mm or deg).
"""
from __future__ import annotations

from dataclasses import dataclass

TOL = 1e-6


@dataclass(frozen=True)
class Action:
    name: str
    kind: str                 # push | create | noop | conflict | orphan
    desired: float | None
    current: float | None
    pushed: float | None
    unit: str

    def line(self) -> str:
        return f"{self.kind:8s} {self.name:24s} yaml={self.desired} fusion={self.current} last_push={self.pushed} {self.unit}"


def _eq(a, b) -> bool:
    return a is not None and b is not None and abs(a - b) <= TOL


def plan(desired: dict[str, tuple[float, str]], pushed: dict[str, float],
         current: dict[str, float]) -> list[Action]:
    out = []
    for name, (dv, unit) in sorted(desired.items()):
        cv, pv = current.get(name), pushed.get(name)
        if cv is None:
            kind = "create"
        elif _eq(cv, dv):
            kind = "noop"
        elif pv is not None and not _eq(cv, pv):
            kind = "conflict"
        elif pv is None:
            kind = "conflict"  # exists in Fusion but the agent never pushed it: someone else made it
        else:
            kind = "push"
        out.append(Action(name, kind, dv, cv, pv, unit))
    for name in sorted(set(current) - set(desired)):
        out.append(Action(name, "orphan", None, current[name], pushed.get(name), ""))
    return out


def writes(actions: list[Action]) -> dict[str, tuple[float, str]]:
    """What the agent may write now: pushes and creates only. Conflicts wait for the owner (or for a YAML edit that
    adopts the Fusion value, which turns them into noops)."""
    return {a.name: (a.desired, a.unit) for a in actions if a.kind in ("push", "create")}


def new_state(pushed: dict[str, float], actions: list[Action]) -> dict[str, float]:
    st = dict(pushed)
    for a in actions:
        if a.kind in ("push", "create", "noop"):
            st[a.name] = a.desired
    return st
