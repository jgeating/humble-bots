---
name: cad-start
description: Start or resume a CAD or CAM session in Fusion (or build123d) the way the CAD agent works. Loads the method, checks the Fusion connection and parallel sessions, finds the stream's state and ownership, and agrees the mode with the owner before building. Use at the start of any CAD/CAM session, when picking up a CAD stream from a handoff, or when the owner says "CAD", "skeleton", "Fusion", "CAM" or "toolpaths".
---

# cad-start

Run these steps in order. Stop and ask only where a step says so.

## 1. Load the method (every session)

Read, from this repository's `cad/` folder:
- `AGENT.md`: the role and the rules.
- `METHOD.md`: skeletons, ownership, review. Note the open questions: never settle one alone.
- `FUSION_GOTCHAS.md`: skim the headings, then read the sections you will touch.

## 2. Find the stream

1. In the private project repository, open `cad/PROJECTS.md` and find the row for this stream.
2. Read the stream's latest handoff or status file and its decision log.
3. If no row exists, this is a new stream: ask the owner which Fusion project and folder you may write in, then add the row.

## 3. Check what else is running

- List the other sessions and the project's recent commits and inbox. Two editors on one Fusion folder or one script model is a stop: tell the owner.
- Check the stream's handoff for anything still running (workstation jobs, half-done scripts) before you start anything new.

## 4. Check the tools

- **Local Fusion:** take a `fusion_mcp_read` screenshot, or list the open documents. If the MCP does not answer, Fusion is closed or the MCP server preference is off (`AGENT.md` §3). Ask the owner to open Fusion; don't work around it.
- **Cloud Fusion** (on the workstation): one cheap call. If it asks for a sign-in, follow `AGENT.md` §4.
- **Script models:** confirm the pinned Python environment imports build123d.
- Note which document is active. Give it back after every script.

## 5. Read ownership before touching anything

For each document you plan to change, read the root component's `cad/owner` attribute:
- `human`: export only, never write.
- `agent-python`: change it through its script.
- `agent-fusion`: yours to edit.
- No attribute: ask before editing, then set the attribute.

## 6. Agree the mode

Use the mode the owner set for this stream (`PROJECTS.md`), or ask in one line:
- **Lockstep:** one small step, a real screenshot, then wait.
- **Autonomous:** decide alone, log every decision with its reason, run `cad-clearance-critic` and `cad-dfm-review` at each milestone, fix the findings, report once at the end.

In either mode: a skeleton taste before a skeleton build-out, no spending, and no change to a vendor interface.

## 7. Work, then close the session

- After each saved state that can be reviewed: take a real screenshot in the standard view, and say it is ready to open in Fusion.
- When you stop:
  1. Update the stream's status or handoff file (state, open questions with your recommendation, next steps, anything running).
  2. Update its `PROJECTS.md` row.
  3. Add any new trap to `FUSION_GOTCHAS.md`.
