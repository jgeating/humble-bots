"""Fan pictures for the explorer hover and cards: one small WebP file per unique picture, no data URIs.

    .venv-cad/bin/python3 fans/fetch_images.py --raw <scratch dir>     # writes explorer/img/<sha16>.webp, explorer/thumbs.json

Pictures come only from a record's own `images` (named by its drop, the maker's page), else the og:image /
twitter:image of the record's own product pages (sources with kind "product"); never a guess. Image rules are
common/images.py's (logo/banner names rejected, < 3 kB or < 120 px rejected); a picture shared by more than 6 pages
of a site is kept only when every record using it is the same series or the same kind and frame size (a site
banner spans different fans). Fans share pictures per series, so files are deduplicated by content hash.

Network: one thread per host, at most one request per second per host, robots.txt respected, a host stops at its
first 403 or 429 (listed in the report). Raw downloads and a resume cache stay in --raw (scratch, untrusted data);
only the derived thumbnails land in explorer/img/. thumbs.json = {"by_id": {record id: sha16}} only.
Image URLs rejected by eye go in image_rejects.txt (one per line). Needs requests + Pillow (.venv-cad).
"""
import argparse
import collections
import io
import json
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlparse
from urllib.robotparser import RobotFileParser

import requests
from PIL import Image

HERE = Path(__file__).resolve().parent
EXPL = HERE / "explorer"
sys.path.insert(0, str(HERE.parent))
import common.images as ci  # noqa: E402  (page_image, thumb, UA: shared with actuators and arms)

GAP = 1.05          # seconds between requests to one host
W, H, Q = 160, 140, 70
STOP = (403, 429)


class Polite:
    """Stand-in for the requests module inside common.images: per-host pacing, robots.txt, stop at 403/429."""
    RequestException = requests.RequestException

    def __init__(self):
        self.lock = collections.defaultdict(threading.Lock)
        self.last, self.robots, self.blocked, self.n, self.disallowed = {}, {}, {}, collections.Counter(), set()
        self.glock = threading.Lock()

    def _wait(self, host):
        with self.lock[host]:
            dt = time.monotonic() - self.last.get(host, 0)
            if dt < GAP:
                time.sleep(GAP - dt)
            self.last[host] = time.monotonic()

    def allowed(self, url):
        host = urlparse(url).netloc
        if host in self.blocked:
            return False
        with self.glock:
            rp = self.robots.get(host)
            if rp is None:
                rp = RobotFileParser()
                self._wait(host)
                try:
                    r = requests.get(f"{urlparse(url).scheme}://{host}/robots.txt", headers=ci.UA, timeout=12)
                    rp.parse(r.text.splitlines() if r.status_code == 200 else [])
                except requests.RequestException:
                    rp.parse([])
                self.robots[host] = rp
        ok = rp.can_fetch(ci.UA["User-Agent"], url)
        if not ok:
            self.disallowed.add(host)
        return ok

    def get(self, url, **kw):
        host = urlparse(url).netloc
        if not self.allowed(url):
            raise requests.RequestException(f"skipped (robots or blocked): {url}")
        self._wait(host)
        r = requests.get(url, **kw)
        self.n[host] += 1
        if r.status_code in STOP:
            self.blocked.setdefault(host, f"{r.status_code} at {url}")
        return r


NET = Polite()
ci.requests = NET   # page_image and thumb now go through the pacing above


def by_host(urls, fn, label):
    """Run fn over urls, one thread per host, hosts in parallel -> {url: result}."""
    groups = collections.defaultdict(list)
    for u in urls:
        groups[urlparse(u).netloc].append(u)
    out, t0 = {}, time.time()

    def run(host):
        for i, u in enumerate(groups[host]):
            if host in NET.blocked:
                break
            out[u] = fn(u)
            if i and i % 200 == 0:
                print(f"  {label} {host}: {i}/{len(groups[host])} ({time.time() - t0:.0f} s)", file=sys.stderr, flush=True)
    print(f"{label}: {len(urls)} over {len(groups)} hosts", file=sys.stderr, flush=True)
    with ThreadPoolExecutor(max(1, len(groups))) as ex:
        list(ex.map(run, groups))
    return out


def small(raw_file, dest):
    """160 px WebP on white (product shots sit on white in both themes)."""
    if dest.exists():
        return True
    try:
        im = Image.open(raw_file); im.load()
        im = im.convert("RGBA"); im.thumbnail((W, H), Image.LANCZOS)
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
        bg.convert("RGB").save(dest, "WEBP", quality=Q, method=6)
        return True
    except Exception:
        return False


def wide(raw_file):
    try:
        w, h = Image.open(raw_file).size
        return w > 2.6 * h
    except Exception:
        return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw", required=True, help="scratch folder for raw downloads and the resume cache")
    ap.add_argument("--skip", nargs="*", default=[], help="hosts not to contact this run (e.g. ones that answered 429 earlier)")
    a = ap.parse_args()
    NET.blocked.update({h: "skipped this run (--skip)" for h in a.skip})
    raw = Path(a.raw); raw.mkdir(parents=True, exist_ok=True)
    cache_f = raw / "cache.json"
    cache = json.loads(cache_f.read_text()) if cache_f.exists() else {"page": {}, "img": {}}
    save = lambda: cache_f.write_text(json.dumps(cache))
    rows = json.loads((HERE / "data" / "fans.json").read_text())["fans"]   # full rows; the explorer copy is slim
    rej = set()
    if (HERE / "image_rejects.txt").exists():
        rej = {l.strip() for l in (HERE / "image_rejects.txt").read_text().splitlines() if l.strip() and not l.startswith("#")}
    (EXPL / "img").mkdir(exist_ok=True)

    def get_img(u, page=None):
        if u in cache["img"]:
            return cache["img"][u]
        t = ci.thumb(u, raw, page)
        h = t[0] if t and small(raw / t[0], EXPL / "img" / f"{t[0]}.webp") else None
        if h or urlparse(u).netloc not in NET.blocked:
            cache["img"][u] = h
        return h

    # 1. the record's own pictures (named by its drop)
    direct = {r["id"]: [i["url"] for i in r.get("images") or [] if isinstance(i, dict) and i.get("url") and i["url"] not in rej] for r in rows}
    page_of = {i["url"]: i.get("page") for r in rows for i in r.get("images") or [] if isinstance(i, dict) and i.get("url")}
    todo = sorted({u for v in direct.values() for u in v} - set(cache["img"]))
    by_host(todo, lambda u: get_img(u, page_of.get(u)), "direct images"); save()
    by_id = {}
    for rid, us in direct.items():
        for u in us:
            if cache["img"].get(u):
                by_id[rid] = cache["img"][u]; break

    # 2. og:image of the record's own product pages
    pages = {r["id"]: [s["url"] for s in r.get("sources") or [] if s.get("kind") == "product" and s.get("url")][:3]
             for r in rows if r["id"] not in by_id}
    todo = sorted({u for v in pages.values() for u in v} - set(cache["page"]))

    def pg(u):
        host = urlparse(u).netloc
        i = ci.page_image(u)
        if i or host not in NET.blocked:
            cache["page"][u] = i
        return i
    by_host(todo, pg, "product pages"); save()
    users = collections.defaultdict(set)   # og image -> ids of records whose page shows it
    for rid, us in pages.items():
        for u in us:
            if cache["page"].get(u):
                users[cache["page"][u]].add(rid); break
    imgs = sorted(i for i in users if i not in rej and i not in cache["img"])
    by_host(imgs, get_img, "page images"); save()
    rec = {r["id"]: r for r in rows}
    shared_rej = []
    for i, ids in users.items():
        h = cache["img"].get(i)
        if not h or i in rej:
            continue
        if len(ids) > 6:
            fams = {(rec[x]["vendor"], rec[x].get("family")) for x in ids}
            frames = {(rec[x].get("category"), rec[x].get("size_mm")) for x in ids}
            if (len(fams) > 1 and len(frames) > 1) or wide(raw / h):
                shared_rej.append((i, len(ids), len(fams), len(frames))); continue
        for x in ids:
            by_id[x] = h

    (EXPL / "thumbs.json").write_text(json.dumps({"by_id": dict(sorted(by_id.items()))}, separators=(",", ":")))
    used = set(by_id.values())
    for f in (EXPL / "img").glob("*.webp"):
        if f.stem not in used:
            f.unlink()   # derived files only; the raw download stays in scratch
    rep = {"before": sum(1 for r in rows if r.get("images")), "after": len(by_id), "n": len(rows), "unique": len(used),
           "img_bytes": sum(f.stat().st_size for f in (EXPL / "img").glob("*.webp")), "thumbs_bytes": (EXPL / "thumbs.json").stat().st_size,
           "blocked": NET.blocked, "requests": dict(NET.n), "shared_rejected": shared_rej,
           "robots_disallowed": sorted(NET.disallowed)}
    per = collections.defaultdict(lambda: [0, 0, 0])
    for r in rows:
        p = per[r["vendor"]]; p[0] += 1; p[1] += bool(r.get("images")); p[2] += r["id"] in by_id
    rep["per_maker"] = {k: v for k, v in sorted(per.items(), key=lambda kv: -kv[1][0])}
    (raw / "report.json").write_text(json.dumps(rep, indent=1))
    print(f"pictures {rep['before']} -> {rep['after']} of {rep['n']}; {rep['unique']} files, img/ {rep['img_bytes'] / 1e6:.2f} MB, "
          f"thumbs.json {rep['thumbs_bytes'] / 1e3:.0f} kB; blocked {NET.blocked}", file=sys.stderr)


if __name__ == "__main__":
    main()
