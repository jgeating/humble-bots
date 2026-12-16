"""Re-CAD a profile from the maker's drawing: a small JSON sketch -> exact section loops, checks, a stamp the build trusts.

    python3 recad.py ../recad/<id>.json            # compile + check, write the "compiled" block back into the file
    python3 recad.py ../recad/<id>.json --dry      # compile + check, print only
    python3 recad.py --all                         # every file in ../recad/

Run with the geometry venv (shapely): `$(git rev-parse --path-format=absolute --git-common-dir)/../.venv-cad/bin/python3`
from the private checkout, or any Python with shapely >= 2. The site build itself never needs shapely: it reads only the
compiled loops, and refuses them when the sketch changed since they were compiled (hash).

The sketch is data, never code (other agents write these files). Format and rules: ../prompts/recad_brief.md.
  params   {"W": [48.2, "dim"], "t": [2.4, "scaled"], ...}   value + where it came from:
           dim (printed on the drawing) | table (the maker's size table) | scaled (measured off the drawing at its
           px/mm) | std (a standard, e.g. ISO 15552 pitch) | derived (from other params, give the expression)
  sketch   ordered list of {"add"|"cut": shape, "sym": "x"|"y"|"xy"|"rot2"|"rot4", "rotate": deg}
           shapes: {"rect": [cx, cy, w, h], "r": corner_r} | {"circle": [cx, cy, d]} | {"slot": [x1, y1, x2, y2, w]}
                   | {"poly": [[x, y], ...]};  every number may be an expression of params ("W/2 - t", "sqrt(2)*B/2")
  fillet   {"convex": r, "concave": r}  rounds every outward corner / every root and cavity corner of the result
"""
import ast
import glob
import json
import math
import os
import sys

from shapely import affinity
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.dirname(HERE)
sys.path.insert(0, LIB)
from recad_io import sketch_hash  # noqa: E402  one stamp for this tool and the build
SEG = 32            # segments per quarter circle (sagitta < 0.0005 x r)
SIMPLIFY_MM = 0.004
SRC_KINDS = {"dim", "table", "scaled", "std", "derived"}
DENSITY = {"6061": 2.70, "6063": 2.69, "6060": 2.69, "6082": 2.70, "6005": 2.70}
MASS_TOL = 0.03
FUNCS = {"sqrt": math.sqrt, "sin": lambda d: math.sin(math.radians(d)), "cos": lambda d: math.cos(math.radians(d)),
         "tan": lambda d: math.tan(math.radians(d)), "asin": lambda v: math.degrees(math.asin(v)),
         "acos": lambda v: math.degrees(math.acos(v)), "atan2": lambda y, x: math.degrees(math.atan2(y, x)),
         "min": min, "max": max, "abs": abs, "pi": math.pi}


def ev(x, P):
    """Number, or an arithmetic expression over params (no attribute access, no calls but FUNCS). Degrees for trig."""
    if isinstance(x, (int, float)):
        return float(x)
    def go(n):
        if isinstance(n, ast.Expression):
            return go(n.body)
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)):
            return float(n.value)
        if isinstance(n, ast.Name):
            if n.id in P:
                return P[n.id]
            if n.id == "pi":
                return math.pi
            raise ValueError(f"unknown name {n.id!r} in {x!r}")
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)):
            return -go(n.operand) if isinstance(n.op, ast.USub) else go(n.operand)
        if isinstance(n, ast.BinOp):
            a, b = go(n.left), go(n.right)
            ops = {ast.Add: a + b, ast.Sub: a - b, ast.Mult: a * b, ast.Div: a / b if b else math.nan}
            if isinstance(n.op, ast.Pow):
                return a ** b
            return ops[type(n.op)]
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in FUNCS:
            return float(FUNCS[n.func.id](*[go(a) for a in n.args]))
        raise ValueError(f"not allowed in an expression: {ast.dump(n)[:60]}")
    return go(ast.parse(str(x), mode="eval"))


def params(spec):
    P, bad = {}, []
    for k, v in spec.items():
        val, src = (v[0], v[1]) if isinstance(v, list) else (v, None)
        if src not in SRC_KINDS:
            bad.append(f"param {k}: source {src!r} is not one of {sorted(SRC_KINDS)}")
        P[k] = ev(val, P)          # params may use earlier params (derived)
    return P, bad


def shape(s, P):
    e = lambda v: ev(v, P)
    if "rect" in s:
        cx, cy, w, h = map(e, s["rect"])
        g = box(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
        r = e(s.get("r", 0))
        return g.buffer(-r, quad_segs=SEG, join_style="round").buffer(r, quad_segs=SEG, join_style="round") if r > 0 else g
    if "circle" in s:
        cx, cy, d = map(e, s["circle"])
        return Point(cx, cy).buffer(d / 2, quad_segs=SEG)
    if "slot" in s:
        x1, y1, x2, y2, w = map(e, s["slot"])
        return LineString([(x1, y1), (x2, y2)]).buffer(w / 2, quad_segs=SEG, cap_style="round")
    if "poly" in s:
        return Polygon([(e(x), e(y)) for x, y in s["poly"]]).buffer(0)
    raise ValueError(f"unknown shape {list(s)}")


def copies(g, sym):
    out = [g]
    if sym in ("x", "xy"):
        out += [affinity.scale(c, 1, -1, origin=(0, 0)) for c in out]
    if sym in ("y", "xy"):
        out += [affinity.scale(c, -1, 1, origin=(0, 0)) for c in out]
    if sym in ("rot2", "rot4"):
        n = 2 if sym == "rot2" else 4
        out = [affinity.rotate(g, k * 360 / n, origin=(0, 0)) for k in range(n)]
    return unary_union(out)


def build(doc):
    P, bad = params(doc.get("params", {}))
    g = None
    for i, step in enumerate(doc["sketch"]):
        op = "add" if "add" in step else "cut" if "cut" in step else None
        if op is None:
            raise ValueError(f"sketch step {i}: needs 'add' or 'cut'")
        s = shape(step[op], P)
        if step.get("rotate"):
            s = affinity.rotate(s, ev(step["rotate"], P), origin=(0, 0))
        s = copies(s, step.get("sym"))
        g = s if g is None else (g.union(s) if op == "add" else g.difference(s))
    f = doc.get("fillet") or {}
    if f.get("convex"):
        r = ev(f["convex"], P)
        g = g.buffer(-r, quad_segs=SEG).buffer(r, quad_segs=SEG)
    if f.get("concave"):
        r = ev(f["concave"], P)
        g = g.buffer(r, quad_segs=SEG).buffer(-r, quad_segs=SEG)
    if g.geom_type == "MultiPolygon":
        parts = sorted(g.geoms, key=lambda p: -p.area)
        if parts[1].area > 1e-3 * parts[0].area:
            bad.append(f"section falls apart into {len(parts)} pieces (check cuts)")
        g = parts[0]
    return g.simplify(SIMPLIFY_MM), P, bad


def _loop(ring, ccw):
    pts = list(ring.coords)[:-1]
    if (Polygon(pts).exterior.is_ccw) != ccw:
        pts.reverse()
    return [[round(x, 4), round(y, 4)] for x, y in pts]


def _as_circle(ring):
    c = Polygon(ring).centroid
    d = [math.hypot(x - c.x, y - c.y) for x, y in ring.coords]
    if len(d) > 24 and max(d) - min(d) < 0.003:
        r = max(d)   # buffer vertices sit on the true circle
        return {"circle": [round(c.x, 4), round(c.y, 4), round(2 * r, 4)]}
    return None


def loops(g):
    """Section format of section.py: outer CCW, holes as loops (or {"circle"} when the hole is a circle)."""
    outer = _loop(g.exterior, True)
    holes = [_as_circle(h) or _loop(h, False) for h in g.interiors]
    return outer, holes


def bore_wall(g, P):
    """Thinnest wall around the main bore: least distance from the bore's edge to any other edge (outside or cavity)."""
    if "bore" not in P:
        return None
    ints = list(g.interiors)
    a0 = math.pi * P["bore"] ** 2 / 4
    ins = [i for i, h in enumerate(ints) if abs(Polygon(h).area - a0) < 0.02 * a0 and Polygon(h).centroid.distance(Point(0, 0)) < 0.5]
    if not ins:
        return None
    bore = LineString(ints[ins[0]].coords)
    others = [LineString(g.exterior.coords)] + [LineString(h.coords) for i, h in enumerate(ints) if i != ins[0]]
    return round(min(bore.distance(o) for o in others), 3)


def record(rid):
    rows = json.load(open(os.path.join(LIB, "data", "extrusions.json")))["profiles"]
    by = {i: r for r in rows for i in [r["id"]] + r.get("ids", [])}
    return by.get(rid), by


def checks(doc, g, P):
    r, by = record(doc["id"])
    out, bad = {}, []
    if r is None:
        return {"record": "not in data/extrusions.json"}, [f"no record with id {doc['id']}"]
    x0, y0, x1, y1 = g.bounds
    W, H = r.get("outer_w_mm"), r.get("outer_h_mm") or r.get("outer_w_mm")
    out["envelope"] = f"{x1 - x0:.2f} x {y1 - y0:.2f} vs record {W} x {H}"
    if not W or abs(x1 - x0 - W) > 0.05 or abs(y1 - y0 - H) > 0.05:
        bad.append("envelope: " + out["envelope"])
    rho = DENSITY.get(str(r.get("alloy") or "")[:4], 2.70)
    out["area_mm2"] = round(g.area, 2)
    out["mass_kg_m"] = round(g.area * rho / 1000, 3)
    pub = r.get("mass_kg_m")
    if pub:
        d = out["mass_kg_m"] / pub - 1
        out["mass_vs_published"] = f"{d:+.1%} (published {pub:g} kg/m)"
        if abs(d) > MASS_TOL:
            bad.append("mass: " + out["mass_vs_published"])
    ref = doc.get("reference")   # same die from another maker that publishes kg/m (weaker: says nothing if dies differ)
    if ref and by.get(ref.get("id"), {}).get("mass_kg_m"):
        m = by[ref["id"]]["mass_kg_m"]
        out["mass_vs_reference"] = f"{out['mass_kg_m'] / m - 1:+.1%} ({ref['id']}: {m:g} kg/m)"
    w = bore_wall(g, P)
    if w is not None:
        out["min_bore_wall_mm"] = w
        if r.get("wall_mm") and w < r["wall_mm"] - 0.05:
            bad.append(f"wall: thinnest {w} mm < published {r['wall_mm']} mm")
    return out, bad


def compile_doc(doc):
    for k in ("id", "maker", "source", "by", "params", "sketch"):
        if not doc.get(k):
            raise ValueError(f"missing {k}")
    if not doc["source"].get("url"):
        raise ValueError("source.url missing: cite the maker's drawing")
    g, P, bad = build(doc)
    res, bad2 = checks(doc, g, P)
    outer, holes = loops(g)
    x0, y0 = g.bounds[:2]
    outer = [[round(x - x0, 4), round(y - y0, 4)] for x, y in outer]   # section.py origin: lower-left of the envelope
    shift = lambda h: {"circle": [round(h["circle"][0] - x0, 4), round(h["circle"][1] - y0, 4), h["circle"][2]]} \
        if isinstance(h, dict) else [[round(x - x0, 4), round(y - y0, 4)] for x, y in h]
    overlay = (doc.get("compiled") or {}).get("checks", {}).get("overlay")
    if overlay and overlay.get("hash") == sketch_hash(doc):
        res["overlay"] = overlay     # kept only while the sketch is unchanged
    return {"hash": sketch_hash(doc), "outer": outer, "holes": [shift(h) for h in holes], "checks": res,
            "problems": bad + bad2}


def main(argv):
    files = sorted(glob.glob(os.path.join(LIB, "recad", "*.json"))) if "--all" in argv else [a for a in argv if a.endswith(".json")]
    rc = 0
    for f in files:
        doc = json.load(open(f))
        try:
            c = compile_doc(doc)
        except Exception as e:  # report and go on to the next file
            print(f"{os.path.basename(f)}: ERROR {e}")
            rc = 1
            continue
        print(f"{doc['id']}: {json.dumps(c['checks'])}" + (f"\n  PROBLEMS: {c['problems']}" if c["problems"] else ""))
        rc |= bool(c["problems"])
        if "--dry" not in argv:
            doc["compiled"] = c
            json.dump(doc, open(f, "w"), indent=1)
            open(f, "a").write("\n")
    return rc


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
