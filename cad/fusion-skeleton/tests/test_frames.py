import numpy as np
import pytest

from conftest import EXAMPLE
from skeleton import frames as F
from skeleton import load, loads


@pytest.fixture
def sk():
    return load(EXAMPLE)


def _f(frames, name):
    return next(f for f in frames if f.name == name)


def test_globals_chain(sk):
    g = F.global_frames(sk)
    assert np.allclose(g["J3"][:3, 3], [300, 0, 140])
    assert np.allclose(g["J2"][:3, 2], [0, 1, 0])           # shoulder axis along world +y
    assert np.allclose(g["J4"][:3, 2], [1, 0, 0])           # tool z along the outstretched arm
    for lk in sk.links:                                     # decision 3: link origin = proximal joint frame
        pj = sk.proximal_joint(lk)
        if pj:
            assert np.allclose(g[lk], g[pj.id])


def test_local_round_trip(sk):
    """Each link's distal joint, mapped through the link's global frame, lands on the global joint frame."""
    g = F.global_frames(sk)
    for lk in sk.links:
        for nf in F.link_frames(sk, lk):
            if nf.role == "joint":
                assert np.allclose(g[lk] @ nf.T, g[nf.name])


def test_actuator_frame_agrees_on_both_sides(sk):
    """Decision 4: one offset, both neighbours. Parent's and child's actuator frames are the same place in the world."""
    g = F.global_frames(sk)
    for jid in ("J1", "J2", "J3"):
        j = sk.joints[jid]
        a_par = g[j.parent] @ F.actuator_frame_in_link(sk, jid, j.parent)
        a_chi = g[j.child] @ F.actuator_frame_in_link(sk, jid, j.child)
        assert np.allclose(a_par, a_chi)
        assert np.allclose(a_par[:3, 2], g[jid][:3, 2] * (-1 if j.actuator.offset.flip else 1))  # axis kept


def test_shifting_actuator_moves_both_links_together(sk):
    text = EXAMPLE.read_text().replace("offset: {z: 30, clock: 0}", "offset: {z: 42.5, clock: 0}")
    sk2 = loads(text)
    for lk, name in (("L1", "J2_act_mount"), ("L2", "J2_act_output")):
        d = _f(F.link_frames(sk2, lk), name).T[:3, 3] - _f(F.link_frames(sk, lk), name).T[:3, 3]
        assert np.isclose(np.linalg.norm(d), 12.5)
    # the joints themselves did not move
    assert np.allclose(F.global_frames(sk)["J3"], F.global_frames(sk2)["J3"])


def test_preview_only_on_the_non_housing_side(sk):
    l1, l2 = F.link_frames(sk, "L1"), F.link_frames(sk, "L2")
    assert not _f(l1, "J2_act_mount").preview
    assert _f(l2, "J2_act_output").preview
    assert all(f.name != "J2_act_mount" for f in l2)


def test_expressions_evaluate_to_the_numeric_frames(sk):
    prm = F.params(sk)
    n = 0
    for lk in sk.links:
        numeric = {f.name: f.T[:3, 3] for f in F.link_frames(sk, lk)}
        for name, ex in F.frame_expressions(sk, lk).items():
            assert ex is not None
            assert np.allclose([F.eval_expr(e, prm) for e in ex], numeric[name])
            n += 1
    assert n == 6


def test_expression_none_when_joint_axis_is_skew():
    text = EXAMPLE.read_text().replace("origin: {xyz: [300, 0, 0]}", "origin: {xyz: [300, 0, 0], rpy: [0, 0, 30]}")
    sk = loads(text)
    assert F.frame_expressions(sk, "L2")["J3_act_mount"] is None
    assert F.frame_expressions(sk, "L3")["J3_act_output"] is not None  # child side is still on its own axis


def test_params_are_shared_values_only(sk):
    p = F.params(sk)
    assert p["J3_act_flip"] == (180.0, "deg")
    assert p["ACT50_mount_z"] == (-49.3, "mm")
    assert not any(k.startswith("J4") for k in p)      # J4 has no actuator
