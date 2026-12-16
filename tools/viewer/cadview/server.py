"""A small local server: the viewer page, the models pushed to it, and a live feed that makes open pages reload
the model (keeping their view) each time a new one arrives.

    GET  /                the viewer, live
    POST /push?name=&note= a .cvz body: the next version
    GET  /models/N.cvz    version N (the last KEEP are kept in memory)
    GET  /events          server-sent events: "model" for each version, "log" for script output and errors
"""
from __future__ import annotations

import json
import mimetypes
import queue
import subprocess
import sys
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent          # tools/viewer: index.html and dist/
KEEP = 20


class Hub:
    def __init__(self):
        self.versions: list[dict] = []
        self.clients: list[queue.Queue] = []
        self.outputs: dict[str, bytes] = {}
        self.served: dict[str, bytes] = {}           # extra files to GET, such as a render job
        self.done = threading.Event()
        self.lock = threading.Lock()

    def push(self, data: bytes, name: str = "", note: str = "") -> dict:
        with self.lock:
            v = (self.versions[-1]["v"] + 1) if self.versions else 1
            rec = {"v": v, "name": name, "note": note, "time": time.strftime("%H:%M:%S"), "file": f"/models/{v}.cvz", "data": data}
            self.versions = (self.versions + [rec])[-KEEP:]
        self.send("model", self.info(rec))
        return rec

    def info(self, rec: dict) -> dict:
        return {k: rec[k] for k in ("v", "name", "note", "time", "file")} | {"versions": len(self.versions)}

    def send(self, event: str, payload: dict):
        msg = f"event: {event}\ndata: {json.dumps(payload)}\n\n".encode()
        for q in list(self.clients):
            q.put(msg)

    def log(self, text: str, level: str = "info"):
        self.send("log", {"text": text[-4000:], "level": level})


def make_server(port: int = 8790, host: str = "127.0.0.1", files: dict[str, Path] | None = None) -> tuple[ThreadingHTTPServer, Hub]:
    hub = Hub()
    files = files or {}

    class H(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, *a):
            pass

        def _send(self, code: int, body: bytes, ctype: str = "text/plain", extra: dict | None = None):
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            for k, v in (extra or {}).items():
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            u = urllib.parse.urlparse(self.path)
            p = urllib.parse.unquote(u.path)
            if p == "/":
                first = next(iter(files), None)
                q = f"?src=/file/{urllib.parse.quote(first)}" if first else "?live=/events"
                if first and hub.versions:
                    q = "?live=/events"
                return self._send(302, b"", extra={"Location": "/index.html" + q})
            if p.lstrip("/") in hub.served:
                return self._send(200, hub.served[p.lstrip("/")], "application/json")
            if p == "/events":
                return self._events()
            if p.startswith("/models/"):
                v = int(p.rsplit("/", 1)[1].split(".")[0])
                rec = next((r for r in hub.versions if r["v"] == v), None)
                return self._send(200, rec["data"], "application/octet-stream") if rec else self._send(404, b"gone")
            if p.startswith("/file/"):
                f = files.get(p[6:])
                return self._send(200, f.read_bytes(), "application/octet-stream") if f and f.exists() else self._send(404, b"no such file")
            f = (HERE / p.lstrip("/")).resolve()
            if HERE not in f.parents or not f.is_file():
                return self._send(404, b"not found")
            ctype = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
            if f.suffix == ".js":
                ctype = "text/javascript"
            self._send(200, f.read_bytes(), ctype)

        def do_POST(self):
            u = urllib.parse.urlparse(self.path)
            if u.path.startswith("/out/"):                 # pictures posted back by a headless page (snap.py)
                k = urllib.parse.unquote(u.path[5:])
                hub.outputs[k] = self.rfile.read(int(self.headers.get("Content-Length", 0)))
                self._send(200, b"ok")
                if k == "done":
                    hub.done.set()
                return
            if u.path != "/push":
                return self._send(404, b"")
            q = urllib.parse.parse_qs(u.query)
            body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
            rec = hub.push(body, q.get("name", [""])[0], q.get("note", [""])[0])
            print(f"cadview: v{rec['v']} {rec['name']} ({len(body) / 1024:.0f} kB) to {len(hub.clients)} page(s)")
            self._send(200, json.dumps(hub.info(rec)).encode(), "application/json")

        def _events(self):
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Connection", "keep-alive")
            self.end_headers()
            q: queue.Queue = queue.Queue()
            hub.clients.append(q)
            try:
                if hub.versions:
                    r = hub.versions[-1]
                    self.wfile.write(f"event: model\ndata: {json.dumps(hub.info(r))}\n\n".encode())
                    self.wfile.flush()
                while True:
                    try:
                        msg = q.get(timeout=15)
                    except queue.Empty:
                        msg = b": ping\n\n"
                    self.wfile.write(msg)
                    self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                hub.clients.remove(q)

    srv = ThreadingHTTPServer((host, port), H)
    srv.daemon_threads = True
    return srv, hub


def watch_files(paths: list[Path], on_change, interval: float = 0.4):
    """Call on_change() whenever any of the files (or any .py next to a script) changes."""
    def stamp():
        out = {}
        for p in paths:
            group = list(p.parent.glob("*.py")) if p.suffix == ".py" else [p]
            for f in group:
                try:
                    out[f] = f.stat().st_mtime
                except FileNotFoundError:
                    pass
        return out

    last = stamp()
    while True:
        time.sleep(interval)
        now = stamp()
        if now != last:
            last = now
            time.sleep(0.15)                  # let the editor finish writing
            on_change()


def run_script(script: Path, url: str, hub: Hub, python: str = sys.executable):
    t0 = time.time()
    r = subprocess.run([python, str(script)], cwd=script.parent, capture_output=True, text=True, env={**__import__("os").environ, "CADVIEW_URL": url})
    took = f"{time.time() - t0:.1f} s"
    if r.returncode:
        err = (r.stderr or r.stdout).strip()
        print(f"cadview: {script.name} failed ({took})\n{err}")
        hub.log(f"{script.name} failed ({took}):\n{err}", "error")
    else:
        out = r.stdout.strip()
        print(f"cadview: {script.name} ran ({took})" + (f"\n{out}" if out else ""))
