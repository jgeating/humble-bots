"""cadview: look at build123d work in the browser, publish it as a widget, make pictures to sketch on.

    from cadview import show, save
    show(part)                                  # to a running `python -m cadview serve` (live, keeps your view)
    show(housing, shaft, name="Joint", note="wall 3 mm")
    save([housing, {"shape": shaft, "mat": "steel"}], "joint.cvz", title="Joint")   # a file for the site

Run `python -m cadview --help` for the server, watch mode, conversions and headless snapshots.
"""
from __future__ import annotations

import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from .cvz import Mesh, Part, decode, encode

DEFAULT_PORT = 8790
__all__ = ["show", "save", "to_cvz", "encode", "decode", "Mesh", "Part", "DEFAULT_PORT"]


def to_cvz(items, title: str = "", note: str = "", units: str = "mm", views: list | None = None, tol: float = 0.02,
           ang: float = 0.25, edges: bool = True, meta: dict | None = None, level: int = 1) -> bytes:
    """The model as .cvz bytes. views: section presets, e.g. [{"n": "Mid", "normal": [1, 0, 0], "at": 0}]."""
    from .tess import collect
    meshes, parts = collect(items, tol=tol, ang=ang, edges=edges)
    return encode(meshes, parts, title=title, units=units, views=views, note=note, meta=meta, time=time.strftime("%Y-%m-%d %H:%M"), level=level)


def save(items, path, title: str = "", **kw) -> Path:
    path = Path(path)
    data = to_cvz(items, title=title or path.stem, **kw)
    path.write_bytes(data)
    print(f"cadview: {path} ({len(data) / 1024:.0f} kB)")
    return path


def show(*items, name: str = "", note: str = "", port: int | None = None, **kw) -> str:
    """Send the model to the cadview server (CADVIEW_URL, else 127.0.0.1:8790). With no server running, write
    <name>.cvz next to the script and say how to look at it."""
    flat = []
    for it in items:
        flat.extend(it if isinstance(it, list) else [it])
    title = name or Path(sys.argv[0] or "model").stem
    data = to_cvz(flat, title=title, note=note, **kw)
    url = os.environ.get("CADVIEW_URL") or f"http://127.0.0.1:{port or DEFAULT_PORT}"
    q = urllib.parse.urlencode({"name": title, "note": note})
    try:
        req = urllib.request.Request(f"{url}/push?{q}", data=data, method="POST", headers={"Content-Type": "application/octet-stream"})
        with urllib.request.urlopen(req, timeout=5) as r:
            r.read()
        print(f"cadview: {title} sent to {url} ({len(data) / 1024:.0f} kB)")
        return url
    except OSError:
        out = Path(sys.argv[0]).resolve().parent / f"{title}.cvz" if sys.argv[0] else Path(f"{title}.cvz")
        out.write_bytes(data)
        print(f"cadview: no server at {url}; wrote {out}. Start one with `python -m cadview serve` and run again, "
              f"or `python -m cadview open {out.name}`.")
        return str(out)
