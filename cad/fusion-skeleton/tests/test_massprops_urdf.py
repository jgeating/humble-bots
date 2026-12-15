import xml.etree.ElementTree as ET

import numpy as np
import pytest

from conftest import EXAMPLE
from skeleton import load, loads
from skeleton.massprops import Body, combine, is_physical, link_mass
from skeleton.urdf import armature, build


def rod_x(m, L):
    """Thin rod along x from 0 to L: mass m, com L/2, I about com = m L^2/12 about y and z."""
    i = m * L ** 2 / 12
    return {"mass": m, "com": [L / 2, 0, 0], "inertia": np.diag([0, i, i]).tolist(), "actuator": None}


def test_two_point_masses_parallel_axis():
    b = combine([Body(1.0, np.array([-10.0, 0, 0])), Body(1.0, np.array([10.0, 0, 0]))])
    assert np.allclose(b.com, 0)
    assert np.allclose(np.diag(b.inertia), [0, 200, 200])      # 2 * 1 kg * 10^2 mm^2


def test_split_rod_recombines():
    def half(x):
        i = 0.5 * 50 ** 2 / 12
        return Body(0.5, np.array([x, 0, 0]), np.diag([0, i, i]))
    whole = combine([half(25.0), half(75.0)])
    assert np.allclose(whole.com, [50, 0, 0])
    assert np.allclose(whole.inertia, np.diag([0, 100 ** 2 / 12, 100 ** 2 / 12]))


def test_physical_check():
    assert is_physical(np.diag([1, 2, 3.0]))
    assert not is_physical(np.diag([1, 1, 3.0]))     # violates triangle inequality
    assert not is_physical(np.diag([1, -2, 3.0]))


def test_rotated_inertia_keeps_eigenvalues():
    from skeleton import se3
    b = Body(1.0, np.array([1.0, 2, 3]), np.diag([1.0, 2, 3])).transformed(se3.make((5, 0, 0), (30, 40, 50)))
    assert np.allclose(sorted(np.linalg.eigvalsh(b.inertia)), [1, 2, 3])


def test_actuator_mass_goes_to_housing_link_only():
    sk = load(EXAMPLE)
    l1 = link_mass(sk, "L1", [rod_x(0.2, 100)])   # L1 houses J2's ACT50; J1's preview must not count
    assert np.isclose(l1.mass, 0.2 + 0.410)
    assert any("J2" in n for n in l1.notes) and not any("J1" in n for n in l1.notes)
    l2 = link_mass(sk, "L2", [rod_x(0.3, 300),
                              {"mass": 9.9, "com": [0, 0, 0], "inertia": np.zeros((3, 3)).tolist(), "actuator": "J2"}])
    assert np.isclose(l2.mass, 0.3 + 0.225)        # J2 preview bodies dropped; J3's ACT40 added


def test_fusion_actuator_bodies_replace_catalog():
    sk = load(EXAMPLE)
    act = {"mass": 0.4, "com": [0, 10, 80], "inertia": np.diag([1e2, 2e2, 2.5e2]).tolist(), "actuator": "J2"}
    l1 = link_mass(sk, "L1", [rod_x(0.2, 100), act])
    assert np.isclose(l1.mass, 0.6) and not l1.notes


def test_urdf_units_and_structure():
    sk = load(EXAMPLE)
    xml, rep = build(sk, {lk: [rod_x(0.1, 100)] for lk in sk.links})
    root = ET.fromstring(xml)
    j2 = root.find("joint[@name='J2']")
    assert j2.find("origin").get("xyz") == "0 0 0.08"
    assert np.isclose(float(j2.find("origin").get("rpy").split()[0]), -np.pi / 2)
    assert np.isclose(float(j2.find("limit").get("upper")), np.radians(100))
    assert root.find("joint[@name='J4']").find("axis") is None
    l0 = root.find("link[@name='L0']/inertial")
    assert np.isclose(float(l0.find("mass").get("value")), 0.1 + 0.410)
    assert rep["armature_kg_m2"] == {"J1": None, "J2": None, "J3": None}
    assert rep["missing_mass"] == []


def test_armature_is_rotor_times_ratio_squared():
    sk = loads(EXAMPLE.read_text().replace("rotor_inertia: null    # kg*mm^2, not published", "rotor_inertia: 3.0", 1))
    assert armature(sk, "J1") == pytest.approx(3.0e-6 * 19.5278 ** 2)
    assert armature(sk, "J3") is None
