#!/usr/bin/env python3
"""Merge cooling fans and blowers drops into one checked base and the explorer page.

    python3 libraries/fans/build_fans.py            # drops/*.json -> data/fans.json, data/registry.json, explorer/
    python3 libraries/fans/build_fans.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-15. Shared steps are ../common/pipeline.py; this file holds only the schema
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
CATEGORIES = {"axial", "blower", "crossflow", "other"}   # SCHEMA.md `category` (fan kind); colours in explorer/index.html
NUM_FIELDS = ["size_mm", "size_h_mm", "depth_mm", "voltage_V", "voltage_min_V", "voltage_max_V", "current_A", "power_W",
              "speed_rpm", "airflow_max_m3h", "pressure_max_Pa", "noise_dBA", "noise_LwA_dB", "noise_distance_m", "mass_kg", "life_h", "temp_max_C", "price_usd"]
TEXT_FIELDS = ["family", "country", "maker", "vendor_id", "seller_role", "bearing", "control", "connector", "ip_rating",
               "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"size_mm": (10, 1500), "depth_mm": (3, 200), "voltage_V": (3, 400), "current_A": (0.005, 30), "power_W": (0.05, 1500),
             "speed_rpm": (500, 40000), "airflow_max_m3h": (0.1, 5000), "pressure_max_Pa": (1, 40000), "noise_dBA": (5, 95), "noise_LwA_dB": (15, 110), "noise_distance_m": (0.1, 5),
             "mass_kg": (0.002, 20), "life_h": (1000, 500000), "price_usd": (0.2, 5000)}  # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("airflow_max_m3h", "noise_dBA", "pressure_max_Pa")   # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/fans/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    for imp, met, k in (("airflow_max_cfm", "airflow_max_m3h", 1.699011), ("pressure_max_inH2O", "pressure_max_Pa", 249.0889)):
        v = rec.num(r.pop(imp, None))   # makers publish CFM and inches of water; the drop may file those as given
        fs = r.get("field_src") or {}
        if imp in fs:
            fs.setdefault(met, fs.pop(imp))   # the source cited for the imperial number is the source of the metric one
        if v is not None and r.get(met) is None:
            r[met] = round(v * k, 2)
            r["flags"].append(f"converted_units:{imp}")
    if r.get("family"):   # a page scrape can run the dealer's name and address into the series name (Orion, 2026-12-15)
        f = re.sub(r"\s*\b(?:[A-Z][A-Za-z&.'-]* )?[A-Z][A-Za-z&.'-]*,? (Inc|Ltd|LLC|Corp|GmbH)\b.*$", "", r["family"]).strip()
        r["family"] = f or None
    return r, probs + pl.enum(r, "category", CATEGORIES, "other")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    """records.merge handles scalars; the P-Q curve fills when the base has none (a reviewed correction replaces it
    through supersedes, which records.merge already applies)."""
    off, src = len(base["sources"]), (new.get("field_src") or {}).get("pq_curve")
    take = not base.get("pq_curve") and new.get("pq_curve") and "pq_curve" not in (new.get("supersedes") or {})
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)
    if take:
        base["pq_curve"] = new["pq_curve"]
        if isinstance(src, int):
            base.setdefault("field_src", {})["pq_curve"] = src + off


FORMS = ("Square axial", "Round axial", "Rectangular axial", "Counter-rotating axial", "Blower", "Mixed-flow",
         "Impeller only", "Crossflow", "Other")   # explorer filter, first order; SCHEMA.md `form_factor`


def form_factor(r):
    """(form, basis): the shape a designer picks first. basis "stated" = the maker's words (name, family or the
    drop's note of them), "frame" = from the frame's two sides, "assumed" = the usual shape of the kind."""
    t = " ".join(str(r.get(k) or "") for k in ("name", "family", "notes")).lower()
    s, h, cat = r.get("size_mm"), r.get("size_h_mm"), r.get("category")
    if re.search(r"counter[- ]?rotat|contra[- ]?rotat|dual[- ]rotor|double[- ]rotor", t):
        return "Counter-rotating axial", "stated"
    if re.search(r"mixed[- ]flow|diagonal", t):
        return "Mixed-flow", "stated"
    if re.search(r"motori[sz]ed impeller|frameless|without (frame|housing)", t):
        return "Impeller only", "stated"
    if cat == "crossflow":
        return "Crossflow", "stated"
    if cat == "blower":
        return "Blower", "stated"
    if cat != "axial":
        return "Other", "stated"
    if re.search(r"round (frame|housing)|circular (frame|housing)", t):
        return "Round axial", "stated"
    if s and h and abs(s - h) > 1:   # 172 x 150-162 and 220 x 200 are round frames with two flats
        return ("Round axial", "frame") if max(s, h) in (172, 220, 225, 254, 280) else ("Rectangular axial", "frame")
    return "Square axial", ("stated" if re.search(r"square (frame|housing)", t) else "assumed")


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    pq = [p for p in (r.get("pq_curve") or []) if isinstance(p, (list, tuple)) and len(p) == 2]
    r["pq_curve"] = pq or None   # [[airflow m3/h, static pressure Pa], ...] read off the maker's curve, free air first
    for f in ("size_mm", "voltage_V", "airflow_max_m3h", "noise_dBA", "current_A", "pressure_max_Pa", "speed_rpm", "mass_kg"):
        if r.get(f) == 0:   # a 0 is never a real fan number: usually the low end of a "0~X" range (spot check 2026-12-15)
            r["flags"].append(f"implausible:{f}:zero")
    if pq and r.get("airflow_max_m3h"):   # consistency gate: the curve's free-air end must match the rated airflow
        q_end = max(p[0] for p in pq)
        if abs(q_end - r["airflow_max_m3h"]) > 0.10 * r["airflow_max_m3h"]:
            r["flags"].append(f"check:pq_curve:free-air end {q_end:g} vs rated {r['airflow_max_m3h']:g} m3/h")
    if r.get("airflow_max_m3h") and r.get("power_W"):
        d["m3h_per_W"] = round(r["airflow_max_m3h"] / r["power_W"], 1)
    if r.get("airflow_max_m3h") and r.get("size_mm"):
        d["airflow_per_area"] = round(r["airflow_max_m3h"] / (r["size_mm"] / 1000) ** 2 / 3600, 2)  # m/s through the frame face
    if r.get("price_usd") and r.get("airflow_max_m3h"):
        d["usd_per_m3h"] = round(r["price_usd"] / r["airflow_max_m3h"], 3)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    r["form_factor"], r["form_basis"] = form_factor(r)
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
    rows.sort(key=lambda r: (r["category"], r.get("size_mm") or 0, r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "cooling fans and blowers")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "fans", "fans", rows, meta, reg, lib="fans",
             detail=("notes", "sources", "field_src", "flags", "images", "drops", "pq_curve", "agree", "filled_by", "superseded", "supersedes",
                     "vendor_id", "maker", "country", "tier", "connector", "ip_rating", "temp_max_C", "current_A",
                     "voltage_min_V", "voltage_max_V", "life_h", "control", "size_h_mm"))
    return pl.report(f"{len(rows)} fans from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)
