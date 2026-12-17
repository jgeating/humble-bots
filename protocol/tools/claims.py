#!/usr/bin/env python3
"""Claims register tool (protocol §4, claims/SCHEMA.md).

  claims.py validate <project>        check schema and tier rules
  claims.py render <project>          write claims/<project>.md from claims/<project>.yaml
  claims.py stats                     per-author tier counts and refutations across all projects
  claims.py import-md <md> <project> <author-agent> <author-model>   one-off import of a legacy CLAIMS.md table

Run with the main checkout's .venv-cad/bin/python3 (needs PyYAML).
"""
from __future__ import annotations

import datetime as dt
import hashlib
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML missing: run with .venv-cad/bin/python3")

from _root import COMMS, REL, ROOT  # noqa: E402  (the repo you run in)
CLAIMS = COMMS / "claims"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from gitview import WorkDir  # noqa: E402

AGENTS = {"claude", "gemini", "chatgpt"}
TIERS = {"T0", "T1", "T2", "T3", "T4", "T5"}
STATUSES = {"active", "refuted", "superseded", "pending"}
INPUT_OK = {"T0", "T1", "T2", "T3"}
# Which tiers each source class may hold (decision 0002, R5). Lower tiers are always allowed; these block inflation.
SOURCE_TIERS = {
    "measured": {"T0", "T4", "T5"},          # T0 only on owned hardware with a hashed raw file
    "standard": {"T1", "T4", "T5"},
    "paper": {"T1", "T4", "T5"},
    "datasheet": {"T1", "T4", "T5"},         # T1 needs corroboration (TIERS.md)
    "user": {"T1", "T4", "T5"},
    "model": {"T1", "T2", "T3", "T4", "T5"},  # T1 only for a closed-form derivation in knowledge/
}
SOURCE_CLASSES = set(SOURCE_TIERS)
URL_RE = re.compile(r"https?://[^\s,;)`'\"]+")
PCT = re.compile(r"^\s*[-+]?(\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)\s*%?\s*$")


def load(project: str) -> dict:
    path = CLAIMS / f"{project}.yaml"
    if not path.exists():
        sys.exit(f"no register: {path}")
    return parse(path.read_text())


def parse(text: str) -> dict:
    data = yaml.safe_load(text) or {}
    data.setdefault("claims", [])
    return data


def ev_path(e) -> str | None:
    """Repo path of an evidence entry: a dict's `path`, or a string's first token when it is not a URL."""
    p = e.get("path") if isinstance(e, dict) else (str(e).split()[0] if str(e).strip() else None)
    return None if not p or p.startswith(("http://", "https://")) else p.strip("`")


def _num(x) -> float | None:
    """A residual or tolerance as a fraction: "1 %" -> 0.01, bare 0.02 -> 0.02, so mixed forms compare."""
    m = PCT.match(str(x)) if x is not None else None
    if not m:
        return None
    return float(m.group(1)) / (100.0 if "%" in str(x) else 1.0)


def _cycles(by_id: dict) -> list[list[str]]:
    seen, stack, out = set(), [], []

    def visit(n: str) -> None:
        if n in stack:
            out.append(stack[stack.index(n):] + [n])
            return
        if n in seen or n not in by_id:
            return
        seen.add(n)
        stack.append(n)
        for d in by_id[n].get("depends_on") or []:
            visit(d)
        stack.pop()

    for n in by_id:
        visit(n)
    return out


def _check_replication(cid: str, c: dict, author, tier: str, files) -> list[str]:
    errs = []
    ok = []
    for v in c.get("verifications") or []:
        why = []
        if v.get("agent") not in AGENTS:
            why.append(f"agent {v.get('agent')!r} is not a known agent")
        elif v.get("agent") == author:
            why.append("same agent as the author")
        if v.get("blind") is not True:
            why.append("not blind")
        if v.get("residual") in (None, ""):
            why.append("no residual")
        tol = v.get("tolerance", c.get("tolerance"))
        if tol in (None, ""):
            why.append("no tolerance")
        elif _num(v.get("residual")) is not None and _num(tol) is not None and abs(_num(v.get("residual"))) > _num(tol):
            why.append(f"residual {v.get('residual')} exceeds tolerance {tol}")
        p = ev_path(v.get("evidence")) if v.get("evidence") else None
        if not p or not files.exists(p):
            why.append(f"evidence {v.get('evidence')!r} missing")
        if tier == "T2" and not (v.get("method_class") and c.get("method_class") and v["method_class"] != c["method_class"]):
            why.append("method_class not set on both or not different")
        if "fea" in (c.get("method_class"), v.get("method_class")) and not (c.get("gci") or v.get("gci")):
            why.append("FEA without a GCI (protocol §5.6)")
        (errs if why else ok).append(why or v)
    if not ok:
        detail = "; ".join(", ".join(w) for w in errs) or "no verifications"
        return [f"{cid}: {tier} needs a blind verification by a different named agent with residual, tolerance and evidence ({detail})"]
    return []


def validate(project: str, files=None, text: str | None = None) -> list[str]:
    """Rules in claims/SCHEMA.md. `files` (gitview.Tree or WorkDir) is where evidence paths must exist."""
    data = parse(text) if text is not None else load(project)
    files = files or WorkDir(ROOT)
    errors: list[str] = []
    by_id = {}
    for c in data["claims"]:
        cid = c.get("id")
        if not cid:
            errors.append("claim without id")
            continue
        if cid in by_id:
            errors.append(f"{cid}: duplicate id")
        by_id[cid] = c
    for cid, c in by_id.items():
        tier, status, sc = c.get("tier"), c.get("status"), c.get("source_class")
        if tier not in TIERS:
            errors.append(f"{cid}: bad tier {tier}")
        if status not in STATUSES:
            errors.append(f"{cid}: bad status {status}")
        if sc not in SOURCE_CLASSES:
            errors.append(f"{cid}: bad source_class {sc}")
        elif tier in TIERS and tier not in SOURCE_TIERS[sc]:
            errors.append(f"{cid}: source_class {sc} may not be {tier} (allowed {sorted(SOURCE_TIERS[sc])})")
        author = (c.get("author") or {}).get("agent")
        if author not in AGENTS | {"human"}:
            errors.append(f"{cid}: author.agent {author!r} is not a known agent")
        for v in c.get("verifications") or []:
            if v.get("agent") not in AGENTS | {"human"}:
                errors.append(f"{cid}: verification by unknown agent {v.get('agent')!r}")
        evidence = c.get("evidence") or []
        if not evidence:
            errors.append(f"{cid}: no evidence")
        if tier in {"T2", "T3"}:
            errors += _check_replication(cid, c, author, tier, files)
        if tier == "T0":
            hashed = [e for e in evidence if isinstance(e, dict) and e.get("sha256")]
            if not hashed:
                errors.append(f"{cid}: T0 needs evidence entries {{path, sha256}} for the raw files")
            for e in evidence:
                p = ev_path(e)
                if not p or not files.exists(p):
                    errors.append(f"{cid}: T0 evidence {e!r} does not exist in the tree")
                elif isinstance(e, dict) and e.get("sha256"):
                    if hashlib.sha256(files.read_bytes(p)).hexdigest() != e["sha256"]:
                        errors.append(f"{cid}: T0 evidence {p} sha256 mismatch")
        if tier == "T1" and sc == "datasheet":
            urls = {u.rstrip(".,") for e in evidence for u in URL_RE.findall(str(e))}
            if not c.get("corroboration") and len(urls) < 2:
                errors.append(f"{cid}: T1 datasheet needs a `corroboration` entry or two distinct source URLs (TIERS.md); has {len(urls)}")
        if tier == "T1" and sc == "model" and not any((ev_path(e) or "").startswith("knowledge/") and files.exists(ev_path(e)) for e in evidence):
            errors.append(f"{cid}: T1 model claim needs a closed-form derivation under knowledge/ in evidence")
        if status == "refuted" and not c.get("refuted_by"):
            errors.append(f"{cid}: refuted without refuted_by")
        for dep in c.get("depends_on") or []:
            d = by_id.get(dep)
            if d is None:
                errors.append(f"{cid}: depends_on unknown {dep}")
            elif d.get("tier") not in INPUT_OK:
                errors.append(f"{cid}: input {dep} is {d.get('tier')} (only T0-T3 may be inputs, whatever the source_class)")
            elif d.get("status") != "active":
                errors.append(f"{cid}: input {dep} is {d.get('status')}")
    for cyc in _cycles(by_id):
        errors.append(f"dependency cycle: {' -> '.join(cyc)}")
    return errors


def render(project: str) -> Path:
    data = load(project)
    out = CLAIMS / f"{project}.md"
    lines = [
        f"# claims/{project}.md — rendered from `{project}.yaml` by `protocol/tools/claims.py render` on {dt.date.today()}",
        "",
        "Do not edit this file; edit the YAML. Tiers: `protocol/TIERS.md`. Only T0–T3 may be inputs to other claims.",
        "",
        "| ID | Quantity | Value | Tier | Status | Author | Verified by | Evidence |",
        "|---|---|---|---|---|---|---|---|",
    ]
    for c in data["claims"]:
        vers = ", ".join(f"{v.get('agent')}:{v.get('role', 'check')}{' (blind)' if v.get('blind') else ''}" for v in c.get("verifications") or []) or "—"
        ev = "; ".join(f"`{e}`" for e in c.get("evidence") or [])
        val = f"{c.get('value', '')} {c.get('unit') or ''}".strip().replace("|", "\\|")
        q = str(c.get("quantity", "")).replace("|", "\\|")
        cond = f" *({c['conditions']})*" if c.get("conditions") else ""
        lines.append(f"| {c['id']} | {q}{cond} | {val} | {c.get('tier')} | {c.get('status')} | {(c.get('author') or {}).get('agent')} | {vers} | {ev} |")
    counts = Counter((c.get("tier"), c.get("status")) for c in data["claims"])
    lines += ["", "## Counts", "", "| Tier | active | refuted | superseded | pending |", "|---|---|---|---|---|"]
    for t in sorted(TIERS):
        lines.append(f"| {t} | " + " | ".join(str(counts.get((t, s), 0)) for s in ("active", "refuted", "superseded", "pending")) + " |")
    out.write_text("\n".join(lines) + "\n")
    return out


def stats() -> None:
    tiers = defaultdict(Counter)
    refuted = Counter()
    for path in CLAIMS.glob("*.yaml"):
        for c in (yaml.safe_load(path.read_text()) or {}).get("claims", []):
            a = (c.get("author") or {}).get("agent", "?")
            tiers[a][c.get("tier")] += 1
            if c.get("status") == "refuted":
                refuted[a] += 1
    for a, cnt in sorted(tiers.items()):
        total = sum(cnt.values())
        print(f"{a}: {total} claims, refuted {refuted[a]} ({100 * refuted[a] / total:.0f} %), " + ", ".join(f"{t} {cnt[t]}" for t in sorted(TIERS) if cnt[t]))


# ---- legacy import -------------------------------------------------------------------------------------------
LEGACY_MAP = {"VERIFIED": "T4", "SOURCED": "T4", "PROVISIONAL": "T5", "UNVERIFIED": "T5", "REFUTED": "T5"}


def _split_row(line: str) -> list[str]:
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    return cells


def import_md(md: Path, project: str, agent: str, model: str) -> Path:
    claims = []
    section = None
    for line in md.read_text().splitlines():
        if line.startswith("## "):
            section = line[3:].strip()
            continue
        if not line.startswith("|") or set(line.replace("|", "").strip()) <= {"-", " ", ":"}:
            continue
        cells = _split_row(line)
        if len(cells) < 5 or cells[0] in {"ID", ""}:
            continue
        cid, quantity, value, status_raw, evidence = cells[0], cells[1], cells[2], cells[3], cells[4]
        date = cells[5] if len(cells) > 5 and cells[5] else "2026-11-08"
        status_word = status_raw.split()[0].strip("*").upper() if status_raw else "UNVERIFIED"
        tier = LEGACY_MAP.get(status_word, "T5")
        conditions = status_raw[len(status_word):].strip(" ()") or None
        urls = URL_RE.findall(evidence)
        source_class = "datasheet" if urls else ("user" if evidence.lower().startswith("user") else "model")
        # No automatic T1: a URL is one source. TIERS.md needs corroboration, attached by hand with evidence (R6).
        if cid.startswith("Q-"):
            source_class = "model"
            tier = "T5"
        vers = []
        if status_word == "VERIFIED":
            vers.append({"agent": agent, "role": "critic", "method": "see evidence", "date": date, "evidence": "projects/<project>/gates/", "blind": True})
        claim = {
            "id": cid,
            "quantity": quantity,
            "value": value,
            "unit": None,
            "tier": tier,
            "status": "refuted" if status_word == "REFUTED" else "active",
            "source_class": source_class,
            "author": {"agent": agent, "model": model},
            "verifications": vers,
            "evidence": [evidence] + urls if evidence else ["(none recorded)"],
            "depends_on": [],
            "conditions": conditions,
            "created": date,
            "updated": date,
            "history": [{"date": "2026-11-08", "tier": tier, "status": "refuted" if status_word == "REFUTED" else "active", "by": agent,
                         "note": f"imported from legacy CLAIMS.md status {status_raw} (section: {section})"}],
            "notes": f"legacy section: {section}" if section else None,
        }
        if status_word == "REFUTED":
            claim["refuted_by"] = {"agent": agent, "date": date, "note": conditions or "see legacy register"}
        claims.append(claim)
    out = CLAIMS / f"{project}.yaml"
    header = f"# claims/{project}.yaml — authority. Rendered view: {project}.md. Imported from the legacy CLAIMS.md on 2026-11-08; tiers per protocol/TIERS.md mapping.\n"
    out.write_text(header + yaml.safe_dump({"project": project, "claims": claims}, sort_keys=False, allow_unicode=True, width=200))
    return out


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    cmd = argv[1]
    if cmd == "validate":
        errs = validate(argv[2])
        for e in errs:
            print("ERROR", e)
        print("claims OK" if not errs else f"{len(errs)} error(s)")
        return 1 if errs else 0
    if cmd == "render":
        print("wrote", render(argv[2]))
        return 0
    if cmd == "stats":
        stats()
        return 0
    if cmd == "import-md":
        print("wrote", import_md(Path(argv[2]), argv[3], argv[4], argv[5]))
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
