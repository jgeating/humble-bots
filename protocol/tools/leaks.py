#!/usr/bin/env python3
"""Numeric leak scan for REPLICATE / REVIEW briefs (protocol §5.1, decision 0002 R7).

A warning aid, never a certificate. Blindness rests on the allowlisted input bundle a brief names (INBOX.md);
this scan only catches the obvious case of a result number pasted into a brief.

Brief side counts: decimals (0.083), scientific notation (1e-3, 2.5E4), thousands-separated and plain integers
of three or more digits (12345), and integers of any size followed by a unit (45 N·m, 158mNm). Integers below 10
are ignored (too common to mean anything). Identifiers (REQ-0004), dates and clock times are stripped first.
Result side counts every number in the files scanned.
"""
from __future__ import annotations

import re

STRIP = re.compile(r"\b[A-Z][A-Za-z]*-\d+|\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?)?|\b\d{1,2}:\d{2}\b")
NUM = re.compile(
    r"(?<![\w.])(?P<num>[-+]?\d+(?:,\d{3})*(?:\.\d+)?(?:[eE][-+]?\d+)?)(?!\d)"
    r"(?:\s?(?P<unit>[A-Za-zµΩ°%][\w·/²³°%]*))?"
)
ANY = re.compile(r"(?<![\w.])[-+]?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?")
TRIVIAL = {0.0, 1.0, 2.0, 0.5}
SCAN_SUFFIXES = {".json", ".yaml", ".yml", ".csv", ".md", ".txt"}
MAX_BYTES = 2_000_000


def _f(s: str) -> float | None:
    try:
        return float(s.replace(",", ""))
    except ValueError:
        return None


def brief_numbers(text: str) -> set[float]:
    out = set()
    for m in NUM.finditer(STRIP.sub(" ", text)):
        raw, unit = m.group("num"), m.group("unit")
        x = _f(raw)
        if x is None or abs(x) in TRIVIAL:
            continue
        is_int = not re.search(r"[.eE]", raw)
        if is_int:
            digits = len(re.sub(r"\D", "", raw))
            if abs(x) < 10 or (digits < 3 and not unit):
                continue
        out.add(x)
    return out


def result_numbers(text: str) -> set[float]:
    return {x for x in (_f(s) for s in ANY.findall(text)) if x is not None}


def matches(x: float, pool: set[float], rel: float = 1e-3) -> bool:
    return any(abs(x - r) <= rel * max(abs(r), 1e-9) for r in pool)


def scan(brief: str, results: set[float], inputs: set[float]) -> tuple[list[float], list[float]]:
    """(leaks, ambiguous): numbers in the brief found in results; those also present in params/requirements are ambiguous."""
    leaks, ambiguous = [], []
    for x in sorted(brief_numbers(brief)):
        if matches(x, results):
            (ambiguous if matches(x, inputs, 1e-9) else leaks).append(x)
    return leaks, ambiguous
