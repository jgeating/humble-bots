#!/usr/bin/env python3
"""Arm pictures for the explorer hovers: the og:image of each arm's own source pages (store and maker pages first).

    python3 fetch_images.py --raw <scratch dir>     # writes explorer/thumbs.json

Logic in ../common/images.py (same as the actuator library). Image URLs rejected by eye go in photos/rejects.txt;
the review routine is photos/REVIEW.md. Raw downloads go to the scratch folder (untrusted data), never the repo.
"""
import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from common.images import collect, direct, kinds_of, pages_of  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw", required=True, help="scratch folder for raw downloads")
    a = ap.parse_args()
    raw = Path(a.raw)
    raw.mkdir(parents=True, exist_ok=True)
    arms = json.loads((HERE / "data" / "arms.json").read_text())["arms"]
    pages = {}
    for r in arms:
        srcs = sorted(r.get("sources") or [], key=lambda s: (s.get("kind") not in ("store", "datasheet"), s.get("kind") == "forum"))
        L = r.get("links") or {}
        urls = [x.get("url") for x in (L.get("maker_buy") or []) + (L.get("distributors") or [])] + [L.get("product")] + [s.get("url") for s in srcs]
        seen = []  # store and maker pages first, then every other source page (2026-12-13: was the first 3 only)
        for u in urls:
            if u and u not in seen and not u.lower().split("?")[0].endswith(".pdf"):
                seen.append(u)
        pages[r["id"]] = seen[:8]
    rej_f = HERE / "photos" / "rejects.txt"
    rej = [l.strip() for l in rej_f.read_text().splitlines() if l.strip() and not l.startswith("#")] if rej_f.exists() else []
    out = collect(pages, raw, rej, direct(arms), kinds_of(arms), pages_of(arms))
    out["note"] = "og:image of each arm's own source page; built by arms/fetch_images.py; reviewed per photos/REVIEW.md"
    (HERE / "explorer" / "thumbs.json").write_text(json.dumps(out, separators=(",", ":")))
    print(f"pictures: {len(out['by_id'])}/{len(arms)} arms, {len(out['img'])} unique", file=sys.stderr)


if __name__ == "__main__":
    main()
