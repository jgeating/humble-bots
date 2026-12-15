"""Rigid transforms as 4x4 numpy arrays. Lengths in mm, angles in deg at the API edge, radians inside.

Rotation convention is URDF's: rpy = (roll, pitch, yaw) about fixed X, Y, Z, so R = Rz(yaw) @ Ry(pitch) @ Rx(roll).
T_a_b maps coordinates in frame b to frame a: p_a = T_a_b @ p_b. Composition: T_a_c = T_a_b @ T_b_c.
"""
from __future__ import annotations

import math

import numpy as np

EPS = 1e-9


def rot_x(deg: float) -> np.ndarray:
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], float)


def rot_y(deg: float) -> np.ndarray:
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], float)


def rot_z(deg: float) -> np.ndarray:
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], float)


def rpy_to_R(rpy_deg) -> np.ndarray:
    r, p, y = rpy_deg
    return rot_z(y) @ rot_y(p) @ rot_x(r)


def R_to_rpy(R: np.ndarray) -> tuple[float, float, float]:
    """Inverse of rpy_to_R. At gimbal lock (pitch = +-90) roll is set to 0 and yaw absorbs it."""
    sp = -R[2, 0]
    sp = max(-1.0, min(1.0, sp))
    pitch = math.asin(sp)
    if abs(abs(sp) - 1.0) < 1e-12:
        roll = 0.0
        yaw = math.atan2(-R[0, 1], R[1, 1])
    else:
        roll = math.atan2(R[2, 1], R[2, 2])
        yaw = math.atan2(R[1, 0], R[0, 0])
    return tuple(_clean(math.degrees(a)) for a in (roll, pitch, yaw))


def make(xyz=(0.0, 0.0, 0.0), rpy=(0.0, 0.0, 0.0)) -> np.ndarray:
    T = np.eye(4)
    T[:3, :3] = rpy_to_R(rpy)
    T[:3, 3] = xyz
    return T


def inv(T: np.ndarray) -> np.ndarray:
    R, p = T[:3, :3], T[:3, 3]
    Ti = np.eye(4)
    Ti[:3, :3] = R.T
    Ti[:3, 3] = -R.T @ p
    return Ti


def xyz_rpy(T: np.ndarray) -> tuple[tuple[float, ...], tuple[float, ...]]:
    return tuple(_clean(v) for v in T[:3, 3]), R_to_rpy(T[:3, :3])


def apply(T: np.ndarray, p) -> np.ndarray:
    return T[:3, :3] @ np.asarray(p, float) + T[:3, 3]


def is_rigid(T: np.ndarray, tol: float = 1e-9) -> bool:
    R = T[:3, :3]
    return (np.allclose(R.T @ R, np.eye(3), atol=tol) and abs(np.linalg.det(R) - 1.0) < tol
            and np.allclose(T[3], [0, 0, 0, 1], atol=tol))


def axis_aligned_rotation(T: np.ndarray, tol: float = 1e-9) -> bool:
    """True when every frame axis lies along a parent axis (all rotations are multiples of 90 deg)."""
    R = np.abs(T[:3, :3])
    return bool(np.all((R < tol) | (np.abs(R - 1) < tol)))


def _clean(v: float, nd: int = 9) -> float:
    v = round(float(v), nd)
    return 0.0 if v == 0 else v  # no -0.0 in YAML / parameter output
