"""The server's versions: a folder read at start and followed, pushes, and one version per name."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from cadview.server import Hub  # noqa: E402


def test_versions_folder_and_pushes(tmp_path):
    (tmp_path / "01_a.cvz").write_bytes(b"one")
    (tmp_path / "02_b.cvz").write_bytes(b"two")
    idx = tmp_path / "index.json"
    idx.write_text(json.dumps([{"file": "01_a.cvz", "name": "a", "note": "first", "time": "10:00"},
                               {"file": "02_b.cvz", "name": "b"}]))
    hub = Hub()
    assert hub.load_dir(tmp_path, announce=False) == 2
    assert [(r["v"], r["name"], r["note"]) for r in hub.listing()] == [(1, "a", "first"), (2, "b", "")]
    assert hub.data(hub.versions[1]) == b"two"
    assert hub.load_dir(tmp_path, announce=False) == 0                # nothing changed: nothing new

    hub.push(b"pushed b", name="b", note="again")                      # same name: replaces version 2
    hub.push(b"new", name="c")                                         # new name: version 3
    assert [(r["v"], r["name"]) for r in hub.listing()] == [(1, "a"), (2, "b"), (3, "c")]
    assert hub.data(hub.versions[1]) == b"pushed b"

    (tmp_path / "03_c.cvz").write_bytes(b"three")                      # the folder catches up: c now from its file
    idx.write_text(json.dumps(json.loads(idx.read_text()) + [{"file": "03_c.cvz", "name": "c"}]))
    hub.load_dir(tmp_path, announce=False)
    assert len(hub.versions) == 3 and hub.data(hub.versions[2]) == b"three"


def test_folder_without_index_and_unnamed_pushes(tmp_path):
    (tmp_path / "x.cvz").write_bytes(b"x")
    hub = Hub()
    hub.load_dir(tmp_path, announce=False)
    for _ in range(25):
        hub.push(b"p")                                                 # no name: always a new version
    assert hub.versions[0]["name"] == "x"                              # folder versions are never dropped
    assert len(hub.versions) == 21                                     # the last 20 pushes are kept
