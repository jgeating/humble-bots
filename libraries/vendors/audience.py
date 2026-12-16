"""Who a vendor sells to (audience) and how research-grade its products look; the score adjustment that follows.

Owner 2026-12-16: rank for professional and academic research hardware (Unitree-class robots, research actuators,
research sensors), not high-school competition kits. Method and weights: SCORING.md; numbers: relevance.json
"audience". Read by build_vendors.py; checked pages come from check_audience.py drops.

Evidence, strongest first: the owner's verdict (owner_review.json "audience"), a well-known-facts drop entry
(space "audience-known", each with its basis and the vendor's own page), the keyword check of the vendor's own pages
(space "audience"), the vendor's own blurb and notes. No evidence: audience null, no adjustment.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
AUDIENCES = ("research_industrial", "mixed", "hobby_maker", "education_competition")

# Terms that tie a page to one audience. Competition terms are specific on purpose: "education" alone is not one.
TERMS = {
    "education_competition": r"\bFIRST\s*(?:Robotics|Tech|LEGO)|\bFRC\b|\bFTC\b|\bVEX\b|\bSTEM\b|K-12|classroom|"
                             r"robotics competition|competition robot|teachers?\b|educators?\b|kids|curriculum",
    "hobby_maker": r"hobby(?:ist)?s?\b|\bDIY\b|Arduino|Raspberry Pi|\bmicro:bit|\bRC (?:car|plane|model)s?|FPV|"
                   r"makers? community|for makers",
    "research_industrial": r"research(?:ers?)?\b(?!\s*(?:and|&|,)\s*development)|universit(?:y|ies)|laborator(?:y|ies)|academic|industrial|"
                           r"humanoid|quadruped|legged|collaborative robots?|\bcobots?\b|\bOEMs?\b|"
                           r"factory automation|aerospace|surgical|embodied (?:AI|intelligence)",
}
# What research-grade buyers look for on a product page.
SIGNALS = {
    "ros": r"\bROS ?2?\b|\bros2\b|ros-industrial",
    "sdk": r"\bSDK\b|\bAPI\b|python (?:library|package|bindings)|github\.com/",
    "sim_model": r"\bURDF\b|\bMJCF\b|MuJoCo|Isaac (?:Sim|Lab|Gym)|Gazebo|digital twin",
    "cad": r"\bSTEP\b(?: file)?|CAD (?:model|file|download)s?|3D models?",
    "datasheet": r"data ?sheets?|technical specifications|spec sheets?",
    "academic": r"universit(?:y|ies)|research (?:labs?|institutes?|groups?)|academi[ac]|"
                r"(?:published|cited) (?:in|by)|research papers?|publications\b",
}
# The subset of education terms that mark competition / school-kit vendors on their own.
COMPETITION = re.compile(r"\bFIRST\s*(?:Robotics|Tech|LEGO)|\bFRC\b|\bFTC\b|\bVEX\b|\bSTEM\b|K-12|classroom|"
                         r"robotics competition|competition robot", re.I)
RX = {k: re.compile(v, re.I) for k, v in {**TERMS, **SIGNALS}.items()}


def scan(text):
    """{term set or signal: [up to 3 short snippets]} found in the text: the evidence quoted in a drop."""
    out = {}
    for k, rx in RX.items():
        hits = []
        for m in rx.finditer(text or ""):
            s = re.sub(r"\s+", " ", text[max(0, m.start() - 50): m.end() + 50]).strip()
            if s not in hits:
                hits.append(s)
            if len(hits) == 3:
                break
        if hits:
            out[k] = hits
    return out


def terms(text):
    """{audience: sorted distinct terms found} plus "competition", for decide() and for the drop."""
    t = {k: sorted({re.sub(r"\s+", " ", m.group(0).lower()) for m in RX[k].finditer(text or "")}) for k in TERMS}
    t["competition"] = sorted({re.sub(r"\s+", " ", m.group(0).lower()) for m in COMPETITION.finditer(text or "")})
    return {k: v for k, v in t.items() if v}


def decide(found):
    """(audience, reason) from terms() output. Each side counts its distinct terms (competition terms 1, other
    education terms 0.5); the biggest side wins unless the runner-up has at least half as many and 2 or more,
    which makes the vendor "mixed". None when nothing points anywhere."""
    comp = set(found.get("competition", []))
    edu = set(found.get("education_competition", [])) - comp
    side = {"education_competition": len(comp) + 0.5 * len(edu),
            "hobby_maker": len(found.get("hobby_maker", [])),
            "research_industrial": len(found.get("research_industrial", []))}
    names = {"education_competition": sorted(comp | edu), "hobby_maker": found.get("hobby_maker", []),
             "research_industrial": found.get("research_industrial", [])}
    order = sorted(side, key=side.get, reverse=True)
    a, b = order[0], order[1]
    if not side[a]:
        return None, None
    say = lambda k: f"{k.split('_')[0]}: {', '.join(names[k][:4])}"
    if side[b] >= 2 and side[b] >= side[a] / 2:
        return "mixed", f"{say(a)}; {say(b)}"
    return a, say(a)


def load(drops_dir):
    """{vendor id: entry} from the latest audience drops: ('known', ...) facts and ('page', ...) checks."""
    known, pages = {}, {}
    for p in sorted(Path(drops_dir).glob("*/*.json")):
        d = json.loads(p.read_text())
        if not isinstance(d, dict) or d.get("space") not in ("audience", "audience-known"):
            continue
        tgt = known if d["space"] == "audience-known" else pages
        for e in d.get("audience") or []:
            if e.get("id"):
                tgt[e["id"]] = {**e, "drop": d.get("drop"), "date": d.get("date")}
    return known, pages


def apply_roles(out, known):
    """A well-known-facts entry may name a vendor's role when no drop did (e.g. Franka makes its arms)."""
    for r in out:
        k = known.get(r["id"]) or {}
        if k.get("roles") and not r["roles"]:
            r["roles"] = list(k["roles"])
            r.setdefault("corrections", []).append({"drop": k["drop"], "date": k["date"], "roles": r["roles"]})
            if "role_unknown" in r["flags"]:
                r["flags"].remove("role_unknown")


def classify(r, known, pages, verdict):
    """Sets r["audience"], r["audience_basis"] and r["research"] (the signals seen on the vendor's own pages)."""
    pg = pages.get(r["id"]) or {}
    hits = pg.get("hits") or {}
    sig = {k: hits[k][0] for k in SIGNALS if hits.get(k)} if pg.get("status") == "ok" else {}
    k = known.get(r["id"]) or {}
    for s in k.get("signals") or []:
        sig.setdefault(s, k.get("basis"))
    r["research"] = sig or None
    if verdict.get("audience") in AUDIENCES:
        r["audience"], r["audience_basis"] = verdict["audience"], {"by": "owner", "note": verdict.get("note")}
        return
    if k.get("audience") in AUDIENCES:
        r["audience"] = k["audience"]
        r["audience_basis"] = {"by": "known", "note": k.get("basis"), "page": k.get("page"), "drop": k["drop"]}
        return
    rec = terms(" ".join(x for x in (r.get("blurb"), r.get("notes")) if x))
    if pg.get("status") == "ok":
        both = {k: sorted(set(pg.get("terms", {}).get(k, [])) | set(rec.get(k, []))) for k in [*TERMS, "competition"]}
        a, why = decide(both)
        if a:
            r["audience"] = a
            r["audience_basis"] = {"by": "page", "note": why, "page": pg.get("page"), "accessed": pg.get("accessed"),
                                   "drop": pg["drop"]}
            return
    a, why = decide(rec)
    r["audience"] = a
    r["audience_basis"] = {"by": "record", "note": why, "page": (r.get("profile") or {}).get("page")} if a else None


def adjust(r, rel):
    """Adds the audience and research-signal points to the robot-part rankings: cat_score of robot categories,
    score when a robot category is the vendor's best, a robot shop's shop_score; each with its reason."""
    if r["hidden"]:
        return
    A = rel["audience"]
    pts, why = 0, []
    if r.get("audience"):
        n = A["weight"][r["audience"]]
        if n:
            pts += n
            why.append(f"{n:+d} audience {r['audience'].replace('_', '/')} ({r['audience_basis']['by']})")
    sig = r.get("research") or {}
    s = min(A["signals_max"], sum(A["signals"].get(k, 0) for k in sig))
    if s and r.get("audience") not in ("education_competition", "hobby_maker"):
        pts += s
        why.append(f"{s:+d} research-grade signals: {', '.join(sorted(sig))}")
    robot = set(rel["research_score"]["product"])     # only robot-part rankings move; fans and extrusions keep theirs
    if not pts or not robot & set(r["cat_score"]):
        return
    if max(r["cat_score"], key=r["cat_score"].get) in robot:
        r["score"] = max(0, min(100, r["score"] + pts))
        r["why"] += why
    r["cat_score"] = {c: max(0, min(100, v + pts)) if c in robot else v for c, v in r["cat_score"].items()}
    if r.get("shop_score") is not None and r["type"] == "robot_shop":
        r["shop_score"] = max(0, min(100, r["shop_score"] + pts))
        r["shop_why"] = r["shop_why"] + why


def research_score(r, rel):
    """(0..100, why) for a vendor with a robot-part category, else (None, None): audience, research-grade
    signals, product class, maker vs reseller, evidence, minus penalties (relevance.json "research_score")."""
    W = rel["research_score"]
    prod = {c: W["product"][c] for c in r["categories"] if c in W["product"]}
    if r["hidden"] or not prod:
        return None, None
    pts, why = 0, []

    def add(n, t):
        nonlocal pts
        if n:
            pts += n
            why.append(f"{n:+d} {t}")
    a = r.get("audience")
    add(W["audience"][a or "none"], f"audience {a.replace('_', '/') if a else 'not established'}")
    sig = r.get("research") or {} if a not in ("education_competition", "hobby_maker") else {}
    add(min(W["signals_max"], sum(W["signals"].get(k, 0) for k in sig)), "research-grade: " + ", ".join(sorted(sig)))
    c = max(prod, key=prod.get)
    add(prod[c], f"product class: {c}")
    ro = r["roles"] or ["unknown"]
    n, x = max((W["role"].get(k, 0), k) for k in ro)
    add(n, x.replace("_", " "))
    ev, e, t = W["evidence"], 0, []
    if (r.get("audience_basis") or {}).get("by") == "page" or (r.get("profile") or {}).get("status") == "ok":
        e += ev["own_page_read"]; t.append("own page read")
    if r.get("libraries"):
        e += ev["in_a_parts_library"]; t.append("in a parts library")
    if len([s for s in r["spaces"] if s not in ("roles", "libraries", "profiles")]) >= 2:
        e += ev["found_by_2_searches"]; t.append("found by 2+ searches")
    add(e, "; ".join(t))
    if r["lead"]:
        add(-W["penalty"]["lead"], "unconfirmed lead")
    if "unsourced" in r["flags"]:
        add(-W["penalty"]["unsourced"], "unsourced")
    return max(0, min(100, pts)), why
