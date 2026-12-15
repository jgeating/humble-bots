"""URDF from the skeleton YAML plus Fusion's per-link mass export (SPEC.md decision 9).

Input units mm, deg, kg, kg*mm^2; URDF units m, rad, kg, kg*m^2. Each link's inertial block sits at its combined
centre of mass with link-frame axes. Meshes: meshes/<link id>.stl in the link frame, exported by the bridge in mm and
scaled here by 0.001. Rotor armature (proposed extra): J_rotor * ratio^2 on the joint, written to a <transmission>
and to the returned sidecar dict for simulators that read it (MuJoCo <joint armature>, Drake rotor_inertia).
"""
from __future__ import annotations

import math
import xml.etree.ElementTree as ET

import numpy as np

from . import se3
from .massprops import Body, is_physical, link_mass
from .model import Skeleton

MM = 1e-3
KGMM2 = 1e-6


def _f(v: float) -> str:
    return f"{se3._clean(v, 9):.9g}"


def _vec(v) -> str:
    return " ".join(_f(x) for x in v)


def armature(sk: Skeleton, jid: str) -> float | None:
    """kg*m^2 reflected to the joint, or None when the rotor inertia is unknown."""
    a = sk.joints[jid].actuator
    if a is None:
        return None
    at = sk.actuators[a.type]
    if at.rotor_inertia is None:
        return None
    return at.rotor_inertia * KGMM2 * at.ratio ** 2


def build(sk: Skeleton, mass: dict[str, list[dict]], mesh_dir: str = "meshes") -> tuple[str, dict]:
    """mass: link id -> body records from the bridge export ([] when the link has not been exported yet).
    Returns (urdf xml text, report) where report lists armature values and every estimate used."""
    robot = ET.Element("robot", name=sk.name)
    report: dict = {"armature_kg_m2": {}, "notes": [], "missing_mass": []}
    for lid in [sk.root] + [sk.joints[j].child for j in sk.chain_order()]:
        recs = mass.get(lid)
        if recs is None:
            report["missing_mass"].append(lid)
            recs = []
        b: Body = link_mass(sk, lid, recs)
        report["notes"] += b.notes
        if b.mass > 0 and not is_physical(b.inertia) and np.any(b.inertia):
            raise ValueError(f"{lid}: combined inertia is not physical: {b.inertia.tolist()}")
        el = ET.SubElement(robot, "link", name=lid)
        if b.mass > 0:
            ine = ET.SubElement(el, "inertial")
            ET.SubElement(ine, "origin", xyz=_vec(b.com * MM), rpy="0 0 0")
            ET.SubElement(ine, "mass", value=_f(b.mass))
            I = b.inertia * KGMM2
            ET.SubElement(ine, "inertia", ixx=_f(I[0, 0]), ixy=_f(I[0, 1]), ixz=_f(I[0, 2]),
                          iyy=_f(I[1, 1]), iyz=_f(I[1, 2]), izz=_f(I[2, 2]))
        for tag in ("visual", "collision"):
            v = ET.SubElement(el, tag)
            ET.SubElement(v, "origin", xyz="0 0 0", rpy="0 0 0")
            g = ET.SubElement(v, "geometry")
            ET.SubElement(g, "mesh", filename=f"{mesh_dir}/{lid}.stl", scale="0.001 0.001 0.001")
    for jid in sk.chain_order():
        j = sk.joints[jid]
        el = ET.SubElement(robot, "joint", name=jid, type=j.type)
        xyz, rpy = j.origin.xyz, j.origin.rpy
        ET.SubElement(el, "origin", xyz=_vec(np.asarray(xyz) * MM), rpy=_vec([math.radians(a) for a in rpy]))
        ET.SubElement(el, "parent", link=j.parent)
        ET.SubElement(el, "child", link=j.child)
        if j.type != "fixed":
            ET.SubElement(el, "axis", xyz="0 0 1")
        if j.type in ("revolute", "prismatic"):
            conv = math.radians if j.type == "revolute" else (lambda v: v * MM)
            lim = {"lower": _f(conv(j.limits.lower)), "upper": _f(conv(j.limits.upper)),
                   "effort": _f(j.limits.effort or 0.0), "velocity": _f(conv(j.limits.velocity or 0.0))}
            ET.SubElement(el, "limit", **lim)
        arm = armature(sk, jid)
        if j.actuator is not None:
            at = sk.actuators[j.actuator.type]
            tr = ET.SubElement(robot, "transmission", name=f"{jid}_trans")
            ET.SubElement(tr, "type").text = "transmission_interface/SimpleTransmission"
            tj = ET.SubElement(tr, "joint", name=jid)
            ET.SubElement(tj, "hardwareInterface").text = "hardware_interface/EffortJointInterface"
            ta = ET.SubElement(tr, "actuator", name=f"{jid}_{at.id}")
            ET.SubElement(ta, "mechanicalReduction").text = _f(at.ratio)
            report["armature_kg_m2"][jid] = arm
            if arm is not None:
                tr.append(ET.Comment(f" armature = rotor inertia x ratio^2 = {_f(arm)} kg*m^2 "))
            else:
                report["notes"].append(f"{jid}: {at.id} rotor inertia unknown, no armature")
    ET.indent(robot)
    return ET.tostring(robot, encoding="unicode") + "\n", report
