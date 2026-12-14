#!/usr/bin/env python3
"""Contact sheet of every arm thumbnail for the review in REVIEW.md -> photos/contact_sheet.html (not committed)."""
import html
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
t = json.loads((HERE.parent / "explorer" / "thumbs.json").read_text())
arms = {r["id"]: r for r in json.loads((HERE.parent / "data" / "arms.json").read_text())["arms"]}
cells = [f'<figure><img src="{t["img"][k]}"><figcaption>{html.escape(arms.get(i, {}).get("vendor", "?"))} '
         f'{html.escape(arms.get(i, {}).get("name", i))}<br><small>{html.escape(t["src"].get(k, ""))}</small></figcaption></figure>'
         for i, k in sorted(t["by_id"].items())]
(HERE / "contact_sheet.html").write_text('<meta charset="utf-8"><style>body{display:flex;flex-wrap:wrap;gap:8px;font:11px sans-serif}'
                                         'figure{width:250px;margin:0}img{width:240px}small{word-break:break-all;color:#777}</style>' + "".join(cells))
print(f"{len(cells)} thumbnails -> {HERE / 'contact_sheet.html'}")
