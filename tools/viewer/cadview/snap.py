"""Pictures of a model without a person at the screen: the viewer page in headless Chrome, driven by Playwright.

    snap("joint.cvz", "joint_iso.png", view="iso", style="light", size=(1600, 1000), scale=2)
    snap("joint.cvz", "joint_x.png", section="x:0", style="lines")       # parallel, to scale, with a scale bar

Returns the snapshot's facts: width, height and px_per_unit (parallel views).
"""
from __future__ import annotations

import base64
import json
import threading
from pathlib import Path

from .server import make_server

# The machine's GPU when headless Chrome can use it; SwiftShader (software) only as Chrome's own fallback.
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
GL_ARGS = ["--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"]


def snap(model, out, view: str = "iso", style: str = "light", size=(1400, 900), scale: float = 2, section: str | None = None,
         ortho: bool | None = None, background: str = "#ffffff", hide: list[str] | None = None, only: list[str] | None = None,
         explode: float = 0, state: dict | None = None) -> dict:
    from playwright.sync_api import sync_playwright

    model = Path(model).resolve()
    srv, _ = make_server(port=0, files={model.name: model})
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_address[1]}/index.html?ui=none&src=/file/{model.name}"
    try:
        with sync_playwright() as p:
            args = GL_ARGS
            try:
                b = p.chromium.launch(channel="chrome", args=args)
            except Exception:
                b = p.chromium.launch(args=args)
            pg = b.new_page(viewport={"width": int(size[0]), "height": int(size[1])}, device_scale_factor=1)
            errors = []
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.goto(url)
            pg.wait_for_function("window.cadview && window.cadview.viewer.model", timeout=60000)
            if errors:
                raise RuntimeError("; ".join(errors))
            res = pg.evaluate("""async (o) => {
                const app = window.cadview, v = app.viewer;
                if (o.state) v.setState(o.state);
                else {
                  if (o.only) v.only(o.only);
                  if (o.hide) v.show(o.hide, false);
                  if (o.explode) v.setExplode(o.explode);
                  if (o.section) { const [a, at, f] = o.section.split(':'); v.section(/^[xyz]$/.test(a) ? { axis: a, at: +(at || 0), flip: f === 'flip' } : null); }
                  else app.applyView(o.view);
                  if (o.ortho !== null) v.setOrtho(o.ortho);
                }
                const s = await app.snapshot({ style: o.style, scale: o.scale, background: o.background });
                const b = new Uint8Array(await s.blob.arrayBuffer()); let bin = '';
                for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
                return { png: btoa(bin), width: s.width, height: s.height, pxPerUnit: s.pxPerUnit };
            }""", {"view": view, "style": style, "scale": scale, "section": section, "ortho": ortho, "background": background,
                   "hide": hide, "only": only, "explode": explode, "state": state})
            b.close()
    finally:
        srv.shutdown()
    Path(out).write_bytes(base64.b64decode(res.pop("png")))
    info = {"file": str(out), "width": res["width"], "height": res["height"], "px_per_unit": res["pxPerUnit"]}
    Path(out).with_suffix(".json").write_text(json.dumps(info, indent=1))
    return info


def ortho(model, views: list[dict], style: str = "light", background: str = "#ffffff", ink: float = 1.5, hatch: bool | None = None,
          scale_bar: bool = False, ids: bool = True, timeout: float = 600) -> dict:
    """Exact-scale drawing views, several in one browser session.

        out = ortho("arm.cvz", [{"name": "front", "width": W, "height": H, "center": [x, y, z],
                                 "right": [1, 0, 0], "up": [0, 0, 1], "look": [0, 1, 0], "px_per_mm": 4.0}])
        out["front"]["png"]  PNG bytes, exactly width x height
        out["front"]["ids"]  (H, W) int array, rows top-down: 0 background, k + 1 for part k (+ 0x800000 on a cut face)

    Pixel (x, y) is at center + ((x + 0.5 - W/2) * right - (y + 0.5 - H/2) * up) / px_per_mm. `model` is a .cvz file
    (cadview.save / cadview.encode) or the older base64 JSON mesh document. style: light, lines or shaded.
    """
    import json as _json
    import shutil
    import subprocess
    import tempfile

    import numpy as np

    model = Path(model).resolve()
    srv, hub = make_server(port=0, files={model.name: model})
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    named = [{**v, "name": v.get("name", f"view{k}")} for k, v in enumerate(views)]
    hub.served["job.json"] = _json.dumps({"src": f"/file/{model.name}", "views": named, "options": {
        "style": style, "background": background, "ink": ink, "hatch": hatch, "scaleBar": scale_bar, "ids": ids}}).encode()
    url = f"http://127.0.0.1:{srv.server_address[1]}/render.html"
    chrome = next((c for c in (CHROME, shutil.which("google-chrome"), shutil.which("chromium"), shutil.which("chrome")) if c and Path(c).exists()), None)
    if not chrome:
        raise RuntimeError("Google Chrome not found")
    try:
        with tempfile.TemporaryDirectory() as prof:
            proc = subprocess.Popen([chrome, "--headless=new", f"--user-data-dir={prof}", "--no-first-run", "--no-default-browser-check",
                                     *GL_ARGS, "--force-device-scale-factor=1", "--window-size=800,600", url],
                                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            try:
                ok = hub.done.wait(timeout)
            finally:
                proc.terminate()
                try:
                    proc.wait(10)
                except subprocess.TimeoutExpired:
                    proc.kill()
    finally:
        srv.shutdown()
    status = hub.outputs.get("done", b"").decode()
    if not ok or status != "ok":
        raise RuntimeError(f"cadview render failed: {status or 'timed out'}")
    info = _json.loads(hub.outputs["info.json"])
    out = {"_load_ms": info.get("_load_ms")}
    for v in named:
        n, i = v["name"], info[v["name"]]
        rec = {"png": hub.outputs[n + ".png"], "width": i["width"], "height": i["height"], "timing_ms": i["timing"]}
        if ids:
            rec["ids"] = np.frombuffer(hub.outputs[n + ".ids"], "<i4").reshape(i["height"], i["width"]).copy()
        out[n] = rec
    return out
