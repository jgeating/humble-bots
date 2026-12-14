"""Product thumbnails from a record's own source pages (og:image / twitter:image), shared by the libraries.

page_image(url) -> image URL or None; thumb(img_url, raw_dir) -> (sha16, data URI) or None; encode(PIL image) -> data URI;
collect(pages, raw, rejects) -> thumbs dict {"by_id", "img", "src"}. Only the page's declared product image is used;
logos and banners are rejected; an image shared by more than 6 pages of a site is a banner. No image is ever guessed.
Factored out of actuators/fetch_images.py on 2026-12-13. Needs requests and Pillow (.venv-cad).
"""
import base64
import hashlib
import html
import io
import re
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin

import requests
from PIL import Image

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"}
META = re.compile(r'<meta[^>]+(?:property|name)=["\'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["\'][^>]*>', re.I)
CONTENT = re.compile(r'content=["\']([^"\']+)["\']', re.I)
BAD = re.compile(r"logo|favicon|icon|banner|default|placeholder|share[-_]?image|og[-_]?default|avatar", re.I)
TW, TH = 240, 180


def page_image(url):
    if not url or url.lower().split("?")[0].endswith((".pdf", ".zip", ".step", ".stp")):
        return None
    try:
        r = requests.get(url, headers=UA, timeout=12)
        if r.status_code != 200 or "html" not in r.headers.get("content-type", ""):
            return None
        for m in META.finditer(r.text[:400_000]):
            c = CONTENT.search(m.group(0))
            if c:
                img = urljoin(url, html.unescape(c.group(1).strip()))
                if not BAD.search(img.rsplit("/", 1)[-1]):
                    return img
    except requests.RequestException:
        return None
    return None


def thumb(img_url, raw, page=None):
    """page: the page the image is shown on, sent as Referer as a browser viewing that page would."""
    try:
        r = requests.get(img_url, headers=dict(UA, Referer=page) if page else UA, timeout=15)
        if r.status_code != 200 or len(r.content) < 3000:
            return None
        h = hashlib.sha256(r.content).hexdigest()[:16]
        (raw / h).write_bytes(r.content)
        im = Image.open(io.BytesIO(r.content))
        im.load()
        if min(im.size) < 120:
            return None
        im = im.convert("RGBA")
        im.thumbnail((TW + 80, TH + 60))
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))   # product shots sit on white in both themes
        bg.alpha_composite(im)
        out = io.BytesIO()
        bg.convert("RGB").save(out, "WEBP", quality=66, method=6)
        return h, "data:image/webp;base64," + base64.b64encode(out.getvalue()).decode()
    except Exception:
        return None


def encode(im):
    im = im.convert("RGBA")
    im.thumbnail((TW + 80, TH + 60))
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    out = io.BytesIO()
    bg.convert("RGB").save(out, "WEBP", quality=66, method=6)
    return "data:image/webp;base64," + base64.b64encode(out.getvalue()).decode()




KIND_ORDER = {"section_drawing": 0, "section_photo": 1, "product": 2}


def direct(rows, kinds=("product", "section_drawing", "section_photo")):
    """{record id: [image urls]} from records' own `images` lists (drops name the picture and the page it is on)."""
    out = {}
    for r in rows:
        ims = sorted((i for i in r.get("images") or [] if isinstance(i, dict) and i.get("url") and i.get("kind", "product") in kinds),
                     key=lambda i: KIND_ORDER.get(i.get("kind"), 9))
        if ims:
            out[r["id"]] = [i["url"] for i in ims]
    return out


def pages_of(rows):
    """{image url: page it is shown on} for every image a record names."""
    return {i["url"]: i.get("page") for r in rows for i in r.get("images") or [] if isinstance(i, dict) and i.get("url")}


def kinds_of(rows):
    """{image url: kind} for every image a record names."""
    return {i["url"]: i.get("kind", "product") for r in rows for i in r.get("images") or [] if isinstance(i, dict) and i.get("url")}


def collect(pages, raw, rejects=(), images=None, kinds=None, pages_of=None):
    """pages: {record id: [page urls, best first]}; images: {record id: [direct image urls]} tried first
    (a picture a drop named) -> {"by_id", "img", "src"}."""
    raw.mkdir(parents=True, exist_ok=True)
    out = {"by_id": {}, "img": {}, "src": {}, "note": "record's own images first, else og:image of its source pages"}
    imgs = sorted({u for v in (images or {}).values() for u in v if u not in set(rejects)})
    with ThreadPoolExecutor(16) as ex:
        d2t = dict(zip(imgs, ex.map(lambda u: thumb(u, raw, (pages_of or {}).get(u)), imgs)))
    for rid, us in (images or {}).items():
        for u in us:
            t = d2t.get(u)
            if t:
                out["by_id"][rid] = t[0]; out["img"][t[0]] = t[1]; out["src"][t[0]] = u
                out.setdefault("kind", {})[t[0]] = (kinds or {}).get(u, "product")
                break
    pages = {k: v for k, v in pages.items() if k not in out["by_id"]}
    urls = sorted({u for v in pages.values() for u in v})
    with ThreadPoolExecutor(16) as ex:
        p2i = dict(zip(urls, ex.map(page_image, urls)))
    cnt = {}
    for i in p2i.values():
        if i:
            cnt[i] = cnt.get(i, 0) + 1
    imgs = sorted({i for i, n in cnt.items() if n <= 6 and i not in set(rejects)})
    with ThreadPoolExecutor(16) as ex:
        i2t = dict(zip(imgs, ex.map(lambda u: thumb(u, raw), imgs)))
    for rid, us in pages.items():
        for u in us:
            t = i2t.get(p2i.get(u))
            if t:
                out["by_id"][rid] = t[0]; out["img"][t[0]] = t[1]; out["src"][t[0]] = p2i[u]
                break
    return out
