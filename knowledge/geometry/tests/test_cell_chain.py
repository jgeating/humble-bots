"""Tests for cell_chain against shapes with known answers."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from cell_chain import check_chain, check_holes, check_cell  # noqa: E402


def stadium(w=4.0, r=1.0):
    """Two lines of length w joined by two R=r semicircles, travelled ccw: all G1."""
    return [
        {"type": "line", "p0": [0, -r], "p1": [w, -r]},
        {"type": "arc", "c": [w, 0], "r": r, "p0": [w, -r], "p1": [w, r], "ccw": True},
        {"type": "line", "p0": [w, r], "p1": [0, r]},
        {"type": "arc", "c": [0, 0], "r": r, "p0": [0, r], "p1": [0, -r], "ccw": True},
    ]


def square(s=2.0):
    pts = [(0, 0), (s, 0), (s, s), (0, s)]
    return [{"type": "line", "p0": list(pts[i]), "p1": list(pts[(i + 1) % 4])} for i in range(4)]


def test_stadium_is_clean():
    rep = check_chain(stadium(), r_min_mm=0.5)
    assert rep.ok and rep.closed
    assert rep.r_min_mm == 1.0
    assert math.isclose(rep.shortest_edge_mm, math.pi, rel_tol=1e-9)  # semicircle, R1


def test_square_has_four_right_angle_vertices():
    rep = check_chain(square(), r_min_mm=0.5)
    assert not rep.ok
    assert len(rep.vertices) == 4
    assert all(math.isclose(k, 90.0, abs_tol=1e-9) for _, k in rep.vertices)


def test_clockwise_arc_flagged_as_cusp():
    s = stadium()
    s[1]["ccw"] = False  # same end points, wrong sense: 180 deg reversal at both joints
    rep = check_chain(s, r_min_mm=0.5)
    assert len(rep.vertices) == 2
    assert all(math.isclose(k, 180.0, abs_tol=1e-6) for _, k in rep.vertices)


def test_open_chain_and_radius_floor():
    s = stadium(r=0.2)
    rep = check_chain(s[:-1], r_min_mm=0.3)
    assert not rep.closed
    assert [i for i, _ in rep.small_radii] == [1]


def test_arc_off_its_radius():
    s = stadium()
    s[1]["r"] = 1.01
    rep = check_chain(s, r_min_mm=0.5)
    assert rep.bad_arcs and rep.bad_arcs[0][0] == 1


def test_holes_need_purpose():
    holes = [{"family": "post", "c": [0, 32], "d": 3.2, "purpose": "M3 housing post"},
             {"family": "via", "c": [1, 20], "d": 0.3, "purpose": ""},
             {"family": "pin", "c": [2, 30], "d": 0.0, "purpose": "phase pin"}]
    assert check_holes(holes) == [(1, "no family/purpose"), (2, "non-positive diameter")]


def test_check_cell_runs_each_chain():
    out = check_cell({"tooth": stadium(), "coil": stadium(6, 2), "holes": []}, r_min_mm=0.5)
    assert out["tooth"].ok and out["coil"].ok and out["holes"] == []
