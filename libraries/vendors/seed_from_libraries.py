"""Seed the vendor master from the parts libraries already built here (actuators, arms, extrusions).

Writes drops/claude/claude_n_libraries_<date>.json: one vendor per distinct vendor/supplier/maker name in the built
library data, with the library's category, the library's country where it is single-valued, and the record's own
source URL as the source. Role is filled only where the library says so (a record whose `maker` differs from its
`vendor` makes the vendor a distributor and the maker a maker); otherwise roles stay empty (null beats a guess).
website is the root of a cited source only when that source's domain contains the vendor's name token.

Run: python3 libraries/vendors/seed_from_libraries.py
"""
import datetime
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlparse

HERE = Path(__file__).resolve().parent
LIB = HERE.parent
MARKET = re.compile(r"aliexpress|alibaba|made-in-china|1688|taobao|tmall|amazon|ebay|tradekey|globalsources|indiamart|"
                    r"temu|directindustry|thomasnet|youtube|reddit|github|wikipedia|linkedin|medium", re.I)
GENERIC = re.compile(r"^(unbranded|unknown|generic|no brand|aliexpress|amazon|various|n/a|none)\b", re.I)
STOP = {"co", "ltd", "inc", "gmbh", "llc", "corp", "corporation", "company", "technology", "technologies", "tech",
        "the", "group", "industrial", "industry", "international", "electric", "electronics", "robotics", "robot",
        "motion", "aluminum", "aluminium", "srl", "spa", "ag", "sa", "limited", "co.", "automation"}

LIBS = [
    ("actuators", "actuators/data/actuators.json", "actuators", ["actuator"]),
    ("arms", "arms/data/arms.json", "arms", ["arm"]),
    ("extrusions", "extrusions/data/extrusions.json", "profiles", ["extrusion_profile"]),
]


def key(name):
    return re.sub(r"[^a-z0-9]", "", name.lower().split("(")[0])


def tokens(name):
    return [t for t in re.findall(r"[a-z0-9]+", name.lower().split("(")[0]) if len(t) >= 3 and t not in STOP]


def urls(r):
    for s in r.get("sources") or []:
        u = s.get("url") if isinstance(s, dict) else s
        if isinstance(u, str) and u.startswith("http"):
            yield u, (s.get("accessed") if isinstance(s, dict) else None)


def main():
    today = datetime.date.today().isoformat()
    v = defaultdict(lambda: {"name": "", "countries": set(), "cats": set(), "roles": set(), "maker_behind": set(),
                             "src": None, "site": None, "notes": set(), "libs": defaultdict(int)})

    def add(name, lib, cats, r, role=None, maker_behind=None, note=None):
        name = (name or "").strip()
        if not name or GENERIC.match(name) or "not shown" in name:
            return
        e = v[key(name)]
        e["name"] = e["name"] or name
        e["cats"].update(cats)
        e["libs"][lib] += 1
        if role:
            e["roles"].add(role)
        if maker_behind:
            e["maker_behind"].add(maker_behind)
        if note:
            e["notes"].add(note)
        if r.get("country"):
            e["countries"].add(r["country"])
        toks = tokens(name)
        for u, acc in urls(r):
            host = urlparse(u).netloc.lower().removeprefix("www.")
            if e["src"] is None:
                e["src"] = {"url": u, "kind": "library_record", "via": f"libraries/{lib}", "accessed": acc or today}
            if not e["site"] and not MARKET.search(host) and any(t in host.replace("-", "") for t in toks):
                e["site"] = f"https://{urlparse(u).netloc}/"

    for lib, path, key_, cats in LIBS:
        data = json.loads((LIB / path).read_text())[key_]
        for r in data:
            seller = r.get("vendor") or r.get("supplier")
            maker = r.get("maker")
            if isinstance(maker, dict):
                # actuator lineage (actuators/SCHEMA.md): role of the vendor itself, kept only when confirmed/likely
                lr = str(maker.get("role") or "")
                if maker.get("confidence") not in ("confirmed", "likely"):
                    add(seller, lib, cats, r)
                elif lr == "designer_maker" or re.search(r"manufacturer|OEM|division|proprietor", lr):
                    add(seller, lib, cats, r, role="maker")
                elif lr in ("reseller", "distributor_reseller"):
                    add(seller, lib, cats, r, role="distributor")
                elif lr.startswith(("brand_", "white_label")):
                    add(seller, lib, cats, r, role="distributor", note=f"brand, not maker (actuator lineage: {lr})")
                else:
                    add(seller, lib, cats, r)
                continue
            if maker and seller and key(maker) != key(seller):
                add(seller, lib, cats, r, role="distributor", maker_behind=maker)
                add(maker, lib, cats, {"sources": []}, role="maker")
            else:
                add(seller or maker, lib, cats, r)

    vendors = []
    for e in sorted(v.values(), key=lambda e: e["name"].lower()):
        if e["src"] is None and not e["roles"]:
            continue
        c = sorted(e["countries"])
        vendors.append({
            "name": e["name"], "website": e["site"], "country": c[0] if len(c) == 1 else None,
            "roles": sorted(e["roles"]), "categories": sorted(e["cats"]),
            "maker_behind": sorted(e["maker_behind"]) or None, "lead": False,
            "source": e["src"] or {"url": None, "kind": "library_record", "via": "maker named in a library record",
                                   "accessed": today},
            "notes": "in libraries: " + ", ".join(f"{k} ({n} records)" for k, n in e["libs"].items())
                     + (f"; countries differ across records: {', '.join(c)}" if len(c) > 1 else "") + "".join("; " + n for n in sorted(e["notes"])),
        })
    out = {"drop": f"claude_n_libraries_{today.replace('-', '')}", "author": "claude (claude-opus-5-5), derived",
           "date": today, "space": "libraries",
           "searched": [f"libraries/{p}" for _, p, _, _ in LIBS], "blocked": [], "vendors": vendors}
    p = HERE / "drops" / "claude" / f"{out['drop']}.json"
    p.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(vendors)} vendors -> {p.relative_to(LIB.parent)}")


if __name__ == "__main__":
    main()
