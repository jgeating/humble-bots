"""One way to write a country for readers: the two-letter ISO code, as the actuator data and the explorer's
"Made in" key (fields.js madeKey, which finds the code in "Hangzhou, CN") already use.

    codes("China (Shenzhen)") -> "Shenzhen, CN"      codes("USA / Netherlands") -> "US/NL"
    codes("Germany (OEM 25BLF05 platform)") -> "DE"   codes("China (US Design)") -> "CN"   (where it is designed is not where it is made)
    codes("Germany (drive electronics); body origin not stated") -> "DE (drive electronics); body origin not stated"

Text that names no known country is returned unchanged.
"""
import re

ISO = {"China": "CN", "USA": "US", "United States": "US", "Germany": "DE", "Netherlands": "NL", "Switzerland": "CH",
       "Norway": "NO", "Slovenia": "SI", "Poland": "PL", "Japan": "JP", "Taiwan": "TW", "Belgium": "BE", "Canada": "CA",
       "Czech Republic": "CZ", "Czechia": "CZ", "South Korea": "KR", "Korea": "KR", "Slovakia": "SK", "Italy": "IT",
       "France": "FR", "Finland": "FI", "Australia": "AU", "India": "IN", "Belarus": "BY", "United Kingdom": "GB", "UK": "GB"}
_NAME = re.compile(r"\b(" + "|".join(sorted(map(re.escape, ISO), key=len, reverse=True)) + r")\b")


def codes(s):
    if not isinstance(s, str) or not _NAME.search(s):
        return s
    t = re.sub(r"\s*\((?:[A-Za-z ]+ )?design\)", "", s.strip(), flags=re.I)        # designed there, not made there
    t = re.sub(r"\s*\(OEM [^)]*\)", "", t)                                          # the OEM platform name is no place
    if t == "China (HK)":
        return "HK"
    m = re.fullmatch(r"(\w[\w ]*?) \(([A-Z][a-z]+(?: [A-Z][a-z]+)*)\)", t)          # "China (Shenzhen)" -> "Shenzhen, CN"
    if m and m[1] in ISO and m[2] not in ISO:
        return f"{m[2]}, {ISO[m[1]]}"
    if re.fullmatch(r"[\w ]+(?: / [\w ]+)+", t) and all(p.strip() in ISO for p in t.split("/")):
        return "/".join(ISO[p.strip()] for p in t.split("/"))                       # "USA / Netherlands" -> "US/NL"
    return _NAME.sub(lambda m: ISO[m[1]], t)
