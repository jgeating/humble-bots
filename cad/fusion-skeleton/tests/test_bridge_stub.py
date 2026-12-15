"""The bridge's HTTP + main-thread hand-off, and sync.push, against a stub `adsk` (no Fusion here).
What this proves: token check, op dispatch, error reporting, the three-way plan wiring. What it cannot: any Fusion API
call in ops.py (those need fusion/derive_test and fusion/checks in a real Fusion)."""
import importlib
import json
import socket
import sys
import types
from pathlib import Path

import pytest

from conftest import EXAMPLE, ROOT
from skeleton import load

ADDIN = ROOT / "fusion" / "addin" / "FusionSkeletonBridge"


class _Event:
    def __init__(self):
        self.handlers = []

    def add(self, h):
        self.handlers.append(h)

    def remove(self, h):
        self.handlers.remove(h)


class _App:
    def __init__(self):
        self.event, self.logs = _Event(), []
        self.activeDocument = types.SimpleNamespace(name="stub doc")
        self.currentUser = None

    def registerCustomEvent(self, _id):
        return self.event

    def unregisterCustomEvent(self, _id):
        pass

    def fireCustomEvent(self, _id, _arg):
        for h in self.event.handlers:   # Fusion would run this on its main thread; the stub runs it inline
            h.notify(None)
        return True                     # real Fusion returns False when the event is not live

    def log(self, s):
        self.logs.append(s)


@pytest.fixture
def bridge(tmp_path, monkeypatch):
    app = _App()
    core = types.ModuleType("adsk.core")
    core.Application = types.SimpleNamespace(get=lambda: app)
    core.CustomEventHandler = object
    fusion = types.ModuleType("adsk.fusion")
    adsk = types.ModuleType("adsk")
    adsk.core, adsk.fusion = core, fusion
    monkeypatch.setitem(sys.modules, "adsk", adsk)
    monkeypatch.setitem(sys.modules, "adsk.core", core)
    monkeypatch.setitem(sys.modules, "adsk.fusion", fusion)
    monkeypatch.setenv("HOME", str(tmp_path))
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
    s.close()
    monkeypatch.setenv("FSB_PORT", str(port))
    monkeypatch.syspath_prepend(str(ADDIN))
    monkeypatch.syspath_prepend(str(ROOT / "fusion"))
    for m in ("FusionSkeletonBridge", "ops", "client"):
        sys.modules.pop(m, None)
    mod = importlib.import_module("FusionSkeletonBridge")
    mod.TOKEN_FILE = tmp_path / ".fusion-skeleton" / "token"
    mod.run(None)
    client = importlib.import_module("client")
    yield mod, client, port, tmp_path
    mod.stop(None)


def test_ping_exec_and_errors(bridge):
    mod, client, port, home = bridge
    b = client.Bridge(port=port, token=(home / ".fusion-skeleton" / "token").read_text())
    assert b.ping()["active_document"] == "stub doc"
    assert b.exec("result = 6 * 7") == 42
    with pytest.raises(client.BridgeError, match="unknown op"):
        b.call("_design")
    with pytest.raises(client.BridgeError, match="ZeroDivisionError"):
        b.exec("result = 1 / 0")


def test_token_required(bridge):
    mod, client, port, home = bridge
    with pytest.raises(client.BridgeError, match="X-Token"):
        client.Bridge(port=port, token="wrong").ping()
    assert oct((home / ".fusion-skeleton" / "token").stat().st_mode)[-3:] == "600"


class FakeBridge:
    """Records calls; holds one parameter table for the master."""
    def __init__(self, params):
        self.params, self.calls = params, []

    def call(self, op, **a):
        self.calls.append((op, a))
        if op == "get_params":
            return {k: {"value": v} for k, v in self.params.items()}
        if op == "set_params":
            self.params.update({k: v[0] for k, v in a["values"].items()})
        if op == "write_frames":
            return {f["name"]: "created" for f in a["frames"]}
        if op == "place_occurrences":
            return {p["component"]: 1 for p in a["placements"]}
        return None


def test_push_respects_hand_edits(tmp_path, monkeypatch):
    monkeypatch.syspath_prepend(str(ROOT / "fusion"))
    sys.modules.pop("sync", None)
    sync = importlib.import_module("sync")
    sk = load(EXAMPLE)
    state = tmp_path / "sync_state.json"
    fb = FakeBridge({})
    fmap = {"master": "urn:m", "top": {"skeleton": "urn:ts", "assembly": "urn:ta"},
            "links": {"L1": {"skeleton": "urn:l1s", "assembly": "urn:l1a"},
                      "L2": {"skeleton": "urn:l2s", "assembly": "urn:l2a"}}, "human_links": ["L2"]}
    r = sync.push(sk, fmap, fb, state, log=lambda *_: None)
    assert r["conflicts"] == [] and r["written"]["J2_act_z"] == (30.0, "mm")
    assert set(r["frames"]) == {"top", "L1"}                       # human-owned L2 gets no frame writes
    assert set(r["placed"]) == {"top", "L1"}
    l1 = next(a["placements"] for op, a in fb.calls if op == "place_occurrences" and a["placements"][0]["component"].startswith("J"))
    assert {p["component"]: p["visible"] for p in l1} == {"J1_act": False, "J2_act": True}   # J1 preview hidden
    fb.params["J2_act_z"] = 33.0                                     # the owner edits the master in Fusion
    r2 = sync.push(sk, fmap, fb, state, log=lambda *_: None)
    assert r2["conflicts"] == ["J2_act_z"] and fb.params["J2_act_z"] == 33.0
    assert json.loads(state.read_text())["J2_act_z"] == 30.0
