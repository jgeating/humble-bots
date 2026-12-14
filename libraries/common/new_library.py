#!/usr/bin/env python3
"""Start a new benchmark library from common/template, ready to build and to brief sweep agents.

    python3 libraries/common/new_library.py <lib> --title "robot grippers" --rows grippers [--one gripper] [--dest DIR]

Writes <dest or libraries>/<lib>/ with SCHEMA.md, COVERAGE.md, prompts/sweep_common.md, build_<lib>.py,
explorer/index.html, README.md, drops/, reviews/, then builds it once (an empty library is a valid build).
Refuses to overwrite an existing folder. Then edit, in this order: SCHEMA.md (scope, fields), the CAPITALS and
derive() in build_<lib>.py, COVERAGE.md (spaces), CFG in explorer/index.html, prompts/sweep_common.md (goal).
"""
import argparse
import datetime
import os
import re
import shutil
import subprocess
import sys

COMMON = os.path.dirname(os.path.abspath(__file__))


def main(lib, title, rows, dest, one=None):
    one = one or (lib[:-1] if lib.endswith("s") else lib)  # <agent>/<one>_research/drops/, e.g. arm_research
    if not all(re.fullmatch(r"[a-z][a-z0-9_]*", x) for x in (lib, rows, one)):
        sys.exit("lib, --rows and --one must be lowercase identifiers, e.g. grippers")
    out = os.path.join(dest, lib)
    if os.path.exists(out):
        sys.exit(f"{out} exists; not overwriting")
    tpl = os.path.join(COMMON, "template")
    subs = {"{{LIB}}": lib, "{{TITLE}}": title, "{{ROWS}}": rows, "{{ONE}}": one, "{{DATE}}": datetime.date.today().isoformat()}
    for d, _, files in os.walk(tpl):
        for f in files:
            src = os.path.join(d, f)
            dst = os.path.join(out, os.path.relpath(src, tpl).replace("build_LIB.py", f"build_{lib}.py"))
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            txt = open(src, encoding="utf-8").read()
            for k, v in subs.items():
                txt = txt.replace(k, v)
            open(dst, "w", encoding="utf-8").write(txt)
            shutil.copymode(src, dst)
    builder = os.path.join(out, f"build_{lib}.py")
    os.chmod(builder, 0o755)
    link = os.path.join(dest, "common")
    if os.path.abspath(dest) != os.path.dirname(COMMON) and not os.path.exists(link):  # trial run elsewhere: find common/
        os.symlink(COMMON, link, target_is_directory=True)
    subprocess.run([sys.executable, builder], check=True)
    print(f"made {out}; next: SCHEMA.md, build_{lib}.py CAPITALS + derive(), COVERAGE.md, explorer CFG, sweep goal")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("lib")
    ap.add_argument("--title", required=True, help="what the library holds, lowercase, e.g. 'robot grippers'")
    ap.add_argument("--rows", required=True, help="JSON key for the records, e.g. grippers")
    ap.add_argument("--one", help="singular for the other agents' <one>_research/drops/ folders (default: lib minus a final s)")
    ap.add_argument("--dest", default=os.path.dirname(COMMON), help="parent folder (default libraries/)")
    a = ap.parse_args()
    main(a.lib, a.title, a.rows, a.dest, a.one)
