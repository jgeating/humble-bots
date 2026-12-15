# humble-bots

Open libraries and workflows for building robot hardware with a small team of AI agents and one human owner.

| Folder | What it holds |
|---|---|
| [`site/`](site/) | The website: blog, about, and the library explorers, built with Astro and deployed to GitHub Pages. |
| [`libraries/`](libraries/) | Benchmark libraries of bought parts: robot joint actuators and motors, robot arms, aluminium extrusions. Each one has a schema, a builder, review notes and an explorer page. [`libraries/common/`](libraries/common/) holds the shared pipeline and a template for starting a new library. |
| [`knowledge/`](knowledge/) | Executable first principles: small models with tests (electromagnetics, geometry, PCB assembly lint). |
| [`benchmarks/`](benchmarks/) | Problems with known answers, used to check agents and solvers. |
| [`cad/`](cad/) | Agentic CAD in Autodesk Fusion: the skeleton method, the CAD agent's role and setup, Fusion gotchas, the robot-skeleton tool, CAD reviewer agents and a session-start skill. |
| [`pcba/`](pcba/) | How we design and make circuit boards with agents: design intent as code, generated KiCad, seeded-fault checks, calibrated blind review, BOM/CPL lint, JLCPCB ordering. Page: [`pcba/index.html`](pcba/index.html). |
| [`tools/`](tools/) | CAD (Onshape, build123d), PCB (JLCPCB manufacturability, KiCad), a simulation-workstation CLI (`tools/sim/`), and small utilities. |
| [`agents/`](agents/) | Shared agent rules, skills (screw modeling, magnetic FEA, single truth, lockstep, crosscheck). |
| [`protocol/`](protocol/) | How several agents work through one git repository: worktrees, evidence tiers, a claims register, a typed inbox, blind replication, merge checks. |
| [`docs/`](docs/) | Engineering workflow notes. |

Projects that use these libraries live in their own repositories and refer to this one by relative path (`../humble-bots/libraries`), side by side, with no submodule.

## Libraries

Browse them online: **https://jgeating.github.io/humble-bots/libraries/** (the site in [`site/`](site/) rebuilds from `libraries/` on every push to `main`). Locally:

```bash
python3 -m http.server -d libraries 8000      # then open http://localhost:8000/explorer/ (actuators), /arms/explorer/, /extrusions/explorer/
python3 libraries/common/new_library.py grippers --title "robot grippers" --rows grippers
```

Each library merges "drops" (JSON files of researched records) from its contributors. This repository carries the built data (`libraries/<lib>/data/`) and the page copies, so the explorer pages work as they are. The contributors' drops are not published here yet, so `build_<lib>.py` and `publish.py` rebuild only where the drops are present.

The actuator charts can show a reference design of your own: put `{"actuator": {...}, "motor": {...}}` in `libraries/actuators/reference.local.json` (ignored by git), or point `ACTUATOR_REFERENCE_JSON` at one. Set `OWN_WORK_VENDORS` to a regex of your own vendor names to keep your own designs out of the library.

## License

MIT, see [`LICENSE`](LICENSE). Vendor section drawings and product pictures under `libraries/` are cached copies of the makers' published material, kept with their source links. They remain the makers' own and are not covered by the MIT license.
