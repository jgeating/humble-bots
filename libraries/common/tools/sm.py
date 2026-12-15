#!/usr/bin/env python3 -I
"""List a site's sitemap URLs matching a regex.  python3 -I sm.py https://host REGEX [--max 3000]
Reads robots.txt Sitemap: lines (else /sitemap.xml, /sitemap_index.xml), follows nested sitemaps (gz ok)."""
import gzip, re, subprocess, sys

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def get(u):
    p = subprocess.run(["curl", "-sL", "--compressed", "-m", "25", "-A", UA, u], capture_output=True)
    b = p.stdout
    if b[:2] == b"\x1f\x8b":
        try:
            b = gzip.decompress(b)
        except Exception:
            pass
    return b.decode("utf-8", "replace")


def main():
    base, rx = sys.argv[1].rstrip("/"), re.compile(sys.argv[2], re.I)
    robots = get(base + "/robots.txt")
    todo = re.findall(r"(?im)^\s*sitemap:\s*(\S+)", robots) or [base + "/sitemap.xml", base + "/sitemap_index.xml"]
    seen, hits, n = set(), [], 0
    while todo and n < 200:
        u = todo.pop(0)
        if u in seen:
            continue
        seen.add(u); n += 1
        x = get(u)
        locs = re.findall(r"<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]]+?)\s*(?:\]\]>)?\s*</loc>", x)
        if "<sitemapindex" in x:
            todo += [l for l in locs if not re.search(r"post-sitemap|blog|news|tag|author|category|attachment", l) or rx.search(l)]
        else:
            hits += [l for l in locs if rx.search(l)]
    print(f"# sitemaps read {n}; hits {len(hits)}", file=sys.stderr)
    for h in sorted(set(hits)):
        print(h)


if __name__ == "__main__":
    main()
