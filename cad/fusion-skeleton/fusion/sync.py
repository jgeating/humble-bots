"""Agent-run sync and export (SPEC.md decision 8). No user-facing button: the agent runs this when it needs to.

    python3 fusion/sync.py push   examples/arm3.yaml --map fusion_map.yaml [--dry-run]
    python3 fusion/sync.py export examples/arm3.yaml --map fusion_map.yaml --out exports/

fusion_map.yaml names the Fusion documents (lineage URNs) for each design level (decision 5):
    master: urn:...                                   # parameters-only design (decision 6)
    top:    {skeleton: urn:..., assembly: urn:...}
    links:  {L1: {skeleton: urn:..., assembly: urn:...}, ...}
    actuators: {ACT50: {skeleton: urn:..., assembly: urn:...}}
    human_links: [L2]                                 # owned by the human: exported, never written (decision 7)
push:   1. master parameters through the three-way plan (hand edits are flagged, never overwritten);
        2. frame triads into every skeleton design the agent owns;
        3. placements: each link assembly in the top assembly at its global frame; in each link assembly the
           actuator holder components "<J>_act" at their actuator frames (the preview one hidden, decision 10).
export: per link assembly STEP, STL (mm), massprops.json, and the skeleton's frames read back.
State: sync_state.json beside the YAML records what was last pushed (commit it with the YAML).
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from skeleton import frames as F  # noqa: E402
from skeleton import load, sync_plan  # noqa: E402


def _state_path(yaml_path: str) -> Path:
    return Path(yaml_path).with_name("sync_state.json")


def push(sk, fmap: dict, bridge, state_file: Path, dry_run: bool = False, log=print) -> dict:
    pushed = json.loads(state_file.read_text()) if state_file.exists() else {}
    bridge.call("open_document", urn=fmap["master"])
    current = {k: v["value"] for k, v in bridge.call("get_params", include_model_favorites=False).items()}
    acts = sync_plan.plan(F.params(sk), pushed, current)
    for a in acts:
        if a.kind != "noop":
            log(a.line())
    todo = sync_plan.writes(acts)
    conflicts = [a.name for a in acts if a.kind == "conflict"]
    if dry_run:
        return {"would_write": todo, "conflicts": conflicts}
    if todo:
        bridge.call("set_params", values={k: list(v) for k, v in todo.items()})
        bridge.call("save", description=f"fusion-skeleton: {len(todo)} master parameters")
    state_file.write_text(json.dumps(sync_plan.new_state(pushed, acts), indent=1, sort_keys=True) + "\n")
    human = set(fmap.get("human_links", []))
    links = fmap.get("links") or {}
    skel_jobs = [("top", (fmap.get("top") or {}).get("skeleton"), [f.as_dict() for f in F.top_frames(sk)])]
    skel_jobs += [(lk, d.get("skeleton"), [f.as_dict() for f in F.link_frames(sk, lk)])
                  for lk, d in links.items() if lk not in human]
    skel_jobs += [(t, d.get("skeleton"), [f.as_dict() for f in F.actuator_frames(sk, t)])
                  for t, d in (fmap.get("actuators") or {}).items()]
    asm_jobs = [("top", (fmap.get("top") or {}).get("assembly"), placements_top(sk))]
    asm_jobs += [(lk, d.get("assembly"), placements_link(sk, lk)) for lk, d in links.items() if lk not in human]
    written, placed = {}, {}
    for out, op, jobs in ((written, "write_frames", skel_jobs), (placed, "place_occurrences", asm_jobs)):
        for name, urn, items in jobs:
            if not urn or not items:
                continue
            bridge.call("open_document", urn=urn)
            if op == "place_occurrences":
                bridge.call("update_references")
            out[name] = bridge.call(op, **({"frames": items} if op == "write_frames" else {"placements": items}))
            bridge.call("save", description=f"fusion-skeleton: {op} from YAML")
            bridge.call("close")
    return {"written": todo, "conflicts": conflicts, "frames": written, "placed": placed}


def placements_top(sk) -> list:
    g = F.global_frames(sk)
    out = []
    for lk in sk.links:
        xyz, rpy = F.se3.xyz_rpy(g[lk])
        out.append({"component": lk, "xyz": list(xyz), "rpy": list(rpy)})
    return out


def placements_link(sk, lk: str) -> list:
    out = []
    for f in F.link_frames(sk, lk):
        if f.role == "actuator":
            xyz, rpy = F.se3.xyz_rpy(f.T)
            out.append({"component": f.name, "xyz": list(xyz), "rpy": list(rpy), "visible": not f.preview})
    return out


def export(sk, fmap: dict, bridge, out: Path) -> dict:
    res = {}
    for lk, dd in (fmap.get("links") or {}).items():
        urn, skel = dd.get("assembly"), dd.get("skeleton")
        d = out / lk
        d.mkdir(parents=True, exist_ok=True)
        bridge.call("open_document", urn=urn)
        bridge.call("export_step", path=str((d / f"{lk}.step").resolve()))
        bridge.call("export_stl", path=str((d / f"{lk}.stl").resolve()))
        mp = bridge.call("mass_properties")
        (d / "massprops.json").write_text(json.dumps(mp, indent=1) + "\n")
        bridge.call("close")
        fr = []
        if skel:
            bridge.call("open_document", urn=skel)
            fr = bridge.call("read_frames")
            bridge.call("close")
        (d / "frames.json").write_text(json.dumps(fr, indent=1) + "\n")
        res[lk] = {"bodies": len(mp["bodies"]), "frames": len(fr)}
    return res


def main(argv=None) -> int:
    from client import Bridge
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["push", "export"])
    ap.add_argument("yaml")
    ap.add_argument("--map", required=True)
    ap.add_argument("--out", default="exports")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)
    sk, fmap, b = load(a.yaml), yaml.safe_load(Path(a.map).read_text()), Bridge()
    if a.cmd == "push":
        r = push(sk, fmap, b, _state_path(a.yaml), a.dry_run)
        print(json.dumps({k: v for k, v in r.items() if k not in ("frames", "placed")}, indent=1))
        return 1 if r["conflicts"] else 0
    print(json.dumps(export(sk, fmap, b, Path(a.out)), indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
