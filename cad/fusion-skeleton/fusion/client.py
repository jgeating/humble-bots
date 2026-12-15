"""Agent-side client for the FusionSkeletonBridge add-in (localhost HTTP + token). Standard library only.

    b = Bridge()                       # port from FSB_PORT (47821), token from ~/.fusion-skeleton/token
    b.ping()
    b.call("set_params", values={"J2_act_z": [30, "mm"]})
    b.exec("result = app.activeDocument.name")
"""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from pathlib import Path


class BridgeError(RuntimeError):
    pass


class Bridge:
    def __init__(self, port: int | None = None, token: str | None = None, timeout: float = 660.0):
        self.base = f"http://127.0.0.1:{port or int(os.environ.get('FSB_PORT', '47821'))}"
        tf = Path.home() / ".fusion-skeleton" / "token"
        self.token = token or (tf.read_text().strip() if tf.exists() else "")
        self.timeout = timeout

    def _req(self, method: str, path: str, body: dict | None = None):
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(self.base + path, data=data, method=method,
                                     headers={"X-Token": self.token, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as r:  # noqa: S310 - fixed localhost URL
                ans = json.loads(r.read())
        except urllib.error.HTTPError as e:
            ans = json.loads(e.read() or b"{}")
        except urllib.error.URLError as e:
            raise BridgeError(f"bridge not reachable at {self.base}: is Fusion running with the add-in on? {e}")
        if not ans.get("ok"):
            raise BridgeError(ans.get("error", "unknown error") + ("\n" + ans["trace"] if ans.get("trace") else ""))
        return ans.get("result")

    def ping(self):
        return self._req("GET", "/ping")

    def call(self, op: str, **args):
        return self._req("POST", "/call", {"op": op, "args": args})

    def exec(self, code: str):
        return self._req("POST", "/exec", {"code": code})
