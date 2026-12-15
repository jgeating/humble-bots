"""FusionSkeletonBridge: a local HTTP bridge so the agent can drive Fusion under the hood (SPEC.md decision 8).

No buttons, no UI. On start it listens on 127.0.0.1:<port> (default 47821, env FSB_PORT) and needs the token in
~/.fusion-skeleton/token (created on first start, mode 0600) as header "X-Token" on every request.

  GET  /ping                         -> {"ok": true, "version", "active_document"}
  POST /call   {"op": name, "args"}  -> {"ok": true, "result": ...}  runs ops.<name>(**args) on Fusion's main thread
  POST /exec   {"code": "..."}       -> {"ok": true, "result": ...}  runs Python on the main thread; set `result`

Fusion's API is single-threaded: the HTTP thread queues each request and fires a custom event; the handler runs on
the main thread and hands the answer back. /exec runs arbitrary code, which is why the server binds to localhost only
and checks the token. Stop the add-in (Utilities > Add-Ins) to cut the agent off at any time (decision 2).
"""
from __future__ import annotations

import importlib
import json
import os
import queue
import secrets
import sys
import threading
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import adsk.core

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
import ops  # noqa: E402

VERSION = "0.1.0"
EVENT_ID = "FusionSkeletonBridge.call"
PORT = int(os.environ.get("FSB_PORT", "47821"))
TOKEN_FILE = Path.home() / ".fusion-skeleton" / "token"
TIMEOUT_S = float(os.environ.get("FSB_TIMEOUT_S", "600"))

_app: adsk.core.Application | None = None
_server: ThreadingHTTPServer | None = None
_event = None
_handler = None
_jobs: "queue.Queue[dict]" = queue.Queue()


def _token() -> str:
    TOKEN_FILE.parent.mkdir(parents=True, exist_ok=True)
    if not TOKEN_FILE.exists():
        TOKEN_FILE.write_text(secrets.token_urlsafe(32))
        os.chmod(TOKEN_FILE, 0o600)
    return TOKEN_FILE.read_text().strip()


def _run_job(job: dict):
    """Main thread. Executes one job and stores its answer."""
    try:
        if job["kind"] == "exec":
            env = {"adsk": adsk, "app": _app, "ops": ops, "result": None}
            exec(compile(job["code"], "<bridge exec>", "exec"), env)  # noqa: S102 - localhost + token only
            job["answer"] = {"ok": True, "result": env.get("result")}
        else:
            if job["op"] == "reload_ops":
                importlib.reload(ops)
                job["answer"] = {"ok": True, "result": "ops reloaded"}
            else:
                fn = getattr(ops, job["op"], None)
                if fn is None or job["op"].startswith("_"):
                    raise ValueError(f"unknown op {job['op']!r}")
                job["answer"] = {"ok": True, "result": fn(**(job.get("args") or {}))}
    except Exception as e:  # noqa: BLE001 - every failure goes back to the caller
        job["answer"] = {"ok": False, "error": f"{type(e).__name__}: {e}", "trace": traceback.format_exc()}
    finally:
        job["done"].set()


class _MainThreadHandler(adsk.core.CustomEventHandler):
    def notify(self, args):
        while True:
            try:
                job = _jobs.get_nowait()
            except queue.Empty:
                return
            _run_job(job)


def _submit(job: dict) -> dict:
    job["done"] = threading.Event()
    _jobs.put(job)
    if not _app.fireCustomEvent(EVENT_ID, ""):
        # Seen 2026-12-15 when run() was called from an MCP script: the event is not live, nothing would ever run.
        return {"ok": False, "error": "fireCustomEvent failed: start the add-in from Utilities > Add-Ins"}
    if not job["done"].wait(TIMEOUT_S):
        return {"ok": False, "error": f"timed out after {TIMEOUT_S} s (the job may still finish in Fusion)"}
    return job["answer"]


class _Http(BaseHTTPRequestHandler):
    server_version = f"FusionSkeletonBridge/{VERSION}"

    def log_message(self, *a):  # keep Fusion's text commands window quiet
        pass

    def _reply(self, code: int, body: dict):
        data = json.dumps(body, default=str).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _authorised(self) -> bool:
        if not secrets.compare_digest(self.headers.get("X-Token", ""), self.server.token):
            self._reply(401, {"ok": False, "error": "bad or missing X-Token"})
            return False
        return True

    def do_GET(self):
        if not self._authorised():
            return
        if self.path == "/ping":
            self._reply(200, _submit({"kind": "call", "op": "ping", "args": {"version": VERSION}}))
        else:
            self._reply(404, {"ok": False, "error": "not found"})

    def do_POST(self):
        if not self._authorised():
            return
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", "0"))) or b"{}")
        except json.JSONDecodeError as e:
            self._reply(400, {"ok": False, "error": f"bad JSON: {e}"})
            return
        if self.path == "/call":
            ans = _submit({"kind": "call", "op": body.get("op", ""), "args": body.get("args")})
        elif self.path == "/exec":
            ans = _submit({"kind": "exec", "code": body.get("code", "")})
        else:
            self._reply(404, {"ok": False, "error": "not found"})
            return
        self._reply(200 if ans.get("ok") else 500, ans)


def run(context):
    global _app, _server, _event, _handler
    try:
        _app = adsk.core.Application.get()
        _event = _app.registerCustomEvent(EVENT_ID)
        _handler = _MainThreadHandler()
        _event.add(_handler)
        _server = ThreadingHTTPServer(("127.0.0.1", PORT), _Http)
        _server.token = _token()
        threading.Thread(target=_server.serve_forever, daemon=True, name="FusionSkeletonBridge").start()
        _app.log(f"FusionSkeletonBridge {VERSION} listening on 127.0.0.1:{PORT}")
    except Exception:  # noqa: BLE001
        if _app:
            _app.log("FusionSkeletonBridge failed to start:\n" + traceback.format_exc())


def stop(context):
    global _server, _event
    try:
        if _server:
            _server.shutdown()
            _server.server_close()
            _server = None
        if _event and _handler:
            _event.remove(_handler)
        if _app:
            _app.unregisterCustomEvent(EVENT_ID)
            _app.log("FusionSkeletonBridge stopped")
    except Exception:  # noqa: BLE001
        if _app:
            _app.log("FusionSkeletonBridge stop error:\n" + traceback.format_exc())
