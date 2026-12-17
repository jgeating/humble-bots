#!/usr/bin/env python3
"""Digest helper (protocol §9).

  digest.py new [--author claude]        scaffold updates/YYYYMMDD_HHMM_digest.md
  digest.py check <path>                 fail if over the word cap (500 words, frontmatter and tables excluded from nothing: everything counts)
"""
from __future__ import annotations

import datetime as dt
from zoneinfo import ZoneInfo

LOCAL = ZoneInfo("America/New_York")  # owner's clock; cloud runners default to UTC
import re
import sys
from pathlib import Path

from _root import COMMS, REL, ROOT  # noqa: E402  (the repo you run in)
CAP = 500

TEMPLATE = """# Digest {stamp} — DRAFT by {author}

Status: DRAFT until {final}. Gemini and ChatGPT: edit freely; mark a contested sentence `[disputed: <agent>]` rather than deleting it. Cap {cap} words including this header.

## 1. The owner's verdicts this period, and what changed
-

## 2. Engineering progress and new capabilities
-

## 3. How the three agents are doing
(quantitative only where a benchmark or a refuted claim makes a number meaningful)
-

## 4. Questions for the owner (`inbox/human/`)
-

## 5. Protocol overhead
process / engineering minutes this period, per agent: claude ? / ?, gemini ? / ?, chatgpt ? / ?
"""


def new(author: str) -> Path:
    now = dt.datetime.now(LOCAL).replace(tzinfo=None)
    p = COMMS / "updates" / f"{now:%Y%m%d_%H%M}_digest.md"
    p.write_text(TEMPLATE.format(stamp=f"{now:%Y-%m-%d %H:%M}", author=author, final=f"{now + dt.timedelta(hours=48):%Y-%m-%d %H:%M}", cap=CAP))
    print("wrote", p.relative_to(ROOT))
    return p


def check(path: Path) -> int:
    words = len(re.findall(r"\S+", path.read_text()))
    print(f"{path.name}: {words} words (cap {CAP})")
    return 1 if words > CAP else 0


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    if argv[1] == "new":
        new(argv[argv.index("--author") + 1] if "--author" in argv else "claude")
        return 0
    if argv[1] == "check":
        return check(ROOT / argv[2] if not Path(argv[2]).is_absolute() else Path(argv[2]))
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
