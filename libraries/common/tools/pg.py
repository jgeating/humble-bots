#!/usr/bin/env python3 -I
"""Read one product page: title, og:image, product-looking <img>s (ranked by model tokens), spec lines.

    python3 -I pg.py URL [token ...] [--text N] [--all]

Fetches with curl (browser UA, follow redirects, 25 s). Raw HTML kept in RAW dir (untrusted data).
Prints JSON: status, final url, title, og, imgs (top 12 by token score), spec (lines with reach/payload/...).
"""
import hashlib, html, json, os, re, subprocess, sys, tempfile
from html.parser import HTMLParser
from urllib.parse import urljoin

RAW = os.environ.get("RAW_DIR") or os.path.join(tempfile.gettempdir(), "library-raw")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
BAD = re.compile(r"logo|icon|sprite|banner|flag|avatar|placeholder|favicon|social|payment|badge|arrow|loader|\.svg", re.I)
SPEC = re.compile(r"reach|payload|repeatab|weight|mass|axes|axis|degrees? of freedom|\bdof\b|load capacity|working range|radius|"
                  r"traglast|reichweite|wiederhol|gewicht|臂展|负载|重复|自重|轴数|工作半径", re.I)


def fetch(url):
    os.makedirs(RAW, exist_ok=True)
    f = os.path.join(RAW, hashlib.sha1(url.encode()).hexdigest()[:16] + ".html")
    p = subprocess.run(["curl", "-sSL", "--compressed", "-m", "25", "-A", UA, "-H", "Accept-Language: en-US,en;q=0.8",
                        "-o", f, "-w", "%{http_code} %{url_effective}", url], capture_output=True, text=True)
    code, _, final = (p.stdout or "000 ").partition(" ")
    body = open(f, encoding="utf-8", errors="replace").read() if os.path.exists(f) else ""
    return code, final or url, body, p.stderr.strip()[:200]


class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.meta, s.imgs, s.text, s.title, s._t, s._skip, s.ld = {}, [], [], "", False, 0, []
        s._ld = False

    def handle_starttag(s, tag, a):
        a = dict(a)
        if tag == "meta":
            k = (a.get("property") or a.get("name") or "").lower()
            if k in ("og:image", "og:image:url", "og:image:secure_url", "twitter:image", "og:title", "description", "og:description"):
                s.meta.setdefault(k, a.get("content"))
        elif tag == "img" or tag == "source":
            src = a.get("data-src") or a.get("data-lazy-src") or a.get("data-original") or a.get("src")
            ss = a.get("data-srcset") or a.get("srcset")
            if ss:
                cands = [c.strip().split(" ")[0] for c in ss.split(",") if c.strip()]
                if cands:
                    src = src if (src and not src.startswith("data:")) else cands[-1]
                    if tag == "source" or not src:
                        src = cands[-1]
            if src and not src.startswith("data:"):
                s.imgs.append((src, a.get("alt") or a.get("title") or "", a.get("width"), a.get("class") or ""))
        elif tag == "title":
            s._t = True
        elif tag in ("script", "style", "noscript"):
            s._skip += 1
            s._ld = tag == "script" and "ld+json" in (a.get("type") or "")
        elif tag in ("br", "p", "div", "tr", "li", "td", "th", "h1", "h2", "h3", "h4", "dt", "dd", "span"):
            s.text.append(" | " if tag in ("td", "th", "dd", "span") else "\n")

    def handle_endtag(s, tag):
        if tag == "title":
            s._t = False
        elif tag in ("script", "style", "noscript"):
            s._skip = max(0, s._skip - 1); s._ld = False

    def handle_data(s, d):
        if s._t:
            s.title += d
        elif s._ld:
            s.ld.append(d)
        elif not s._skip:
            s.text.append(d)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    url, toks = args[0], [t.lower() for t in args[1:]]
    ntext = int(sys.argv[sys.argv.index("--text") + 1]) if "--text" in sys.argv else 0
    code, final, body, err = fetch(url)
    p = P()
    try:
        p.feed(body)
    except Exception as e:  # noqa
        err += f" parse:{e}"
    ld_imgs = []
    for blob in p.ld:
        for m in re.finditer(r'"image"\s*:\s*(\[[^\]]*\]|"[^"]+"|\{[^}]*\})', blob):
            ld_imgs += re.findall(r'https?://[^"\s]+', m.group(1))
    seen, imgs = set(), []
    for src, alt, w, cls in p.imgs:
        u = urljoin(final, html.unescape(src.strip()))
        if u in seen:
            continue
        seen.add(u)
        hay = (u.split("?")[0].rsplit("/", 1)[-1] + " " + alt).lower()
        sc = sum(2 for t in toks if t in hay) - (5 if BAD.search(u + " " + cls) else 0)
        imgs.append({"score": sc, "url": u, "alt": alt[:80]})
    imgs.sort(key=lambda x: -x["score"])
    text = re.sub(r"[ \t\r]+", " ", "".join(p.text))
    text = re.sub(r"\n\s*(\|\s*)*\n", "\n", text)
    lines = [l.strip(" |") for l in text.split("\n") if l.strip(" |")]
    spec = []
    for i, l in enumerate(lines):
        if SPEC.search(l) and len(l) < 300:
            spec.append(" ".join(lines[i:i + 2])[:200])
    out = {"status": code, "final": final, "title": re.sub(r"\s+", " ", p.title).strip()[:150], "err": err,
           "og": {k: urljoin(final, v) if v and "image" in k else v for k, v in p.meta.items() if v},
           "ld_img": ld_imgs[:5], "imgs": imgs if "--all" in sys.argv else imgs[:12], "spec": spec[:40]}
    if ntext:
        out["text"] = "\n".join(lines)[:ntext]
    print(json.dumps(out, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
