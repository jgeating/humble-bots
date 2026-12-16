"""python -m pytest tools/viewer/tests  (the build123d part needs build123d; the rest needs only numpy)"""
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from cadview import Mesh, Part, decode, encode  # noqa: E402


def test_round_trip_quantization():
    pos = np.array([[0, 0, 0], [100, 0, 0], [0, 50, 0], [0, 0, 25]], np.float32)
    tri = np.array([[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]])
    edges = np.stack([pos[[0, 1]], pos[[0, 2]]])
    data = encode([Mesh(pos, tri, edges)], [Part("tet", 0, "#ff0000", matrix=list(np.eye(4).reshape(-1)))], title="t")
    d = decode(data)
    m = d["meshes"][0]
    assert np.abs(m["pos"] - pos).max() < 100 / 65535 + 1e-9          # 16 bits over the box
    assert (m["tri"] == tri).all() and m["edges"].shape == (2, 2, 3)
    assert d["head"]["parts"][0]["n"] == "tet" and d["head"]["title"] == "t"


def test_wide_indices():
    n = 70000
    pos = np.random.default_rng(0).random((n, 3)).astype(np.float32)
    tri = np.arange(3 * 1000).reshape(-1, 3) * 20
    d = decode(encode([Mesh(pos, tri)], [Part("p", 0)]))
    assert d["head"]["meshes"][0]["w"] == 4 and (d["meshes"][0]["tri"] == tri).all()


def test_build123d_instances():
    b3d = pytest.importorskip("build123d")
    from cadview.tess import collect
    s = b3d.Cylinder(2, 10)
    a, b = s.moved(b3d.Location((10, 0, 0))), s.moved(b3d.Location((-10, 0, 0)))
    a.label, b.label = "a", "b"
    meshes, parts = collect([b3d.Compound(children=[a, b], label="pair"), b3d.Box(5, 5, 5)])
    assert len(parts) == 3 and len(meshes) == 2                         # the two cylinders share one mesh
    assert parts[0].group == "pair" and parts[0].matrix[3] == pytest.approx(10)
    assert meshes[0].edges is not None and len(meshes[0].edges) > 0     # the circles, not the seam
