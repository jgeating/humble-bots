import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from wall_class import (classify_hole_wall, head_tangency_ok, long_wall_check,  # noqa: E402
                        thin_span_hole_vs_circle)


def test_min_wall_matches_closed_form():
    # M3 clearance hole r=1.7 at PCD 64 (d=32) in a part of OD 70 (r=35): t = 35 - 32 - 1.7 = 1.3
    c = classify_hole_wall(1.7, 32.0, 35.0)
    assert math.isclose(c.t_min_mm, 1.3, abs_tol=1e-12)


def test_owner_rear_cap_case_is_local_and_passes():
    # Q-0003 / HFB-0002: the owner accepted 1.3 mm here; it is local (hole vs much larger circle)
    c = classify_hole_wall(1.7, 32.0, 35.0)
    assert c.kind == "local" and c.ok and c.floor_mm == 0.80


def test_local_wall_below_abs_floor_fails():
    c = classify_hole_wall(1.7, 32.6, 35.0)  # t = 0.7
    assert c.kind == "local" and not c.ok


def test_thin_span_closed_form_against_flat():
    # Large circle -> flat limit: hole r at depth t from a flat; thin where r(1 - cos a) < T - t
    r, t, T = 2.0, 0.9, 1.5
    R = 1e5
    span = thin_span_hole_vs_circle(r, R - r - t, R, T)
    a = math.acos(1 - (T - t) / r)
    assert math.isclose(span, 2 * r * a, rel_tol=5e-3)


def test_inner_bore_case():
    # hole outside a bore of r=20, centre at 23, r_hole 1.6: t = 23 - 1.6 - 20 = 1.4
    c = classify_hole_wall(1.6, 23.0, 20.0, outer=False)
    assert math.isclose(c.t_min_mm, 1.4, abs_tol=1e-12) and c.kind == "local" and c.ok


def test_long_wall_keeps_structural_floor():
    assert not long_wall_check(1.3).ok
    assert long_wall_check(1.5).ok


def test_head_tangent_allowed_but_not_crossing():
    assert head_tangency_ok(2.75, 32.25, 35.0)          # exactly tangent
    assert not head_tangency_ok(2.75, 32.30, 35.0)      # crosses by 0.05


def test_similar_circles_are_long_and_keep_structural_floor():
    # hole r=1.7 next to a boss bore r=3.0 (< 3x): not "much larger", stays structural
    c = classify_hole_wall(1.7, 6.0, 3.0, outer=False)  # t = 6 - 1.7 - 3 = 1.3
    assert c.kind == "long" and not c.ok
