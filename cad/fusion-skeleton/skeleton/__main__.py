"""python -m skeleton <command> <skeleton.yaml> [...]

  check    validate the YAML; print the chain and global joint frames
  frames   every design's frame set as JSON (top, each link, each actuator type)
  params   master parameters as JSON {name: [value, unit]}
  plan     sync plan: --pushed sync_state.json --current fusion_params.json
  urdf     write URDF: --mass-dir exports/ (reads <dir>/<Lk>/massprops.json) --out robot.urdf
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from . import frames as F
from . import se3, sync_plan, urdf
from .massprops import read_export
from .model import SkeletonError, load


def _frames_json(sk) -> dict:
    return {"top": [f.as_dict() for f in F.top_frames(sk)],
            "links": {lk: {"frames": [f.as_dict() for f in F.link_frames(sk, lk)],
                           "expressions": F.frame_expressions(sk, lk)} for lk in sk.links},
            "actuators": {t: [f.as_dict() for f in F.actuator_frames(sk, t)] for t in sk.actuators}}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(prog="python -m skeleton", description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["check", "frames", "params", "plan", "urdf"])
    ap.add_argument("yaml")
    ap.add_argument("--pushed")
    ap.add_argument("--current")
    ap.add_argument("--mass-dir")
    ap.add_argument("--out")
    a = ap.parse_args(argv)
    try:
        sk = load(a.yaml)
    except SkeletonError as e:
        print(f"INVALID {a.yaml}\n{e}", file=sys.stderr)
        return 2
    if a.cmd == "check":
        g = F.global_frames(sk)
        print(f"OK {sk.name} ({sk.status}): {len(sk.links)} links, {len(sk.joints)} joints, root {sk.root}")
        for jid in sk.chain_order():
            j = sk.joints[jid]
            xyz, rpy = se3.xyz_rpy(g[jid])
            act = f"  {j.actuator.type} in {j.housing_link}" if j.actuator else ""
            print(f"  {jid} {j.type:10s} {j.parent}->{j.child}  global xyz {xyz} mm  rpy {rpy} deg{act}")
    elif a.cmd == "frames":
        print(json.dumps(_frames_json(sk), indent=1))
    elif a.cmd == "params":
        print(json.dumps(F.params(sk), indent=1))
    elif a.cmd == "plan":
        pushed = json.loads(Path(a.pushed).read_text()) if a.pushed and Path(a.pushed).exists() else {}
        current = json.loads(Path(a.current).read_text()) if a.current else {}
        acts = sync_plan.plan(F.params(sk), pushed, current)
        for x in acts:
            if x.kind != "noop":
                print(x.line())
        n = sum(x.kind == "conflict" for x in acts)
        print(f"{len(sync_plan.writes(acts))} to write, {n} conflicts (hand edits in Fusion, not overwritten)")
        return 1 if n else 0
    elif a.cmd == "urdf":
        mass = {}
        if a.mass_dir:
            for lk in sk.links:
                p = Path(a.mass_dir) / lk / "massprops.json"
                if p.exists():
                    mass[lk] = read_export(p)
        xml, rep = urdf.build(sk, mass)
        Path(a.out or f"{sk.name}.urdf").write_text(xml)
        print(json.dumps(rep, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
