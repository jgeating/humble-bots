import itertools
import math

import numpy as np
import pytest

from skeleton import se3


def test_rpy_matches_urdf_fixed_axis_order():
    # URDF: roll about X, then pitch about Y, then yaw about Z, all fixed axes -> R = Rz Ry Rx
    R = se3.rpy_to_R((30, 20, 10))
    assert np.allclose(R, se3.rot_z(10) @ se3.rot_y(20) @ se3.rot_x(30))


def test_rot_z_90_maps_x_to_y():
    assert np.allclose(se3.rot_z(90) @ [1, 0, 0], [0, 1, 0])


@pytest.mark.parametrize("rpy", [(10, 20, 30), (-170, 45, 120), (0, 0, 0), (90, 0, 0), (33, -71, -4)])
def test_rpy_round_trip(rpy):
    assert np.allclose(se3.R_to_rpy(se3.rpy_to_R(rpy)), rpy, atol=1e-9)


@pytest.mark.parametrize("pitch", [90, -90])
def test_gimbal_lock_round_trips_the_rotation(pitch):
    R = se3.rpy_to_R((25, pitch, 40))
    assert np.allclose(se3.rpy_to_R(se3.R_to_rpy(R)), R, atol=1e-9)


def test_inverse_and_compose():
    a, b = se3.make((1, 2, 3), (10, 20, 30)), se3.make((-5, 7, 0.5), (-40, 5, 100))
    assert np.allclose(se3.inv(a) @ a, np.eye(4))
    assert np.allclose(se3.inv(a @ b), se3.inv(b) @ se3.inv(a))
    assert se3.is_rigid(a @ b)


def test_axis_aligned_detection():
    for r, p, y in itertools.product((0, 90, 180, -90), repeat=3):
        assert se3.axis_aligned_rotation(se3.make(rpy=(r, p, y)))
    assert not se3.axis_aligned_rotation(se3.make(rpy=(0, 0, 30)))


def test_no_negative_zero():
    xyz, rpy = se3.xyz_rpy(se3.make((0, 0, 0), (0, 0, 0)) @ se3.make((-0.0, 0, 0)))
    assert all(math.copysign(1, v) > 0 for v in xyz + rpy)
