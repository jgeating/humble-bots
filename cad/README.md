# cad/

How a CAD agent and a human owner build hardware together in Autodesk Fusion: skeleton-first modelling, one document per part, explicit ownership, real-screenshot review, and CAM.

| Read | For |
|---|---|
| [`WORKFLOWS.md`](WORKFLOWS.md) · [`workflows.html`](workflows.html) | the whole method as diagrams; start here |
| [`METHOD.md`](METHOD.md) | the rules: origin and frames, sketch-first, document structure, updates, ownership, vendor interfaces, quality bar, review, open questions |
| [`AGENT.md`](AGENT.md) | the CAD agent's role and rules, Fusion setup (local MCP on the laptop, cloud MCP on a workstation), CAM, where project CAD lives |
| [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) | Fusion API, Derive, cloud and CAM traps |
| [`fusion-skeleton/`](fusion-skeleton/) | robot-scale skeleton tool: YAML → Fusion frames, export, URDF; demo arm; 45 tests |
| [`agents/`](agents/) | reviewer subagents for Claude Code: `cad-clearance-critic`, `cad-dfm-review` |
| [`dfm/`](dfm/RULES.md) | DFM rulebook for 3-axis milled parts (tool reach, corners, walls, holes, setups, stock, tube), the one-minute checklist and a draw-axis check script |
| [`skills/cad-start/`](skills/cad-start/SKILL.md) | the checklist every CAD session starts with |

Designs themselves are not here. They live in each project's own (private) repository, indexed by its `cad/PROJECTS.md`.

To use the reviewers and the skill in Claude Code, link them into a project's `.claude/` folder:

```bash
ln -s ../../../humble-hustle/cad/agents/cad-clearance-critic.md .claude/agents/
ln -s ../../../humble-hustle/cad/agents/cad-dfm-review.md .claude/agents/
ln -s ../../../humble-hustle/cad/skills/cad-start .claude/skills/
```
