"""JLCPCB parts-library lookups with an offline JSON cache.

Online source: JLCPCB's own SMT parts API (the one its BOM tool uses),
    POST https://jlcpcb.com/api/overseas-pcb-order/v1/shoppingCart/smtGood/selectSmtComponentList
Per-part page: https://jlcpcb.com/partdetail/<C-number>.

Every record is normalised to a flat dict and stored in a cache file keyed by
LCSC number.  bom_lint.py reads only the cache, so checks and tests run offline.

    python jlc_parts.py CACHE.json C1525 C25744 ...          # add/refresh these codes
    python jlc_parts.py CACHE.json --search "100nF 0402" --lib base
"""
import datetime
import json
import pathlib
import re
import sys
import time
import urllib.request

URL = "https://jlcpcb.com/api/overseas-pcb-order/v1/shoppingCart/smtGood/selectSmtComponentList"


def _post(body, tries=3):
    req = urllib.request.Request(URL, data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"})
    for i in range(tries):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=40).read())
        except Exception:  # network hiccup: retry, then give up quietly
            time.sleep(2 + 2 * i)
    return {}


def normalise(c):
    attrs = {a.get("attribute_name_en"): a.get("attribute_value_name") for a in (c.get("attributes") or [])}
    prices = [(p["startNumber"], p["productPrice"]) for p in (c.get("componentPrices") or [])]
    return {
        "code": c["componentCode"],
        "library": "preferred" if c.get("preferredComponentFlag") and c.get("componentLibraryType") != "base"
        else ("basic" if c.get("componentLibraryType") == "base" else "extended"),
        "stock": c.get("stockCount"),
        "mpn": c.get("componentModelEn"),
        "brand": c.get("componentBrandEn"),
        "package": c.get("componentSpecificationEn"),
        "category": c.get("firstSortName"),
        "parent_category": c.get("secondSortName"),
        "type": c.get("componentTypeEn"),
        "describe": c.get("describe") or "",
        "attributes": attrs,
        "prices": prices,
        "moq": c.get("minPurchaseNum"),
        "attrition": c.get("lossNumber"),
        "url": f"https://jlcpcb.com/partdetail/{c['componentCode']}",
        "datasheet": c.get("dataManualUrl"),
        "checked": datetime.datetime.now().isoformat(timespec="minutes"),
    }


def search(keyword, lib=None, size=25):
    body = {"keyword": keyword, "currentPage": 1, "pageSize": size}
    if lib:
        body["componentLibraryType"] = lib          # "base" or "expand"
    d = _post(body)
    rows = (((d.get("data") or {}).get("componentPageInfo") or {}).get("list")) or []
    return [normalise(c) for c in rows]


def lookup(code):
    for r in search(code, size=5):
        if r["code"] == code:
            return r
    return None


def load(path):
    p = pathlib.Path(path)
    return json.loads(p.read_text()) if p.exists() else {}


def save(path, cache):
    pathlib.Path(path).write_text(json.dumps(dict(sorted(cache.items())), indent=1, ensure_ascii=False) + "\n")


def unit_price(rec, qty):
    """Price per piece at the break that `qty` reaches (JLC tier pricing)."""
    p = rec["prices"][0][1] if rec.get("prices") else None
    for start, price in rec.get("prices") or []:
        if qty >= start:
            p = price
    return p


def by_mpn(cache, mpn):
    """Cache records whose MPN equals any '/'-or-space separated token of `mpn`."""
    toks = {t.strip().upper() for t in re.split(r"[ /,()]+", mpn or "") if len(t.strip()) > 3}
    return [r for r in cache.values() if r and (r.get("mpn") or "").upper() in toks]


if __name__ == "__main__":
    cache_path, args = sys.argv[1], sys.argv[2:]
    cache = load(cache_path)
    if args and args[0] == "--search":
        lib = args[3] if len(args) > 3 and args[2] == "--lib" else None
        for r in search(args[1], lib):
            cache[r["code"]] = r
            print(r["code"], r["library"], r["stock"], r["mpn"], "|", r["describe"][:80])
    else:
        for code in args:
            r = lookup(code)
            cache[code] = r
            print(code, (r["library"], r["stock"], r["mpn"], r["category"]) if r else "NOT FOUND")
    save(cache_path, cache)
