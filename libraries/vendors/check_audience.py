"""Read each vendor's own home page (and one about page) and record who it sells to: an "audience" drop.

Polite: robots.txt is honoured, at most one request per second per host, the host is left at its first 403 or 429,
no logins, no forms. Raw pages go to a scratch folder outside the repository (--raw); the drop keeps only the
terms found and short snippets as evidence. Keyword sets and signals: audience.py.

Run: python3 libraries/vendors/check_audience.py --top 150 --raw <scratch dir> [--ids a,b,c (added to the top)] [--drop-date YYYYMMDD]
"""
import argparse
import concurrent.futures as cf
import datetime
import html
import json
import re
import time
import urllib.error
import urllib.request
import urllib.robotparser
from pathlib import Path
from urllib.parse import urljoin, urlparse

from audience import SIGNALS, TERMS, scan, terms

HERE = Path(__file__).resolve().parent
UA = "Mozilla/5.0 (compatible; vendor-audience-check/1.0)"
ROBOT = {"actuator", "servo", "motor", "motor_driver", "robot_platform", "arm", "gripper", "lidar", "vision",
         "compute", "force_torque", "encoder", "sensor", "gearbox"}
ABOUT = re.compile(r'href="([^"#]+)"[^>]*>[^<]{0,40}\b(about|company|research|education|who we are)\b', re.I)


def text_of(raw):
    raw = re.sub(r"(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", raw)
    raw = re.sub(r"(?s)<!--.*?-->", " ", raw)
    meta = ".\n".join(re.sub(r"<[^>]*>?", " ", html.unescape(c)) for c in re.findall(
        r'<meta[^>]+(?:name|property)="(?:description|og:description)"[^>]+content="([^"]{0,400})"', raw, re.I))
    raw = re.sub(r"(?i)<(?:/?(?:p|div|li|ul|ol|h[1-6]|tr|td|th|section|article|header|footer|nav|button|option)\b|br)[^>]*>",
                 "\n", raw)                 # block ends are sentence ends, so evidence never runs across a menu
    t = html.unescape(html.unescape(meta + ".\n" + re.sub(r"<[^>]+>", " ", raw)))   # some sites escape twice
    t = re.sub(r"<[^>]*>", " ", t.replace("\\r", " ").replace("\\n", " "))   # markup that was escaped in the source
    t = re.sub(r'\b[\w-]+="[^"]*"|"?\}+"?|/?>', " ", t)   # attribute and JSON debris around escaped markup
    t = re.sub(r"([.!?])\.\n", r"\1\n", t)
    t = re.sub(r"\S{40,}", " ", t)            # inline images, tokens and hashes are not words
    t = re.sub(r"[ \t\r\f\v]+", " ", t)
    return re.sub(r"\s*\n[\s\n]*", "\n", t)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.geturl(), r.read(3_000_000).decode(r.headers.get_content_charset() or "utf-8", "replace")


def check(v, raw_dir):
    site = v["website"]
    host = urlparse(site).netloc
    today = datetime.date.today().isoformat()
    e = {"id": v["id"], "name": v["name"], "page": site, "accessed": today}
    rp = urllib.robotparser.RobotFileParser()
    try:
        req = urllib.request.Request(urljoin(site, "/robots.txt"), headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=15) as r:
            rp.parse(r.read(500_000).decode("utf-8", "replace").splitlines())
    except urllib.error.HTTPError as x:
        if x.code in (403, 429):
            return {**e, "status": "blocked", "note": f"robots.txt HTTP {x.code}; stopped"}
        rp.parse([])
    except Exception:
        rp.parse([])
    pages, texts = [], []
    url = site
    for i in range(2):
        if not rp.can_fetch(UA, url):
            if i == 0:
                return {**e, "status": "disallowed", "note": "robots.txt disallows the home page"}
            break
        time.sleep(1.0)
        try:
            final, raw = get(url)
        except urllib.error.HTTPError as x:
            if i == 0:
                return {**e, "status": "blocked" if x.code in (403, 429) else "error", "note": f"HTTP {x.code}"}
            break
        except Exception as x:
            if i == 0:
                return {**e, "status": "unreachable", "note": type(x).__name__}
            break
        (raw_dir / f"{v['id']}_{i}.html").write_text(raw)
        pages.append(final)
        texts.append(text_of(raw))
        m = ABOUT.search(raw)
        nxt = urljoin(final, m.group(1)) if m else None
        if not nxt or urlparse(nxt).netloc != urlparse(final).netloc or nxt == final:
            break
        url = nxt
    return judge(e, pages, texts)


def judge(e, pages, texts):
    """The drop entry: audience terms over all pages; per signal and audience, whole-sentence evidence and its page."""
    text = "\n".join(texts)
    if len(text.strip()) < 200:
        return {**e, "status": "thin", "pages": pages, "note": "page has almost no text (script-rendered)"}
    hits = {}
    for url, t in zip(pages, texts):
        for k, hs in scan(t, url).items():
            hits[k] = sorted(hits.get(k, []) + hs, key=lambda h: -min(len(h["text"]), 160))[:3]
    return {**e, "status": "ok", "pages": pages, "terms": terms(text),
            "hits": {k: v for k, v in hits.items() if k in TERMS or k in SIGNALS}}


def candidates(top, ids):
    V = json.loads((HERE / "data" / "vendors.json").read_text())["vendors"]
    pool = [v for v in V if not v["hidden"] and v["website"] and set(v["categories"]) & ROBOT]
    pool.sort(key=lambda v: -max(v["score"], v.get("shop_score") or 0))
    pick = pool[:top]
    return pick + [v for v in V if v["id"] in ids and v["website"] and v not in pick]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--top", type=int, default=150)
    ap.add_argument("--ids", default="")
    ap.add_argument("--raw", required=True, help="scratch folder for raw pages (outside the repository)")
    ap.add_argument("--drop-date", default=datetime.date.today().strftime("%Y%m%d"))
    ap.add_argument("--suffix", default="")
    ap.add_argument("--rescan", help="re-read the raw pages of this drop (no fetching) and rewrite its findings")
    a = ap.parse_args()
    if a.rescan:
        return rescan(Path(a.rescan), Path(a.raw))
    raw_dir = Path(a.raw)
    raw_dir.mkdir(parents=True, exist_ok=True)
    vs = candidates(a.top, set(filter(None, a.ids.split(","))))
    by_host = {}
    for v in vs:
        by_host.setdefault(urlparse(v["website"]).netloc, []).append(v)
    res = []
    with cf.ThreadPoolExecutor(8) as ex:      # one worker per host at a time: requests to a host stay serial
        futs = [ex.submit(lambda g: [check(v, raw_dir) for v in g], g) for g in by_host.values()]
        for f in cf.as_completed(futs):
            res += f.result()
    res.sort(key=lambda e: e["id"])
    name = f"claude_n_audience{a.suffix}_{a.drop_date}"
    d = {"drop": name, "author": "claude-subagent (claude-opus-5-5)", "date": datetime.date.today().isoformat(),
         "space": "audience",
         "searched": [e["page"] for e in res],
         "blocked": [f"{e['page']}: {e['status']} {e.get('note', '')}" for e in res if e["status"] not in ("ok",)],
         "audience": res}
    p = HERE / "drops" / "claude" / f"{name}.json"
    p.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
    from collections import Counter
    print(p.name, Counter(e["status"] for e in res))


def rescan(drop, raw_dir):
    d = json.loads(drop.read_text())
    for i, e in enumerate(d["audience"]):
        if e.get("pages"):
            texts = [text_of((raw_dir / f"{e['id']}_{j}.html").read_text()) for j in range(len(e["pages"]))]
            keep = {k: e[k] for k in ("id", "name", "page", "accessed")}
            d["audience"][i] = judge(keep, e["pages"], texts)
    d["blocked"] = [f"{e['page']}: {e['status']} {e.get('note', '')}" for e in d["audience"] if e["status"] != "ok"]
    drop.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
    print("rescanned", drop.name)


if __name__ == "__main__":
    main()
