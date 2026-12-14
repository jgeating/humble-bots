#!/usr/bin/env python3
"""Scaffold check: a library made by new_library.py reads every contributor's drops (ChatGPT ANS-7040 L1).

Makes a library in a scratch repository, puts one valid, differently named record in each contributor folder
(libraries/<lib>/drops/claude/, drops/gemini/, drops/chatgpt/), runs the
builder with --check and expects all three records.

    python3 libraries/common/test_new_library.py
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest

COMMON = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, COMMON)
import new_library  # noqa: E402


def record(vendor, name):
    return {"id": f"{vendor.lower()}_{name.lower()}", "vendor": vendor, "name": name, "family": None, "country": "DE",
            "category": "a", "mass_kg": 1.2, "size_mm": 80, "price_usd": None, "price_route": "rfq",
            "sources": [{"url": f"https://{vendor.lower()}.example/{name.lower()}", "kind": "datasheet",
                         "accessed": "2026-12-14"}], "field_src": {"mass_kg": 0, "size_mm": 0}, "flags": [], "notes": ""}


class NewLibraryReadsEveryContributor(unittest.TestCase):
    def test_three_producers(self):
        with tempfile.TemporaryDirectory() as repo:
            libs = os.path.join(repo, "libraries")
            os.makedirs(libs)
            new_library.main("grippers", "robot grippers", "grippers", libs)  # builds once, empty
            folders = {a: os.path.join(libs, "grippers", "drops", a) for a in ("claude", "gemini", "chatgpt")}
            for agent, d in folders.items():
                os.makedirs(d)
                drop = {"drop": f"{agent}_n_test_20261214", "agent": agent,
                        "records": [record(f"Maker{agent.capitalize()}", f"G{len(agent)}")]}
                with open(os.path.join(d, f"{agent}_n_test_20261214.json"), "w") as f:
                    json.dump(drop, f)
            builder = os.path.join(libs, "grippers", "build_grippers.py")
            run = subprocess.run([sys.executable, builder, "--check"], capture_output=True, text=True)
            self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
            with open(os.path.join(libs, "grippers", "data", "grippers.json")) as f:
                rows = json.load(f)["grippers"]
            self.assertEqual(sorted(r["vendor"] for r in rows), ["MakerChatgpt", "MakerClaude", "MakerGemini"])

    def test_singular_override(self):
        with tempfile.TemporaryDirectory() as repo:
            libs = os.path.join(repo, "libraries")
            os.makedirs(libs)
            new_library.main("chassis", "robot chassis", "chassis", libs, one="chassis")
            with open(os.path.join(libs, "chassis", "build_chassis.py")) as f:
                src = f.read()
            self.assertIn('os.path.join(HERE, "drops", a, "*.json")', src)
            self.assertNotIn("{{ONE}}", src)


if __name__ == "__main__":
    unittest.main()
