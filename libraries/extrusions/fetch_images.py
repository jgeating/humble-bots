#!/usr/bin/env python3
"""Supplier photos for the profile pages: the og:image each profile's own source pages declare.

    python3 fetch_images.py --raw <scratch dir>     # writes explorer/thumbs.json

Logic in ../common/images.py (as arms and actuators). A supplier page usually covers a whole series, so its photo
is labelled "supplier photo (series)" on the page; the to-scale section stays the picture of the exact profile.
Image URLs rejected by eye go in photos/rejects.txt; the review is logged in photos/REVIEW.md.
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
    raw = Path(ap.parse_args().raw)
    raw.mkdir(parents=True, exist_ok=True)
    rows = json.loads((HERE / "data" / "extrusions.json").read_text())["profiles"]
    pages = {r["id"]: [s["url"] for s in r.get("sources") or [] if s.get("url") and not s["url"].lower().split("?")[0].endswith(".pdf")][:6]
             for r in rows}
    rej_f = HERE / "photos" / "rejects.txt"
    rej = [l.strip() for l in rej_f.read_text().splitlines() if l.strip() and not l.startswith("#")] if rej_f.exists() else []
    out = collect(pages, raw, rej, direct(rows), kinds_of(rows), pages_of(rows))
    out["note"] = "the profile's own images (section drawings first), else og:image of its source page; extrusions/fetch_images.py; photos/REVIEW.md"
    (HERE / "explorer" / "thumbs.json").write_text(json.dumps(out, separators=(",", ":")))
    print(f"pictures: {len(out['by_id'])}/{len(rows)} profiles, {len(out['img'])} unique", file=sys.stderr)


if __name__ == "__main__":
    main()
