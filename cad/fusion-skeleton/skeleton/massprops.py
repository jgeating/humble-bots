"""Mass properties: kg, mm, kg*mm^2. Inertia is always about the body's own centre of mass, in the frame's axes.

Fusion's export (fusion/addin ops.mass_properties) is a list of bodies, each tagged with the actuator joint it sits
under (an occurrence named "<J>_act"), or null. link_mass() applies decisions 9 and 10:
  - a link's own bodies count;
  - a housed actuator counts toward its housing link: its Fusion bodies if the design has them, else the catalog
    mass as a point mass at the catalog centre of mass (flagged as an estimate);
  - a preview actuator (the non-housing side) never counts.
"""
from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

from . import se3
from .frames import actuator_frame_in_link
from .model import Skeleton


@dataclass
class Body:
    mass: float                                   # kg
    com: np.ndarray                               # mm
    inertia: np.ndarray = field(default_factory=lambda: np.zeros((3, 3)))  # kg*mm^2 about com
    notes: list[str] = field(default_factory=list)

    def transformed(self, T: np.ndarray) -> "Body":
        R = T[:3, :3]
        return Body(self.mass, se3.apply(T, self.com), R @ self.inertia @ R.T, list(self.notes))


def combine(bodies: list[Body]) -> Body:
    m = sum(b.mass for b in bodies)
    if m <= 0:
        return Body(0.0, np.zeros(3), np.zeros((3, 3)), [n for b in bodies for n in b.notes])
    c = sum(b.mass * b.com for b in bodies) / m
    inertia = np.zeros((3, 3))
    for b in bodies:
        d = b.com - c
        inertia += b.inertia + b.mass * (np.dot(d, d) * np.eye(3) - np.outer(d, d))  # parallel axis
    return Body(m, c, inertia, [n for b in bodies for n in b.notes])


def is_physical(inertia: np.ndarray, tol: float = 1e-12) -> bool:
    """Symmetric, positive semi-definite, and each principal moment <= the sum of the other two."""
    if not np.allclose(inertia, inertia.T, atol=tol):
        return False
    ev = np.linalg.eigvalsh(inertia)
    if ev.min() < -tol:
        return False
    return all(ev[i] <= ev[(i + 1) % 3] + ev[(i + 2) % 3] + tol for i in range(3))


def read_export(path: str | Path) -> list[dict]:
    """massprops.json written by the bridge: {"design": ..., "bodies": [{"path", "mass", "com", "inertia",
    "actuator"}]} with every value already in kg, mm, kg*mm^2, link frame."""
    return json.loads(Path(path).read_text())["bodies"]


def _body(rec: dict) -> Body:
    return Body(float(rec["mass"]), np.asarray(rec["com"], float), np.asarray(rec["inertia"], float))


def link_mass(sk: Skeleton, link_id: str, bodies: list[dict]) -> Body:
    own = [_body(b) for b in bodies if not b.get("actuator")]
    parts = list(own)
    housed = [j for j in sk.joints.values() if j.actuator and j.housing_link == link_id]
    for j in housed:
        fusion = [_body(b) for b in bodies if b.get("actuator") == j.id]
        if fusion:
            parts.extend(fusion)
            continue
        at = sk.actuators[j.actuator.type]
        if at.com is not None:
            com_A, note = np.asarray(at.com, float), f"{j.id}: catalog mass {at.mass} kg at catalog com (estimate)"
        else:
            mid = (np.asarray(at.frames["mount"].xyz) + np.asarray(at.frames["output"].xyz)) / 2
            com_A, note = mid, f"{j.id}: catalog mass {at.mass} kg at mount/output midpoint, no inertia (estimate)"
        parts.append(Body(at.mass, com_A, np.zeros((3, 3)), [note]).transformed(
            actuator_frame_in_link(sk, j.id, link_id)))
    return combine(parts)
