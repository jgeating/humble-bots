"""The sketches store: a shot from the viewer, a sheet saved on it, history, the frozen scale, deleting, the list."""
import base64
import json
import struct
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from cadview.sketches import Store, import_shot  # noqa: E402


def png(w, h):
    raw = b"".join(b"\0" + b"\0\0\0\0" * w for _ in range(h))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


def test_shot_sheet_history_delete(tmp_path):
    store = Store(tmp_path / "sketches")
    shots = store.set("shots")
    req = {"image_png_b64": base64.b64encode(png(40, 30)).decode(), "width_px": 40, "height_px": 30, "to_scale": True,
           "px_per_mm": 2.0, "right": [1, 0, 0], "up": [0, 0, 1], "look": [0, 1, 0], "plane_point_mm": [0, 0, 0],
           "model": "Arm", "version": 3, "version_name": "S1 build 2"}
    r = import_shot(shots.dir, req)
    V = r["view"]                                          # named by model and version, so the folder reads by them
    assert V == "arm-v3-1" and r["to_scale"]
    assert import_shot(shots.dir, req)["view"] == "arm-v3-2"
    assert import_shot(shots.dir, {**req, "model": ""})["view"] == "shot1"
    sheet = shots.sheet(V)
    assert (sheet["width_px"], sheet["height_px"], sheet["px_per_mm"], sheet["model"]) == (40, 30, 2.0, "S1 build 2")

    try:                                                   # a sheet of another size is refused: it would break the mm
        shots.save(V, 1, "png", png(41, 30))
        raise AssertionError("a wrong size was saved")
    except ValueError:
        pass
    shots.readback = lambda st: None                       # the mm read-back is strokes.py's own business
    shots.save(V, 1, "png", png(40, 30))
    shots.save(V, 1, "json", json.dumps({"strokes": [{"ink": "red", "pts": [[1, 1, 2]]}]}).encode())
    st = shots.stem(V, 1)
    assert st.with_suffix(".png").exists() and Path(f"{st}.underlay.png").exists()
    assert json.loads(Path(f"{st}.view.json").read_text())["px_per_mm"] == 2.0          # the scale, frozen
    assert json.loads(Path(f"{st}.pad.json").read_text())["view_json"] == f"{st.name}.view.json"
    shots.save(V, 1, "png", png(40, 30))             # a second save keeps the first in history/
    assert len(list((shots.sk / "history").glob(f"shots_{V}_1.*.png"))) == 1
    assert shots.sheets(V) == [1]

    shots.composite(st)
    listed = store.gallery("s1 build 2")
    assert [(g["view"], g["n"]) for g in listed] == [(V, 1)] and store.gallery("other model") == []

    try:                                                   # a picture drawn on is never dropped
        shots.drop(V)
        raise AssertionError("dropped a picture with a sheet")
    except ValueError:
        pass
    assert shots.drop("arm-v3-2") == {"dropped": 1} and "arm-v3-2" not in shots.views()
    gone = shots.delete(V, 1)                        # filed away, never erased
    assert gone["deleted"] >= 4 and shots.sheets(V) == []
    assert any(f.name.endswith(f"shots_{V}_1.png") for f in (shots.sk / "deleted").iterdir())
