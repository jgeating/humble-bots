"""Skeleton YAML -> validated dataclasses. The YAML is the single source of truth (SPEC.md, decision 1).

Fixed units: mm, deg, kg, kg*mm^2, N*m, deg/s. Stable IDs: links L<n>, joints J<n>, actuator types [A-Za-z0-9_]+.
Every frame is written local to its parent link (decision 3): a joint's `origin` is the joint frame in the parent
link's frame, and the child link's origin *is* that joint frame. Global frames are derived (frames.py), never authored.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np
import yaml

from . import se3

SCHEMA = "fusion-skeleton/0.1"
UNITS = {"length": "mm", "angle": "deg", "mass": "kg", "inertia": "kg*mm^2"}
LINK_ID = re.compile(r"^L\d+$")
JOINT_ID = re.compile(r"^J\d+$")
TYPE_ID = re.compile(r"^[A-Za-z][A-Za-z0-9_]*$")
JOINT_TYPES = ("revolute", "continuous", "prismatic", "fixed")
STATUSES = ("exploration", "baseline", "locked")


class SkeletonError(ValueError):
    """Raised with every problem found, not just the first."""


@dataclass(frozen=True)
class Frame:
    xyz: tuple[float, float, float] = (0.0, 0.0, 0.0)  # mm
    rpy: tuple[float, float, float] = (0.0, 0.0, 0.0)  # deg, URDF fixed-axis roll, pitch, yaw

    @property
    def T(self) -> np.ndarray:
        return se3.make(self.xyz, self.rpy)


@dataclass(frozen=True)
class ActuatorType:
    id: str
    mass: float                     # kg, whole actuator
    ratio: float                    # output turns per ... input turns: motor speed = ratio * output speed
    frames: dict[str, Frame]        # named frames in the actuator frame A (z = output axis, origin = output face)
    rotor_inertia: float | None = None  # kg*mm^2 about the motor axis, motor side; None = unknown
    com: tuple[float, float, float] | None = None  # mm in A; None until Fusion reports it
    step: str | None = None
    source: str | None = None


@dataclass(frozen=True)
class ActuatorOffset:
    """Belongs to the joint, not to either link (decision 4). Restricted so the output axis stays the joint axis:
    a slide along the joint z axis, a clocking about it, and an optional flip (output facing -z)."""
    z: float = 0.0        # mm along joint z
    clock: float = 0.0    # deg about joint z
    flip: bool = False    # True: actuator turned 180 deg about joint x

    @property
    def T(self) -> np.ndarray:
        """T_joint_actuator."""
        return se3.make((0, 0, self.z), (180.0 if self.flip else 0.0, 0, self.clock))


@dataclass(frozen=True)
class JointActuator:
    type: str
    offset: ActuatorOffset
    housed_in: str  # "parent" (input side, default) or "child": whose mass and design carry the actuator


@dataclass(frozen=True)
class Limits:
    lower: float | None = None     # deg (mm for prismatic)
    upper: float | None = None
    effort: float | None = None    # N*m (N for prismatic)
    velocity: float | None = None  # deg/s (mm/s)


@dataclass(frozen=True)
class Joint:
    id: str
    type: str
    parent: str
    child: str
    origin: Frame               # joint frame in the parent link frame; joint axis = joint z
    limits: Limits = Limits()
    actuator: JointActuator | None = None
    name: str = ""

    @property
    def housing_link(self) -> str | None:
        if self.actuator is None:
            return None
        return self.parent if self.actuator.housed_in == "parent" else self.child


@dataclass(frozen=True)
class Link:
    id: str
    name: str = ""
    design: str = ""   # Fusion design name; default "<skeleton> <id> <name>"


@dataclass
class Skeleton:
    name: str
    status: str
    links: dict[str, Link]
    joints: dict[str, Joint]
    actuators: dict[str, ActuatorType]
    root: str = field(init=False)
    source: str | None = None

    def __post_init__(self):
        self.root = _root_and_check_tree(self.links, self.joints)

    def proximal_joint(self, link_id: str) -> Joint | None:
        return next((j for j in self.joints.values() if j.child == link_id), None)

    def distal_joints(self, link_id: str) -> list[Joint]:
        return [j for j in self.joints.values() if j.parent == link_id]

    def chain_order(self) -> list[str]:
        """Joint ids, parents before children (breadth first from the root link)."""
        out, todo = [], [self.root]
        while todo:
            lk = todo.pop(0)
            for j in sorted(self.distal_joints(lk), key=lambda j: _num(j.id)):
                out.append(j.id)
                todo.append(j.child)
        return out


def _num(s: str) -> int:
    return int(s[1:])


def _frame(d, where: str, errs: list[str]) -> Frame:
    d = d or {}
    unknown = set(d) - {"xyz", "rpy"}
    if unknown:
        errs.append(f"{where}: unknown keys {sorted(unknown)} (frames take xyz [mm] and rpy [deg])")
    xyz, rpy = d.get("xyz", [0, 0, 0]), d.get("rpy", [0, 0, 0])
    for k, v in (("xyz", xyz), ("rpy", rpy)):
        if not (isinstance(v, (list, tuple)) and len(v) == 3 and all(isinstance(x, (int, float)) for x in v)):
            errs.append(f"{where}.{k}: need three numbers, got {v!r}")
            return Frame()
    return Frame(tuple(float(x) for x in xyz), tuple(float(x) for x in rpy))


def _root_and_check_tree(links, joints) -> str:
    children = [j.child for j in joints.values()]
    twice = sorted({c for c in children if children.count(c) > 1})
    if twice:
        raise SkeletonError(f"links that are the child of two joints (a loop or a typo): {twice}")
    roots = [lk for lk in links if lk not in children]
    if len(roots) != 1:
        raise SkeletonError(f"need exactly one root link (a link that is no joint's child), found {roots}")
    seen, todo = {roots[0]}, [roots[0]]
    while todo:
        lk = todo.pop()
        for j in joints.values():
            if j.parent == lk:
                if j.child in seen:
                    raise SkeletonError(f"{j.id}: link {j.child} reached twice (loop)")
                seen.add(j.child)
                todo.append(j.child)
    if seen != set(links):
        raise SkeletonError(f"links not connected to the root {roots[0]}: {sorted(set(links) - seen)}")
    return roots[0]


def loads(text: str, source: str | None = None) -> Skeleton:
    d = yaml.safe_load(text) or {}
    errs: list[str] = []
    if d.get("schema") != SCHEMA:
        errs.append(f"schema must be {SCHEMA!r}, got {d.get('schema')!r}")
    units = d.get("units", {})
    if units != UNITS:
        errs.append(f"units are fixed and must be written out exactly: {UNITS}, got {units}")
    status = d.get("status", "exploration")
    if status not in STATUSES:
        errs.append(f"status must be one of {STATUSES}")

    acts: dict[str, ActuatorType] = {}
    for aid, a in (d.get("actuators") or {}).items():
        if not TYPE_ID.match(str(aid)):
            errs.append(f"actuator type id {aid!r} must match {TYPE_ID.pattern}")
        frames = {k: _frame(v, f"actuators.{aid}.frames.{k}", errs) for k, v in (a.get("frames") or {}).items()}
        for need in ("output", "mount"):
            if need not in frames:
                errs.append(f"actuators.{aid}.frames: missing {need!r}")
        if not isinstance(a.get("mass"), (int, float)) or a["mass"] <= 0:
            errs.append(f"actuators.{aid}.mass: need a positive number in kg")
        if not isinstance(a.get("ratio"), (int, float)) or a["ratio"] <= 0:
            errs.append(f"actuators.{aid}.ratio: need a positive number")
        ri = a.get("rotor_inertia")
        com = a.get("com")
        acts[aid] = ActuatorType(str(aid), float(a.get("mass") or 0), float(a.get("ratio") or 0), frames,
                                 None if ri is None else float(ri), None if com is None else tuple(map(float, com)),
                                 a.get("step"), a.get("source"))

    links: dict[str, Link] = {}
    for lid, lk in (d.get("links") or {}).items():
        if not LINK_ID.match(str(lid)):
            errs.append(f"link id {lid!r} must match {LINK_ID.pattern}")
        lk = lk or {}
        links[lid] = Link(str(lid), lk.get("name", ""), lk.get("design", ""))

    joints: dict[str, Joint] = {}
    for jid, j in (d.get("joints") or {}).items():
        w = f"joints.{jid}"
        if not JOINT_ID.match(str(jid)):
            errs.append(f"joint id {jid!r} must match {JOINT_ID.pattern}")
        if j.get("type") not in JOINT_TYPES:
            errs.append(f"{w}.type must be one of {JOINT_TYPES}")
        for k in ("parent", "child"):
            if j.get(k) not in links:
                errs.append(f"{w}.{k}: {j.get(k)!r} is not a link")
        lim = j.get("limits") or {}
        if j.get("type") == "revolute" and ("lower" not in lim or "upper" not in lim):
            errs.append(f"{w}.limits: revolute joints need lower and upper (deg)")
        act = None
        if j.get("actuator"):
            a = j["actuator"]
            if a.get("type") not in acts:
                errs.append(f"{w}.actuator.type: {a.get('type')!r} not in actuators")
            off = a.get("offset") or {}
            bad = set(off) - {"z", "clock", "flip"}
            if bad:
                errs.append(f"{w}.actuator.offset: only z [mm], clock [deg], flip keep the output on the joint axis;"
                            f" got {sorted(bad)}")
            housed = a.get("housed_in", "parent")
            if housed not in ("parent", "child"):
                errs.append(f"{w}.actuator.housed_in must be parent or child")
            act = JointActuator(a.get("type"), ActuatorOffset(float(off.get("z", 0)), float(off.get("clock", 0)),
                                                              bool(off.get("flip", False))), housed)
        joints[jid] = Joint(str(jid), j.get("type"), j.get("parent"), j.get("child"),
                            _frame(j.get("origin"), f"{w}.origin", errs),
                            Limits(**{k: lim.get(k) for k in ("lower", "upper", "effort", "velocity")}),
                            act, j.get("name", ""))
    if errs:
        raise SkeletonError("\n".join(errs))
    return Skeleton(str(d.get("name", "skeleton")), status, links, joints, acts, source)


def load(path: str | Path) -> Skeleton:
    p = Path(path)
    return loads(p.read_text(), str(p))
