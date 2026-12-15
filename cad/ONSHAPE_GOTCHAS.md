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
- **The first dimension in a sketch scales the whole sketch**, other unconstrained geometry included. Put the first dimension on the outermost circle before drawing the rest, or expect everything to move (2026-12-15).
- **Dimension value box:** after placing a dimension, triple-click inside its box, type the value with units (`59 mm`) and press Return. Escape cancels the edit and puts back the drawn value; clicking near the box's check mark can hit Tolerance options instead (2026-12-15).
- **Place a dimension off the sketch plane's square.** A placing click that lands on the plane makes Onshape try to dimension to the plane ("A dimension cannot be created between these items"). Cancelling a half-made dimension with the box's X can leave a grey reference dimension behind; select it and press Delete (2026-12-15).
- **Sketch circular pattern leaves its centre point free.** The pattern guesses the sketch origin as its centre but adds no constraint, so the copies stay blue and the sketch reads "not fully defined". Click the point at the origin (that picks the pattern centre), shift-click Origin in the feature list, press `i` (coincident); everything turns black. Small entities are hard to pick: make the seed big for the pattern, then dimension it back (2026-12-15).
- **Accepting a sketch pattern:** set the count by double-clicking the `3x` label, typing, Return, then click empty canvas to accept. Escape drops the whole pattern (2026-12-15).
- **Check "fully defined" from the feature list:** hover the sketch; its tooltip says "is not fully defined" when it is not, and the icon carries a small badge (2026-12-15).

## Skeleton → link → assembly (robot scale, 2026-12-15)

The pattern that worked, all in one document (an in-document Derived follows the live workspace; a Derived from another document needs a version, so it stops being live):

1. **Top skeleton Part Studio:** a fully constrained layout sketch (the joint chain) and one mate connector per joint frame, placed on the sketch's vertices.
2. **One Part Studio per link:** a Derived of the skeleton's layout sketch with **Placement: Base mate connector**, picking the link's proximal joint connector. The derived sketch and every joint connector then arrive in the link's own frame, with the proximal joint at the origin. This is the global-to-local transform.
3. **Link body** from the derived geometry (Use/project the derived layout line, slot, extrude), then **part-owned connectors** made "On entity" of each derived connector, owner = the link part. Name them `<J> proximal` / `<J> distal`.
4. **Assembly:** insert each link Part Studio (no canvas click, so it lands at the origin), fix the base, then one Revolute per joint between `<J> proximal` and the parent's `<J> distal`, picked from the instance tree.

Traps on the way:
- **Unowned connectors do not derive.** A Part Studio connector with "Owner entity" off is skipped by Derived even with "Include mate connectors" ticked. Make the skeleton's connectors owned by the layout sketch (tick Owner entity; it fills in "Curve of Layout").
- **Sketch-owned connectors do not travel with a part into an assembly.** Only connectors owned by the part appear under the instance, so each link needs its own part-owned copies (step 3).
- **Base mate connector has no field in the dialog.** After choosing it, the included source connectors show as pickable points in the view; click one. Picking the source item in the picker list is separate (the sketch).
- **Mate connector Move:** X/Y/Z offsets plus one rotation about the connector's own X, Y or Z, right-handed (rotate about X by −90° turns z from +Z to +Y). A second rotation needs the 90° clocking button, which turns the base frame *before* Move, so the X/Y/Z offsets then act in the turned frame.
- **A Revolute can align the two z axes anti-parallel** even when both connectors are copies of the same skeleton frame. Check every joint by selecting its connectors in the instance tree and reading the world point in the status bar (bottom right); flip the mate's primary axis where it disagrees, then right-click › Reset to return to the mate's zero.
- **Zoom to fit:** the `f` key does nothing inside a sketch; use the view cube menu › Zoom to fit. Mouse-wheel zoom through a browser driver moves only a few percent per tick.
- **Canvas drags do not register** through the browser driver (window selection, dragging parts). Use the instance tree and dialogs; to show motion use a mate's right-click › Animate.
- **The assembly's Search tools box sits further left** than a Part Studio's; typing into the canvas fires shortcuts.
- **Slot (sketch):** select the line first, then the toolbar's Offset/Slot dropdown › Slot, move the pointer to get the preview, click. The search result for Slot does not start the tool.

## Per-link skeletons, link assemblies, folders (2026-12-15)

- **Link skeleton Part Studio:** a Part Studio holding only a Derived is not offered in another Derived's picker. Give it its own small sketch and connectors owned by that sketch; then parts and link assemblies can derive it. Chain: top skeleton → link skeleton (Derived by Base mate connector) → link part → link assembly → top assembly.
- **Swapping a Derived source breaks the dependent sketch:** delete the red projection constraints, re-coincide the line ends to the derived connector (shift-click it in the feature list, press `i`), and re-pick any connector origin that shows "Missing".
- **Replace instances (part → sub-assembly) breaks the mates that used the old part's connectors.** Edit each mate and re-pick the connector inside the sub-assembly. The mate dialog reorders its rows after an edit, so zoom on the dialog before removing one.
- **Sub-assemblies have no Fix.** Their menu offers Lock/follow position instead. To ground one: a mate connector on the top assembly Origin, a mate connector at the sub-assembly's origin, then a Fastened mate between the two.
- **Folders:** open the tab manager (bottom-left), cmd-click the tabs, right-click › Add selection to folder, type the name, Return. Dragging tabs into folders does not work through a browser driver.

## Sketch traps found on a revolve profile (2026-12-15)

- **Inference gives coincidents only.** A polyline drawn by clicks got no horizontal or vertical constraints, and the closing click did not join the last point to the first. Add `h`/`v` to every line and check the profile is closed before dimensioning.
- **Default planes steal clicks.** In a Front-plane sketch, the Top and Right planes' edges lie on the sketch axes, and the Front plane fills the background: a click on a line along an axis picks the plane, and a length dimension's placing click lands on the plane ("cannot be created between these items"). Hide the planes (eye icon in the feature list) before sketching on the axes, or dimension point-to-point instead of a single line.
- **Point-to-point dimensions go aligned easily.** For a near-vertical pair, the placing click usually gives an aligned distance. Useful for chamfers: an aligned length of `1.5 mm * sqrt(2)` makes a 45° 1.5 mm chamfer once the two ends' radii are dimensioned. Expressions are accepted in the value box.
- **Tiny features (0.2 mm steps):** set the dimension to a large value (5 mm), add the missing constraints while the feature is clickable, then set it back.
- **Escape on a fresh dimension's value box keeps the dimension** (with its drawn value); delete or undo it. Delete with the dimension's text selected, never a nearby constraint icon, or a constraint goes instead.
- **A revolve needs no axis line in the sketch:** pick a mate connector (from the feature list) as the Revolve axis; its z axis is used.
- **The browser window can change size mid-session;** re-take a screenshot before trusting stored coordinates.

## Frames, folders and visibility (2026-12-15, 7-DOF skeleton)

- **Built-in visibility toggles** (Help › Keyboard shortcuts, customizable): `p` planes, `shift+h` sketches, `k` mate connectors, `shift+p` hide all construction. A FeatureScript feature cannot change what the view shows, so these are the toggle.
- **`shift+n` renames the selection;** `z` / `shift+z` zoom out / in, which works where mouse-wheel zoom barely moves.
- **Feature-list folders:** click the first feature, shift-click the last, right-click › Add selection to folder, type the name, Return. Folders do not carry through a Derived (its items arrive flat).
- **Mate connector on a sketch vertex** comes in world-aligned (z = +Z). From there one Move rotation sets the axis: about X −90° gives +Y, about Y +90° gives +X.
- **Picking a sketch vertex that already has a connector on it picks the connector.** Hide that connector (eye icon) while the dialog is open.
- **A connector placed on another connector** (On entity, origin = a connector from the feature list) has Owner entity unticked by default. Tick it and pick a sketch curve, or the connector will not derive.
- **Base mate connector between coincident connectors:** the view pick takes either one, and Select other (backtick) lists only the vertex, not the connectors. Check which one was picked by reading the next joint's local position after accepting. Avoid the problem by giving coincident frames distinct owners, or by picking in a zoomed view on an axis arrow.
- **Context-menu Rename sits about 21 px below the right-click point,** so a run of renames can be clicked by coordinate.
