"""Frame maths for every design level (SPEC.md decisions 3, 4, 5, 10).

Design levels and what each one's skeleton holds, all in that design's own coordinates:
  top      the top-level assembly: every joint frame in global coordinates at the zero pose
  link Lk  origin = Lk's proximal joint frame; each distal joint J in Lk coordinates (= J.origin, as authored);
           for each actuator Lk houses: J_act (actuator frame) and J_act_mount (where Lk bolts to it);
           for the actuator on Lk's proximal joint, if another link houses it: Jp_act and Jp_act_output,
           used only to place the hidden preview and to check how the output mates (decision 10)
  actuator its own catalog frames, in the actuator frame A (z = output axis, origin = output face)

Shared values (actuator offsets, catalog frames) become master parameters (params()); where a frame's position is a
straight sum of them, frame_expressions() gives Fusion expressions in those names so a hand edit in the master flows
down by Derive rather than through the agent.
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from . import se3
from .model import Skeleton

AXIS_TOL = 1e-9


@dataclass(frozen=True)
class NamedFrame:
    name: str
    T: np.ndarray           # in the design's own coordinates, mm
    role: str               # joint | actuator | mount | output | origin
    preview: bool = False   # True: hidden reference only (decision 10)

    def as_dict(self) -> dict:
        xyz, rpy = se3.xyz_rpy(self.T)
        d = {"name": self.name, "role": self.role, "xyz": list(xyz), "rpy": list(rpy)}
        if self.preview:
            d["preview"] = True
        return d


def global_frames(sk: Skeleton) -> dict[str, np.ndarray]:
    """T_world_X for every link and joint at the zero pose. The root link frame is the world frame."""
    out = {sk.root: np.eye(4)}
    for jid in sk.chain_order():
        j = sk.joints[jid]
        out[jid] = out[j.parent] @ j.origin.T
        out[j.child] = out[jid]  # decision 3: the child link's origin is its proximal joint frame
    return out


def actuator_frame_in_link(sk: Skeleton, jid: str, link_id: str) -> np.ndarray:
    """T_link_A for the actuator on joint jid, in the parent or the child link of that joint."""
    j = sk.joints[jid]
    if j.actuator is None:
        raise ValueError(f"{jid} has no actuator")
    off = j.actuator.offset.T
    if link_id == j.parent:
        return j.origin.T @ off
    if link_id == j.child:
        return off  # child origin == joint frame
    raise ValueError(f"{link_id} is neither side of {jid}")


def link_frames(sk: Skeleton, link_id: str) -> list[NamedFrame]:
    out = [NamedFrame("origin", np.eye(4), "origin")]
    for j in sorted(sk.distal_joints(link_id), key=lambda j: int(j.id[1:])):
        out.append(NamedFrame(j.id, j.origin.T, "joint"))
    touching = sorted(sk.distal_joints(link_id), key=lambda j: int(j.id[1:]))
    pj = sk.proximal_joint(link_id)
    if pj is not None:
        touching = [pj] + touching
    for j in touching:
        if j.actuator is None:
            continue
        TA = actuator_frame_in_link(sk, j.id, link_id)
        at = sk.actuators[j.actuator.type]
        houses = j.housing_link == link_id
        out.append(NamedFrame(f"{j.id}_act", TA, "actuator", preview=not houses))
        face = "mount" if houses else "output"
        out.append(NamedFrame(f"{j.id}_act_{face}", TA @ at.frames[face].T, face, preview=not houses))
    return out


def top_frames(sk: Skeleton) -> list[NamedFrame]:
    g = global_frames(sk)
    return [NamedFrame(jid, g[jid], "joint") for jid in sk.chain_order()]


def actuator_frames(sk: Skeleton, type_id: str) -> list[NamedFrame]:
    at = sk.actuators[type_id]
    return [NamedFrame("origin", np.eye(4), "origin")] + [
        NamedFrame(k, f.T, k if k in ("mount", "output") else "frame") for k, f in sorted(at.frames.items())]


def params(sk: Skeleton) -> dict[str, tuple[float, str]]:
    """The master parameters (decision 6): name -> (value, unit). Shared values only; everything a single design
    owns stays a sketch dimension in that design (owner preference: sketch dimensions over user parameters)."""
    out: dict[str, tuple[float, str]] = {}
    for jid in sk.chain_order():
        a = sk.joints[jid].actuator
        if a is None:
            continue
        out[f"{jid}_act_z"] = (a.offset.z, "mm")
        out[f"{jid}_act_clock"] = (a.offset.clock, "deg")
        out[f"{jid}_act_flip"] = (180.0 if a.offset.flip else 0.0, "deg")
    used = sorted({sk.joints[j].actuator.type for j in sk.joints if sk.joints[j].actuator})
    for t in used:
        for fname in ("mount", "output"):
            f = sk.actuators[t].frames[fname]
            for ax, v in zip("xyz", f.xyz):
                out[f"{t}_{fname}_{ax}"] = (v, "mm")
            for ax, v in zip(("rx", "ry", "rz"), f.rpy):
                out[f"{t}_{fname}_{ax}"] = (v, "deg")
    return out


def _fmt(v: float) -> str:
    return f"{se3._clean(v, 6):g}"


def frame_expressions(sk: Skeleton, link_id: str) -> dict[str, list[str] | None]:
    """Fusion expressions (mm) for the x, y, z of each actuator mount/output frame in a link, written in the master
    parameter names. None where the frame is not a plain sum: the joint axis is not along a link axis, or the
    catalog face is off the actuator axis. In those cases the agent places the frame numerically."""
    out: dict[str, list[str] | None] = {}
    pj = sk.proximal_joint(link_id)
    for j in ([pj] if pj else []) + sk.distal_joints(link_id):
        if j.actuator is None:
            continue
        at = sk.actuators[j.actuator.type]
        face = "mount" if j.housing_link == link_id else "output"
        f = at.frames[face]
        name = f"{j.id}_act_{face}"
        TJ = j.origin.T if link_id == j.parent else np.eye(4)
        zax = TJ[:3, 2]
        if abs(f.xyz[0]) > AXIS_TOL or abs(f.xyz[1]) > AXIS_TOL or not se3.axis_aligned_rotation(TJ):
            out[name] = None
            continue
        sign = "-" if j.actuator.offset.flip else "+"
        inner = f"({j.id}_act_z {sign} {at.id}_{face}_z)"
        exprs = []
        for i in range(3):
            base = TJ[i, 3]
            k = zax[i]
            term = "" if abs(k) < AXIS_TOL else (f" + {inner}" if k > 0 else f" - {inner}")
            exprs.append(f"{_fmt(base)} mm{term}")
        out[name] = exprs
    return out


def eval_expr(expr: str, prm: dict[str, tuple[float, str]]) -> float:
    """Evaluate one of frame_expressions()' strings (mm). For tests and for the sync check."""
    env = {k: v for k, (v, _) in prm.items()}
    return float(eval(expr.replace(" mm", ""), {"__builtins__": {}}, env))  # noqa: S307 - our own strings
