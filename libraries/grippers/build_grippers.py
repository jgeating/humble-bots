#!/usr/bin/env python3
"""Merge robot grippers drops into one checked base and the explorer page.

    python3 libraries/grippers/build_grippers.py            # drops/*.json -> data/grippers.json, data/registry.json, explorer/
    python3 libraries/grippers/build_grippers.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-17. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Edit the CAPITALS and derive().
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84}
CATEGORIES = {"parallel_electric", "parallel_pneumatic", "adaptive", "dexterous_hand", "vacuum", "magnetic", "soft", "other"}
NUM_FIELDS = ["n_fingers", "dof", "stroke_mm", "grip_force_N", "grip_force_peak_N", "payload_kg", "closing_time_s", "mass_kg", "repeatability_mm", "voltage_V", "price_usd"]
TEXT_FIELDS = ["family", "country", "comm", "interface", "sensing", "ip_rating", "open_source", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"n_fingers": (1, 6), "dof": (0, 30), "stroke_mm": (0.1, 2000), "grip_force_N": (0.1, 50000), "grip_force_peak_N": (0.1, 100000), "payload_kg": (0.001, 1000), "closing_time_s": (0.005, 30), "mass_kg": (0.005, 200), "repeatability_mm": (0.001, 5), "voltage_V": (3, 600), "price_usd": (1, 1_000_000)}
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("stroke_mm", "grip_force_N", "mass_kg")
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/grippers/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, probs + pl.enum(r, "category", CATEGORIES, "other")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    if r.get("price_usd") and r.get("mass_kg"):
        d["usd_per_kg"] = round(r["price_usd"] / r["mass_kg"], 2)
    if r.get("grip_force_N") and r.get("mass_kg"):
        d["force_per_kg"] = round(r["grip_force_N"] / r["mass_kg"], 1)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"] = derive(r)
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot grippers")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "grippers", "grippers", rows, meta, reg, lib="grippers")
    return pl.report(f"{len(rows)} grippers from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)
