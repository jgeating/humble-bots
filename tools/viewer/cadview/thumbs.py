"""Small isometric pictures of each saved version, for the viewer's Versions flyout.

    python -m cadview thumbs out/arm7dof/versions          # index.json (a list) or every *.cvz there
    python -m cadview thumbs hub/viewer/models.json         # a models index: {"models": [{"versions": [...]}]}

Each picture goes to thumbs/<model file stem>.png beside the models: shaded, isometric, a clear background so it sits
on light and dark alike, 360 x 240 px. Only missing or older pictures are drawn, all in one headless browser. The
index gets a "thumb" path per version (relative to the index), so a static page can show them without loading any
model; `cadview serve --versions DIR` lists them as /thumbs/N.png.
"""
from __future__ import annotations

import base64
import json
import threading
from pathlib import Path

SIZE = (360, 240)


def thumb_path(model: Path) -> Path:
    return model.parent / "thumbs" / (model.stem + ".png")


def _entries(index: Path) -> tuple[object, list[dict], Path]:
    """The index document, its version entries (dicts with "file"), and the folder the files are relative to."""
    if index.is_dir():
        f = index / "index.json"
        if f.exists():
            doc = json.loads(f.read_text())
            return doc, doc if isinstance(doc, list) else [], index
        return None, [{"file": p.name} for p in sorted(index.glob("*.cvz"))], index
    doc = json.loads(index.read_text())
    if isinstance(doc, list):
        return doc, doc, index.parent
    return doc, [v for m in doc.get("models", []) for v in m.get("versions", [])], index.parent


def _tight(png: bytes, size) -> bytes:
    """Crop to the model (the clear background away) with a small margin, then fit the thumbnail size."""
    try:
        import io
        from PIL import Image
    except ImportError:
        return png
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    box = im.getchannel("A").getbbox()
    if not box:
        return png
    w, h = box[2] - box[0], box[3] - box[1]
    pad = int(0.05 * max(w, h))
    im = im.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(im.width, box[2] + pad), min(im.height, box[3] + pad)))
    im.thumbnail(size, Image.LANCZOS)
    out = Image.new("RGBA", size, (0, 0, 0, 0))
    out.paste(im, ((size[0] - im.width) // 2, (size[1] - im.height) // 2))
    b = io.BytesIO(); out.save(b, "PNG", optimize=True)
    return b.getvalue()


def make(models: list[Path], size=SIZE, force: bool = False, log=print) -> list[Path]:
    """Draw the missing or out-of-date thumbnails of these .cvz files; returns those drawn."""
    todo = [m for m in models if m.exists() and (force or not thumb_path(m).exists() or thumb_path(m).stat().st_mtime < m.stat().st_mtime)]
    if not todo:
        return []
    from playwright.sync_api import sync_playwright
    from .server import make_server
    from .snap import GL_ARGS

    files = {f"{i}.cvz": m for i, m in enumerate(todo)}
    srv, _ = make_server(port=0, files=files)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/index.html?ui=none&sketchpad=0&src=/file/"
    done = []
    try:
        with sync_playwright() as p:
            try:
                b = p.chromium.launch(channel="chrome", args=GL_ARGS)
            except Exception:
                b = p.chromium.launch(args=GL_ARGS)
            pg = b.new_page(viewport={"width": size[0] * 3, "height": size[1] * 3}, device_scale_factor=1)
            for name, m in files.items():
                pg.goto(base + name)
                pg.wait_for_function("window.cadview && window.cadview.viewer.model", timeout=120000)
                png = pg.evaluate("""async () => {
                    const app = window.cadview; app.applyView('iso');
                    const s = await app.snapshot({ style: 'shaded', scale: 1, background: 'transparent' });
                    const b = new Uint8Array(await s.blob.arrayBuffer()); let bin = '';
                    for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
                    return btoa(bin);
                }""")
                out = thumb_path(m)
                out.parent.mkdir(exist_ok=True)
                out.write_bytes(_tight(base64.b64decode(png), size))
                done.append(out)
                log(f"thumb {out}")
            b.close()
    finally:
        srv.shutdown()
    return done


def for_index(index: Path, force: bool = False, log=print) -> int:
    """Thumbnails for every version an index (or folder) lists, and their "thumb" paths written into the index."""
    doc, entries, root = _entries(index)
    models = [root / e["file"].lstrip("/") for e in entries if e.get("file")]
    make(models, force=force, log=log)
    changed = 0
    for e, m in zip([e for e in entries if e.get("file")], models):
        t = thumb_path(m)
        if t.exists():
            rel = t.relative_to(root).as_posix()
            if e.get("thumb") != rel:
                e["thumb"] = rel; changed += 1
    if doc is not None and changed:
        f = index / "index.json" if index.is_dir() else index
        f.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
    return changed
