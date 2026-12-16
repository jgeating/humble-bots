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
    "research_industrial": r"research(?:ers?)?\b(?!\s*(?:and|&|,)\s*development)|universit(?:y|ies)|laborator(?:y|ies)|academic|"
                           r"industrial (?:robots?|robotics|automation|arms?|manipulators?|customers|users)|"
                           r"humanoid|quadruped|legged|collaborative robots?|\bcobots?\b|"
                           r"factory automation|aerospace|surgical|embodied (?:AI|intelligence)",
}
# What research-grade buyers look for on a product page. Case-sensitive (flags local with (?i:...)); each term
# must name the thing itself: STEP only as a file format, "academic" only with a named institution, paper or venue.
UNIS = (r"MIT(?! [Ll]icen[cs]e| [Mm]ode)|Stanford|Berkeley|Carnegie Mellon|CMU|ETH Z(?:u|ü)rich|Harvard|Caltech|Princeton|"
        r"Georgia Tech|Max Planck|EPFL|TU Delft|TU M(?:u|ü)nich|Tsinghua|Peking University|Zhejiang University|KAIST|"
        r"NYU|UCLA|Oxford|Imperial College|NASA|JPL|Fraunhofer|DLR|IIT|INRIA|Inria")
SIGNALS = {
    "ros": r"(?<![A-Za-z])ROS(?: ?2)?(?![A-Za-z])|\bros2\b|ROS-Industrial|(?i:robot operating system)",
    "sdk": r"\bSDKs?\b|(?i:\b(?:python|c\+\+|rest|matlab) API\b|API (?:reference|documentation))",
    "sim_model": r"\bURDFs?\b|\bMJCF\b|(?i:mujoco)|Isaac (?:Sim|Gym|Lab)|\bGazebo\b|\bWebots\b",
    "cad": r"STEP (?:files?|models?|format)|(?i:\.(?:step|stp)\b)|STEP ?/ ?IGE?S|IGE?S ?/ ?STEP|(?i:\b3D CAD\b)|"
           r"(?i:\bCAD (?:models?|files?|downloads?|data|drawings?)\b)",
    "datasheet": r"(?i:\bdata ?sheets?\b(?!-)|\bspec(?:ification)? sheets?\b)",
    "academic": r"(?:University of [A-Z]|Universit(?:ät|é) [A-Z]\w+|Institute of Technology)|[A-Z][a-z]+ University\b|"
                r"\b(?:" + UNIS + r")\b|arXiv|doi\.org|\b(?:ICRA|IROS|CoRL|RSS 20\d\d|Science Robotics)\b|"
                r"IEEE (?:Transactions|Robotics)|(?i:published in|cited by|citations?\b)",
}
# The subset of education terms that mark competition / school-kit vendors on their own.
COMPETITION = re.compile(r"\bFIRST\s*(?:Robotics|Tech|LEGO)|\bFRC\b|\bFTC\b|\bVEX\b|\bSTEM\b|K-12|classroom|"
                         r"robotics competition|competition robot", re.I)
# A hit in one of these sentences says nothing about the vendor's own product: privacy text, upload-your-file
# services, student contests.
REJECT = {
    "*": re.compile(r"(?i)we may collect|privacy|cookie"),
    "cad": re.compile(r"(?i)upload (?:your|a|the) CAD|whether you have|you have a|your (?:own )?(?:CAD|drawings?)"),
    "academic": re.compile(r"(?i)competition|contest|olympiad|robocon|championship|combat|fighting|booth|exhibit|"
                           r"trade (?:show|fair)|from the labs? of|founded|founders?|co-?founder|spin-?off|born in|started (?:with|in|at|as)|"
                           r"alumni|Ph\.? ?D|recogni[sz]ed by|award"),   # origin stories and praise are not research use
    "datasheet": re.compile(r"(?i)\boffers?\b|service|design process|study"),   # a design service, not a product sheet
}
GENERIC = {"Advanced", "Top", "Leading", "Local", "Many", "Other", "Partner", "Our", "Famous", "Renowned", "Domestic",
           "Major", "Key", "Several", "Various", "Open", "The", "A", "Each", "Every"}   # "<word> University", unnamed
RX = {**{k: re.compile(v, re.I) for k, v in TERMS.items()}, **{k: re.compile(v) for k, v in SIGNALS.items()}}
SENT = re.compile(r"(?<!\bpp\.)(?<!\bvol\.)(?<!\bNo\.)(?<!\bal\.)(?<!\be\.g\.)(?<!\bi\.e\.)(?<!\bvs\.)"
                  r"(?<=[.!?。！？])\s+(?![a-z0-9])|\n+")   # abbreviations and "pp. 27" do not end a sentence
CLAUSE = re.compile(r"(?<=[,;:|·•–—])\s+")


def sentence(text, a, b, most=240):
    """The whole sentence (else clause) around text[a:b], never cut mid-word; at most `most` characters."""
    w = max(0, a - 4000)                    # look back a bounded window: scans stay linear
    s0 = max([m.end() for m in SENT.finditer(text, w, a)] or [w])
    m = SENT.search(text, b)
    s1 = m.start() if m else len(text)
    if s1 - s0 > most:
        c0 = max([s0] + [m.end() for m in CLAUSE.finditer(text, s0, a)])
        m = CLAUSE.search(text, b, s1)
        s0, s1 = c0, (m.start() if m else s1)
    out = re.sub(r"\s+", " ", text[s0:s1]).strip(" |·•–—,;")
    if len(out) > most:            # one endless line: cut at word boundaries, mark the cut
        k = a - s0
        lo = max(0, k - most // 2)
        lo = out.rfind(" ", 0, lo) + 1 if lo else 0
        hi = out.find(" ", min(len(out), lo + most))
        out = ("… " if lo else "") + out[lo: hi if hi > 0 else len(out)].strip() + (" …" if hi > 0 else "")
    return out


def scan(text, page=None):
    """{term set or signal: [up to 3 {"text": sentence, "page": url}]} found in the text: the drop's evidence.
    Longer sentences first, so a menu word loses to a sentence that says something."""
    out = {}
    for k, rx in RX.items():
        hits = {}
        for m in rx.finditer(text or ""):
            t = sentence(text, m.start(), m.end())
            whole = sentence(text, m.start(), m.end(), most=2000)     # reject on the whole sentence, not the clause
            if any(x.search(whole) for x in (REJECT["*"], REJECT.get(k)) if x):
                continue
            if k == "academic" and (m.group(0).split()[0] in GENERIC
                                    or len(re.findall(r"\b[a-z]{2,}\b", t)) < 2):   # a title-case list entry
                continue
            if k in SIGNALS and (sum(ord(c) > 0x2ff for c in t) > 0.1 * len(t)      # evidence is an English sentence
                                 or re.match(r"(?:\W|…)*(?:and|or|but|with|plus|as well)\b", t)):   # not a fragment
                continue
            if len(t.split()) >= (8 if k == "academic" else 2):   # a named place in a real sentence, not a list entry
                hits.setdefault(t, {"text": t, "page": page, "term": m.group(0)})
        if hits:
            out[k] = sorted(hits.values(), key=lambda h: -min(len(h["text"]), 160))[:3]
    return out


def terms(text):
    """{audience: sorted distinct terms found} plus "competition", for decide() and for the drop."""
    t = {k: sorted({re.sub(r"\s+", " ", m.group(0).lower()) for m in RX[k].finditer(text or "")}) for k in TERMS}
    t["competition"] = sorted({re.sub(r"\s+", " ", m.group(0).lower()) for m in COMPETITION.finditer(text or "")})
    return {k: v for k, v in t.items() if v}


def decide(found):
    """(audience, sides that decided it) from terms() output. Each side counts its distinct terms (competition
    terms 1, other education terms 0.5); the biggest side wins unless the runner-up has at least half as many and
    2 or more, which makes the vendor "mixed". (None, []) when nothing points anywhere."""
    comp = set(found.get("competition", []))
    edu = set(found.get("education_competition", [])) - comp
    side = {"education_competition": len(comp) + 0.5 * len(edu),
            "hobby_maker": len(found.get("hobby_maker", [])),
            "research_industrial": len(found.get("research_industrial", []))}
    res = found.get("research_industrial", [])
    if len(res) == 1 and not STRONG.search(res[0]):    # one loose word ("research", "aerospace") decides nothing
        side["research_industrial"] = 0
    a, b = sorted(side, key=side.get, reverse=True)[:2]
    if not side[a]:
        return None, []
    if side[b] >= 2 and side[b] >= side[a] / 2:
        return "mixed", [a, b]
    return a, [a]


STRONG = re.compile(r"humanoid|quadruped|legged|collaborative robot|cobot|industrial (?:robot|manipulator|arm)|"
                    r"embodied|surgical")   # robot products: one of these alone is enough


SIDE = {"education_competition": "education or competition", "hobby_maker": "hobbyists and makers",
        "research_industrial": "research or industry"}


def note(sides, quotes, where):
    """A readable sentence: which audience the vendor's own words point to, with the sentence that shows it."""
    who = " and ".join(SIDE[x] for x in sides)
    q = "; ".join(f'"{quotes[x]}"' for x in sides if len((quotes.get(x) or "").split()) >= 5)
    return f"{where} speaks to {who}: {q}" if q else None     # a quote under five words tells a reader nothing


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


ROBOT = set(json.loads((HERE / "relevance.json").read_text())["research_score"]["product"])


def classify(r, known, pages, verdict):
    """Sets r["audience"], r["audience_basis"] and r["research"] = {signal: {text, page, by}}; strongest source wins
    per signal and for the audience: owner, then known facts, then the vendor's own pages, then the record."""
    if not ROBOT & set(r["categories"]):     # audience is a robot-supplier question: extruders, fans, catalogues stay null
        r["audience"] = r["audience_basis"] = r["research"] = None
        return
    pg = pages.get(r["id"]) or {}
    hits = (pg.get("hits") or {}) if pg.get("status") == "ok" else {}
    k = known.get(r["id"]) or {}
    sig = {s: {"text": hits[s][0]["text"], "page": hits[s][0]["page"], "by": "page"} for s in SIGNALS if hits.get(s)}
    for s, t in (k.get("signals") or {}).items():
        sig[s] = {"text": t, "page": k.get("page"), "by": "known"}
    for s, t in (verdict.get("research") or {}).items():
        if s in SIGNALS:
            sig[s] = {"text": t, "page": None, "by": "owner"}
    r["research"] = {s: sig[s] for s in sorted(sig)} or None
    if verdict.get("audience") in AUDIENCES:
        r["audience"], r["audience_basis"] = verdict["audience"], {"by": "owner", "note": verdict.get("note")}
        return
    if k.get("audience") in AUDIENCES:
        r["audience"] = k["audience"]
        r["audience_basis"] = {"by": "known", "note": k.get("basis"), "page": k.get("page"), "drop": k["drop"]}
        return
    rtext = ". ".join(x for x in (r.get("blurb"), r.get("notes")) if x).replace(" | ", ". ")
    rec = terms(rtext)
    if pg.get("status") == "ok":
        both = {x: sorted(set(pg.get("terms", {}).get(x, [])) | set(rec.get(x, []))) for x in [*TERMS, "competition"]}
        a, sides = decide(both)
        if a:
            quotes = {x: hits[x][0]["text"] for x in sides if hits.get(x)}
            r["audience"] = a
            r["audience_basis"] = {"by": "page", "note": note(sides, quotes, "Its own site"), "page": pg.get("page"),
                                   "accessed": pg.get("accessed"), "drop": pg["drop"],
                                   "terms": {x: both[x] for x in sides}}
            return
    a, sides = decide(rec)
    r["audience"] = a
    r["audience_basis"] = None
    if a:
        quotes = {}
        for x in sides:
            m = RX[x].search(rtext)
            if m:
                quotes[x] = sentence(rtext, *m.span())
        r["audience_basis"] = {"by": "record", "note": note(sides, quotes, "Its profile"),
                               "page": (r.get("profile") or {}).get("page"), "terms": {x: rec.get(x) for x in sides}}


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
