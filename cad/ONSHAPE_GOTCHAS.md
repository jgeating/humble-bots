# Onshape gotchas

Traps found while driving Onshape through its web UI from an agent, with no REST or FeatureScript-MCP calls. Browser use does not count against the API call pool; every REST key call, every OAuth app call outside the App Store, and every Onshape Labs FeatureScript MCP call does. Add a line when you hit a new one, with the date.

## Zero-call setup

- **Simplest route: the owner's own Chrome on the laptop**, driven by a browser extension the agent controls (Claude in Chrome). The owner's Onshape sign-in is already there; if it has lapsed, the agent stops at the sign-in page and the owner signs in. Use the workstation route below only for long unattended work.
- **Route that works (2026-12):** Google Chrome on a Linux workstation with a dedicated profile folder (`--user-data-dir`) and the DevTools port on localhost only (`--remote-debugging-address=127.0.0.1 --remote-debugging-port=9222`). Claude Code on the same machine reaches it through `chrome-devtools-mcp --browserUrl http://127.0.0.1:9222 --no-usage-statistics`. The sign-in lives in the profile folder and survives restarts of the agent.
- **Block the API route in the agent's working folder.** A Claude Code account may carry a claude.ai Onshape connector (the Labs FeatureScript MCP), which spends calls. Deny it in the folder's `.claude/settings.json`: `"deny": ["mcp__claude_ai_Onshape", "mcp__claude_ai_Onshape__*"]`. Deny rules apply even before the folder is trusted; allow rules do not.
- **Sign-in is the owner's.** Never type the password. With the browser on a remote machine, the owner forwards the DevTools port (`ssh -N -L 9223:127.0.0.1:9222 <workstation>`), opens `chrome://inspect/#devices` in their own Chrome, adds `localhost:9223` under Configure, and clicks **inspect** on the Onshape tab: the DevTools screencast takes clicks and typing (the forward is tested; the screencast sign-in is not yet).

## Linux desktop traps

- **Chrome hangs at start on a locked GNOME Wayland session** with `--ozone-platform=wayland`: no window, no DevTools port, no error. Run it on the session's Xwayland display instead (`--ozone-platform=x11`, `DISPLAY=:0`, `XAUTHORITY=/run/user/<uid>/.mutter-Xwaylandauth.*`).
- **The keyring prompt blocks a headless start.** With an auto-login desktop the login keyring is locked, and Chrome waits on an unlock dialog nobody sees. Pass `--password-store=basic`.
- **Keep background pages rendering:** `--disable-backgrounding-occluded-windows --disable-renderer-backgrounding --disable-background-timer-throttling`, since nobody looks at the window.
- **Headless Chrome works too** (`--headless=new`), but its user agent says `HeadlessChrome`, which sign-in pages may refuse. Prefer a real window on the Xwayland display.

## Part Studio UI

- **The name in a feature dialog's header is not a text box.** Clicking it and typing sends the keys to the page as shortcuts; Return closed the dialog and the feature lost its reference (it turned red). Name a feature after accepting it: right-click it in the feature list › Rename (2026-12-15).
- **An offset plane goes along the reference's normal.** For a negative offset, click the arrow next to the distance; it does not take a minus sign. The flip resets if the reference is picked again (2026-12-15).
- **Search tools** (the box at the top right of the toolbar) finds any feature by name: click it, type `Plane`, click the result. Steadier than toolbar icons by position.
