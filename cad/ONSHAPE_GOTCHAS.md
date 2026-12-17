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
- **Base mate connector between coincident connectors:** the view pick always takes the same one, and Select other (backtick) lists only the vertex, not the connectors. Reliable route: in the source Part Studio, suppress the connectors you do not want (right-click › Suppress), build the Derived features that need the others, then swap the suppression and build the rest; unsuppress at the end and the Derived features follow. Check each one by reading the next joint's local position.
- **Zoom while a feature dialog is open:** use the view cube menu › Zoom to fit. Keys go into the dialog's fields (`z` typed into the Placement box).
- **Context-menu Rename sits about 21 px below the right-click point,** so a run of renames can be clicked by coordinate.

## Actuator skeleton traps (2026-12-15, RP90L interfaces and bolt patterns)

- **A constraint key starts the tool when the selection is gone.** `h`, `v`, `i` and `q` apply to a live selection; when the last click picked nothing, the key opens that constraint tool instead. With the tool open, click the entities one by one (two points for horizontal or vertical between points). The coincident tool with a sketch point and Origin from the feature list is the dependable way to pin a point to the origin.
- **Dimension extension lines lie on top of the edges they measure from** and take the click. Add horizontal or vertical to such an edge by picking its two end points with the tool, not the edge.
- **A line can show black while its end points still slide along it:** the colour follows the line's own position and direction. Judge "fully defined" by the points and by the feature-list tooltip, not by line colour.
- **A face line that is not tied to the origin lets the whole sketch float in one direction** while every dimension measured from it looks fine. Tie the reference line to the origin before measuring from it.
- **Reliable value entry for an existing dimension:** double-click its text, `cmd+a`, type the value with units, Return. After placing a new one, the value box usually opens about 28 px left of the placing click; it can also open elsewhere (top-left), and a hover tooltip on the tolerance button can cover it. Typed keys that miss the box fire shortcuts.
- **Clicking the dimension tool icon while the tool is active turns it off.** Press Escape first, then click the icon.
- **Place a circle's diameter dimension outside the sketch-plane square** (below it); a placing click on the plane picks the plane as a second entity.
- **Fast click sequences can turn into drags** that move geometry (a ray swung to horizontal). Give each pick about one second.
- **A mate connector glyph at the origin takes clicks meant for the origin.** Hide the connectors before sketching on them; lines started there stopped at the glyph's edge.
- **A line end clicked on a seed circle's centre, where the centre sits on a construction circle, may snap only to the construction circle.** Add point-on-circle for the seed centre explicitly; a temporary angle change shows whether the centre follows the line.
- **Sketch on a mate connector:** pick the connector in the feature list as the sketch plane (works while it is hidden); `n` views normal to it. The sketch x axis is the connector's x axis.
- **Sketch circular pattern:** select the seed, pattern dropdown › Circular pattern, double-click the `3x` label, `cmd+a`, count, Return, then click truly empty canvas to accept. A click on a dimension label selects it instead and leaves the pattern open. Each pattern brings its own free centre point: pin it with the coincident tool (point at the origin, then Origin in the list) after every pattern.
- **Tab rename:** double-clicking a tab does not open the name for editing, and the typed letters fire shortcuts (`s` started a sketch). Right-click the tab › Rename.
- **Mouse-wheel zoom moves about 1 % per tick and pans toward the pointer;** `ctrl+arrow` rotates the view rather than panning. Use view cube menu › Zoom to fit, then zoom out about a point to move the picture.
- **Archive:** Onshape (free plan) has no archive state. Move the document to an archive folder (right-click › Move to…).
- **Tab manager (bottom-left):** dragging rows does work there (unlike the canvas). A new tab lands right after the active one, so reorder before foldering. A folder made from selected tabs takes the first tab's place. In the bottom bar a folder opens into its own contents, with a home button back.

## Splitting a patterned sketch (2026-12-15)

- **A patterned seed will not delete** (Delete key and the context menu both do nothing). Select the pattern's `Nx` label and delete it first: the copies stay as free circles, then select seed, copies and ray and delete them together.
- **Clicking a small circle near its edge often picks the centre point;** Delete on a centre point does nothing. Zoom in (`shift+z`, about the view centre) until the circle is about 30 px across, then click just inside the edge, away from construction lines through the centre.
- **One source for a shared PCD:** in the second sketch, Use (`u`) the PCD circle and the 0° line from the first sketch, make them construction, and dimension from them. Click the circle where it really is; a miss projects whatever is under the pointer (a line's midpoint point).
- **Feature-list folders:** a click in the list keeps an earlier folder selected; click empty canvas first, then click the first row and shift-click the last before Add selection to folder.
- **External before internal:** keep every feature mating parts use ahead of every internal-only feature in the list; a sketch can only reference earlier features, so internal may use external but never the reverse.
- **Removing a vertex from a polyline:** delete one of its two segments (and any dimension on the freed end), then coincide the freed end with the far vertex; the remaining segment's vertical/horizontal constraint carries over.
- **Use on a line picks its midpoint point when clicked at the middle;** click away from the middle to project the line itself.
- **Adding to an existing folder:** Add selection to folder always makes a new folder. Right-click the old folder › Unpack folder, select old and new items, and add them to a fresh folder of the same name.
- **Zoom keys (`shift+z` / `z`) zoom about the view centre, not the pointer.** To pick a vertex of a sub-millimetre feature, temporarily enlarge it in its own sketch (e.g. a 0.3 chamfer to 1.5), make the reference, then restore the value.
- **Choosing which connectors a Derived brings:** the owner of a mate connector must be a body: a part, or sketch geometry ("Curve of …", "Point of …"). The Origin, planes, other connectors and a sketch's row in the feature list are refused. A sketch holding a single point (coincident to a layout vertex, so fully defined) works as an owner. In the Derived picker, select the owner sketches instead of the whole Part Studio (cmd-click to pick several); with Include mate connectors ticked, only the connectors those sketches own come through.
- **An owner sketch must come before its connector in the feature list** (editing a feature rolls back to it). Feature-list rows can be dragged to reorder them.

## Part Studios from a skeleton (2026-12-15, RP90L front ring)

- **Derived picker lists each sketch of the source Part Studio:** click every sketch the part needs (they stay highlighted); connectors owned by those sketches come along.
- **Close-up of a small region:** keyboard zoom anchors on the view centre and the canvas cannot be dragged. Draw a throwaway circle over the region in a new sketch, accept, right-click the sketch in the list › Zoom to selection, then edit the sketch and delete the circle.
- **Part profile from derived geometry:** Use the derived edges (they stay as region boundaries), hide derived sketches that lie edge-on along the same lines, and draw only the part's own lines.
- **Overlapping end points:** a line started on a projected end point can land 0.01 mm off it. Right-click the spot › Select other… picks one vertex; reopen Select other and shift-click the second, then `i`.
- **A view shortcut typed while a dialog field has focus goes into the field** (`shift+7` put "7" into Extrude's end type). Click empty canvas first.
- **Revolve axis:** pick the derived Output connector in the feature list (works while hidden).

## Re-owning many coincident connectors (2026-12-15)

- **Several owner points on one vertex:** Select other lists only visible entities, and the pick prefers whichever owner point is shown. Type the connector's name in the feature-list filter box: the filtered list shows its connector row and its owner sketch row together. Right-click the owner row › Show, then right-click again › Hide other sketches, so that owner's point is the only pickable one. Then edit the connector, clear the owner field, and click the vertex. Check that the field reads "Point of <name> owner" before accepting.
- **The filter list shifts by one row** when the match is the first or last row of a folder (no "..." row above or below it). Check row positions before clicking a fixed spot.
- **A point placed while the layout sketch is hidden is not constrained,** and later owner points snap to it instead of the layout vertex. Keep the layout visible while placing owner points, and check each owner sketch's dependencies.
- **Re-picking a Derived's source sketches keeps its Base mate connector,** including the choice between coincident connectors. In the picker the sketches are sorted by name: a plain click replaces the selection, cmd-click adds. Scroll the list to reach later names.
- **Checking a frame in a link Part Studio:** select one derived connector in the feature list; the bottom-right readout shows its point (X, Y, Z). With two selected it shows the distance between them.

## Pulling an actuator skeleton from another document (2026-12-15)

- **Cross-document Derived needs a version.** In the Derived picker › Other documents › search the name. A document with no version shows "Create a version in …", which makes one without opening that document.
- **One Derived per source per Part Studio.** A second Derived of the same Part Studio and configuration fails: "Creating multiple Derived features from the same source and configuration is not allowed." To place one actuator at two frames, use one Derived and add both connectors to Locations. That also brings every selected sketch to both places.
- **A Part Studio holding only a Derived is not listed in other pickers,** so it cannot act as a relay for a subset of another document's sketches.
- **Placement Base mate connector + Locations:** after choosing Base mate connector, the Locations field is already active, so a click on a connector in the view adds a location, not the base. The base defaults to a source connector. Check the result by selecting derived connectors in the list and reading the bottom-right Point readout.
- **The picker list jumps after the first click** (the other Part Studios collapse). Take a screenshot before cmd-clicking more rows.
- **Telling apart connectors 0.2 mm apart:** draw a throwaway circle about 1 mm across at the spot (its centre snaps to the connector), accept, then right-click the sketch › Zoom to selection; delete the sketch afterwards. Mouse-wheel zoom is far too slow for this.

## Follower variants by copying a pioneer document (2026-12-15, EYOU RP70H/RP50H from RP90L)

- **Document menu › Copy workspace** makes a new public document in the same folder with every Part Studio and Derived reference re-pointed to the copy. Then change dimensions in place, largest geometry changes in an order that keeps lines from crossing (radii inner to outer when shrinking; deepest z first when lengthening).
- **A line tool click on an existing point does not always make it coincident.** Check the sketch's tooltip ("is not fully defined") after drawing, then fix: click one point, shift-click the other, press `i`. For two points closer than a few pixels, use right-click › Select other… for each.
- **Coincident with Origin from a face-connector sketch did nothing silently;** pin to the projected centre point instead.
- **Dimension tool clicks need a pause between them** when the picked line is under-constrained: fast clicks drag it and the dimension lands on the wrong entities.
- **To turn a pattern seed from 0° to another angle:** add a construction line from the centre to the PCD, delete the seed ray's horizontal, dimension seed ray then construction line (pause between), type the angle, then make the construction line vertical (`v`). The angle applies to whichever line is free, so constrain the reference last.
- **Dragging in the canvas makes a box selection** in this setup; it never moves geometry. Move geometry by dimensions only.
- **Mouse-wheel zoom is very slow** (about 5 % per 10 ticks); use Zoom to fit or Zoom to selection.

## Placeholder link parts on derived actuator patterns (2026-12-15)

- **Holes from a derived pattern:** select the derived pattern sketch in the feature list, then use Extrude › Remove. Selecting the whole sketch takes all its regions. Derived sketch normals do not always point where you expect, so check the arrow and flip if needed. If "Selected tools and targets do not intersect" appears, the cut is going the wrong way.
- **A Derived placed at several Locations lists each instance's sketches and connectors as separate rows** (in Locations order). Pick the instance you want from those rows. Clicking a connector glyph in the view did not set a sketch plane.
- **When one Derived carries several instances,** cut with Blind depth, not Through all, so each pattern only reaches the part it belongs to.
- **Tie a part outline to another part's face:** in the sketch, Use (`u`) the far circular edge. Seen edge-on, it projects as a line that the outline can be coincident with.
- **A dimension's placing click can fail** with "A dimension cannot be created between these items" when it lands on derived geometry. Also check the circle edge you pick is not on top of a derived circle of nearly the same size.
- **Don't name features with `shift+n` plus typing:** if the name box does not open, the letters run as shortcuts (planes, high-quality view, visibility). Use right-click › Rename. In this list the Rename item sits about 19 px below the click point.
- **Assembly mates on part-owned connectors:** expand each instance in the list and click the connector rows. Insert puts each Part Studio at its own origin. A revolute between two copies of the same skeleton frame can still solve with the axis reversed. Measure a known distance (face to face) and use the flip button in the mate if it is wrong.

## STEP import and Update from a script model (2026-12-15)

- **Import without the file picker:** the page has hidden file inputs. Setting a file on the first one (the agent's `file_upload`) opens the Import dialog directly.
  - **Combine to a single Part Studio** gives one tab, with one part per STEP solid, named from the STEP labels.
  - Each part keeps its own coordinates, so parts built in their own link frames all overlap at the origin. That is fine.
- **The uploaded file is kept** as a STEP element in an auto-made **CAD Imports** folder (tab manager).
  - Right-click it › **Update...** replaces the file, and everything downstream rebuilds: the Import feature, the Derives that picked its parts, and assemblies.
  - Update opens the browser's file chooser through the *second* hidden file input; set the file there.
  - Check the round trip with Mass properties against the script's volume; it matched to 0.2 mm³.
- **A Part Studio holding parts is offered in other Derived pickers.** So the import studio can feed each link studio, one part per Derive.
- **The tab manager panel shifts the whole layout.** Close it (× at its top right) before using fixed click positions.
- **Sketches used by a feature hide themselves.** To extrude a second set of regions from the same sketch, show it first. Pick from a view where the sketch is in front of the part: a sketch on the base plane needs the Bottom view (`shift+6`), or the pick takes the part face.
- **The sketch origin cannot be picked while the Origin is hidden.** The click goes through to whatever is behind it (a bore) and the dimension fails. Show the Origin while dimensioning to it.
- **A Hole feature puts its counterbore on the start face,** the plane of the points. For a counterbore on the far side, sketch the counterbore and through-hole circles on the far face (snapped to the derived hole centres, then a sketch circular pattern), and cut them with two Extrude › Remove features.

## Hole, pattern and sketch details from building split part studios (2026-12-15, EYOU RP90L parts)

- **Hole only takes real sketch points.** Instances of a derived sketch pattern are not offered ("Vertices of …" gives the seed and the centre, then an error). Pick the seed vertex with right-click › Select other…, set the start plane to a derived connector, then repeat the hole with Circular pattern › Feature pattern about the axis connector.
- **Each Hole tab (Simple, Counterbore, Countersink) remembers its own last settings,** so check Hole type and Size every time. Size is a filterable list: type `M3` and click the row.
- **Pattern dialog:** after Feature pattern is chosen the features field stays active, so a click on a connector in the list adds that Derive as a feature. Click the Axis field first. After the axis is set the fields shift down about 15 px; read positions from a fresh screenshot or the angle field gets the count.
- **A hidden derived connector is not taken as an axis or plane** by clicking its row. Show it (eye) first, then click the row; hide it again afterwards.
- **Return in a dimension's value box does not always apply the value** and Return in a feature field can commit the feature. Click the green tick next to the value instead, and use Tab to leave feature fields.
- **Starting a line on an existing point:** pressing `l` and clicking at once on the point selects it and draws nothing. Use the toolbar Line button, wait a second, then click the point. Ending a line on a point works either way.
- **Lines drawn near visible derived sketches snap to them** (endpoints and lines), sometimes to the wrong item a few pixels away. Hide the derived sketches you do not want to snap to before drawing, or tie to them on purpose afterwards (select both points, `i`).
- **Point-to-point dimensions are aligned (diagonal) unless placed outside both points:** place below or above both for a horizontal distance, left or right of both for a vertical one. Line-to-point dimensions are always perpendicular.
- **Removing a selection chip is unreliable;** cancel the feature and start again.
- **Thin-walled revolved parts:** a solid revolve, then Shell (faces to remove: the open face and the bore face), then a second revolve with Add and Merge scope for any flange thinner than the wall, is far fewer clicks than drawing inner offset lines.
- **Extrude › Remove flips the default direction** to into the part; check the arrow.
- **Clicking inside the sketch dialog can activate its Sketch plane field** (the view turns orange and clicks change the plane). Accept the sketch and reload the page.
- **A Hole started on the output connector (z = 0, normal pointing out of the actuator) drills outward** and cuts nothing. Use the flip button next to Termination.
- **Fastest simple revolved part:** duplicate a finished tab whose sketch is one rectangle, delete the extra features, then double-click each dimension and type the new value (the value is preselected; Return applies it). Change the dimensions in an order that never makes the rectangle cross itself.
- **Rectangles dimensioned to the origin keep their width:** setting one side moves the whole rectangle until the second side is set. Draw extra rectangles snapped to existing corners and lines to save dimensions.
- **Revolve › New with several touching regions makes one part per region.** Unite them with Boolean › Union. Regions that only touch at a corner stay separate.
- **A 0.2 mm wide region could not be picked at the usual zoom.** Make thin steps part of a larger region or skip them.
- **Assembly › Insert from the current document places each Part Studio at the origin** with no placement click. For parts built in one skeleton frame, insert them all, select all instances, right-click › Fix.
- **View cube curved arrows turn the view 15° per click** (six clicks for 90°).
- **The right-hand panel icons toggle side panels** (for example Configurations). A stray click there opens a panel that shifts the view; click the same icon again.
- **Check every skeleton connector's origin entity.** "On entity" with a sketch vertex can land on a nearby axis point instead of the origin; a connector 0.2 mm off is invisible on screen. Measure connector to connector (select both rows, then the Measure readout at the bottom right) and compare with the spec. Point the main frame at the Part Studio Origin.
- **Splitting a skeleton sketch:** roll back to just after the old sketch (right-click › Roll to here), add the new sketch there (it lands in the same folder), then Roll to end. A connector only travels through a Derive whose selected sketches include its *owner entity*, so moving a connector's owner to the new sketch removes it from every Derive that picked only the old one. Add the new sketch to each consumer's Derive; Onshape re-finds the connector by ID, and the features rebuild without reselecting.

## Native part modelling: what tripped a careful agent (2026-12-15, two brackets in the browser)

- **Dimensions:** press Escape before each new `d`. Otherwise the first click of the next dimension is swallowed and no dimension is made.
- **The screen scale changes after every driving dimension.** Re-read positions from a fresh screenshot before the next pick. Old pixel positions land on the wrong entity, or inside a region instead of on its edge.
- **Hole tool, "Start from selected plane":** this is the way to put the counterbore on the far face, with points picked from a derived pattern sketch on the near face.
  - It clears the head path *through the whole part* behind the start face.
  - Any material over a screw head is cut away silently. Check the volume, or look for unexpected slots.
  - This is also a free check that every screw head can go in.
- **Extrude "Add" between bodies that only touch face to face** reports "Boolean resulted in no geometry change" and does not merge. Overlap the new body by a millimetre or two.
- **Feature mirror of an "Add" extrude can fail** ("could not create all instances", even with Reapply). A second extrude from the same sketch, with the direction and the starting offset flipped, works.
- **Starting offset has its own direction arrow.** Flipping the main direction does not flip the offset. Check the preview against a reference part.
- **A fillet on an edge that runs tangent into an arc fails.** An example is a straight upright side meeting a round top. The same fillet succeeds in OCC (build123d).
- **Mass properties of a hidden part shows its old value** (the part name turns red). Show the part, then reselect it.
- **Boolean with a Derived part as the target fails.** To compare two versions, roll the feature tree back ("Roll to here") and read the volumes stage by stage.
- **Clicking a sketch's eye in the tree while a feature dialog is open selects the sketch instead.** Close the dialog, or use right-click › Show.

## Assembly finishing: materials, bearings, fasteners (2026-12-15, EYOU RP90L)

- **Assign material and appearance from the parts list.** Right-click the part row › Assign material…, open the library list, type a filter ("6061", "4340") and pick the first row. Then right-click › Edit appearance…, type the hex colour and press Tab before accepting. The library has no 52100 bearing steel; Carbon Steel is the nearest stock choice.
- **"Multiple parts fixed" warnings:** fix only the one ground part (the housing). Join the parts that never move relative to each other in a Group, and put a Revolute (or other joint) between the groups. A Derived skeleton connector is owned by a sketch, so it does not show on part instances. Give each mating part its own connector, owned by the part, on the joint axis.
- **Section view as a saved toggle:** view menu › Section view…, pick the plane, accept. Then use view menu › Named views…, type a name and press +. Choosing that named view later brings the section back. View menu › Turn off section view clears it.
- **`k` toggles every mate connector triad** in an assembly. Use it before screenshots.
- **Pasting a Feature Studio without the API:** create the Feature Studio tab, then set the Ace editor's text from the page, with `document.querySelector('.ace_editor').env.editor.setValue(src, -1)`. Press Commit. The custom feature then appears in tool search in the same document.
- **A Part Studio whose only result is a composite part is missing from Insert's Part Studios list.** Switch the list filter to the composite-parts icon (the second icon under the search box) to find it.
- **Place a generated part in the assembly with a Fastened mate plus Offset.** Give it a connector on its origin, owned by the part. Then use a Fastened mate to the housing's axis connector with a Z offset. The housing connector's Z may point into the part, so check the sign in a section.
- **The X on the Insert dialog cancels everything inserted in that session.** Close it with the green check. If it was cancelled, the toast offers Restore.
- **Standard content snaps to the hole edge under the cursor.**
  - Hovering the middle of a countersunk or stepped hole picks the deepest edge, which can be the far end of the tapped hole in the next part.
  - Hover the outer rim of the countersink instead.
  - Even on the rim, an ISO 10642 head landed about 2.35 mm proud. Each Fastened mate's Z can point either way, so set the offset per mate.
  - Check each head in an orthographic front or bottom view (shift+1, shift+6). Any countersunk head visible past the face is proud.
- **Replicate finds matching holes only when the seed mate's edge lies on a face.**
  - Choose "Match edges on face" and pick that face (for example the rear ring's bottom face, from shift+6).
  - With the seed on an edge inside the countersink, it finds nothing and shows no preview.
  - "Match faces in parts" with the part picked worked for plain counterbore-free holes (front ring).
- **Selecting faces for Measure in a busy assembly picks whole parts or connector glyphs.** A silhouette check in an orthographic view was faster and more reliable.

## Python → Onshape design loop (2026-12-15, build123d links + real screws)

- **A 3-D OCC fillet on a full-revolution edge** (a turned part's collar root) imports into Onshape with the wrong volume. One test read +34.5 cm³ (+9.5 %); the plain revolve and the profile-drawn fillet both matched exactly.
  - Draw such fillets as arcs in the 2-D profile before the revolve.
  - Always read back Mass properties after an import or Update: it was the only thing that caught this.
- **"Combine to a single Part Studio" can take over a minute** for a new STEP. Only the STEP element shows at first; the Part Studio appears later. Wait before importing again.
- **Update keeps the part names from the first import.** Changed STEP labels do not rename existing parts. Get the labels right before the first import.
- **The browser upload limit is about 10 MB per file.**
  - Deep-copied threaded screws (36) made a 29 MB STEP.
  - One labelled compound per screw instance keeps the geometry shared (2.5 MB) and every name.
- **The Reference manager ("update to latest / selective update") acts on the open tab only.** Version-bump each Part Studio that derives a publication.
- **A Derive's version can be chosen directly:** Part Studio field › version-graph icon › pick the version. This works even when no "newer version" badge shows yet.
- **A .zip upload is stored as a plain file, not translated**, with either import choice. Upload each STEP on its own.
- **Re-exporting a vendor STEP through OCC roughly doubles its size** (5.2 → 11.4 MB, 9.1 → 12.3 MB), past the upload limit. To place a vendor part in new coordinates without that, rewrite the STEP text instead: transform every 3-D CARTESIAN_POINT and DIRECTION, but leave alone the axis placement listed in the SHAPE_REPRESENTATION, which readers apply as a location (moving it too places the part twice). Exact for 90° turns, and the file stays its original size.
- **"Combine to a single Part Studio" with two files selected still made one Part Studio per file.** To see several imports together, make a new Part Studio and Derive each one with Placement "Base origin". The parts stay in their STEP coordinates.
- **Swap an import under a Derive** by editing the Derive and picking the new Part Studio. Back out of the drilled-in part list with the "<" arrow first, or the search finds nothing.
- **"f" (zoom to fit) fits the selection when something is selected**, for example right after confirming a feature. Press Escape and click empty space first.
- **A STEP made of labelled compounds (one per screw), imported with "Import to this document", becomes an assembly plus one Part Studio tab per instance** (about 70 tabs for 70 screws). It also makes a single "<name> parts" Part Studio, which is the one to Derive. Import such files with "Combine to a single Part Studio" instead.
- **If the browser window is covered or on another desktop Space, screenshots time out**, even though the page reports itself visible and DOM actions still work. Ask for the window to be brought to the front.
- **Clean, high-resolution views without an image export:**
  - Hide the planes ("p") and the Origin (right-click › Hide).
  - Turn on View in high quality (view-cube menu).
  - Use the named views: shift+1 front, shift+4 right, shift+5 top, shift+7 iso.
  - A browser region capture comes back at the display's native density (about 2.4 px per CSS px here), so tiles stitch into a sharp large image.
  - Move the pointer off the canvas first: hover highlights parts.
  - Each named view re-zooms to fit.

## Small detail features (2026-12-15, EYOU RP90L vendor match)

- **A sketch circle's diameter dimension can fail with "A dimension cannot be created between these items"** when the circle overlaps part edges. Instead, use the circle only for its centre point and cut with Hole (Simple, custom diameter, "Start from sketch plane", Blind). If Hole's preview points out of the part, use the flip arrow next to Termination. The flip can also clear Merge scope, so check that field again.
- **Hole fails with "Hole creates invalid geometry"** when the hole is exactly tangent to a face, for example a Ø2 hole whose edge touches the OD. Move the centre to break through cleanly, or keep it clear of the face.
- **Feature mirror of a Hole failed.** Mirror the circle in the sketch instead: search for the sketch "Mirror" tool, click the mirror line first, then the circle, and add the new centre point to the same Hole. A feature Circular pattern of the Hole then works. Use a skeleton mate connector as the pattern axis.
- **Dimension inputs open with the value selected:** type the new value straight away. Pressing cmd+a first can select the page instead, and the edit is lost.
- **Fields shift between dialogs.** An Offset tick or a Blind depth moves the rows below it, so a typed value can land in the wrong field (Angle instead of Instance count). Read the dialog again after each change.
- **An uploaded import does not show in the tab bar until the page is reloaded.** Check the notifications panel (it lists each import's steps) before uploading again.
- **Version descriptions refuse `>` and `<`** ("Description cannot contain HTML"). Write "to" instead of an arrow.

## Sketch seeds, patterns and holes on an existing part (2026-12-15, EYOU RP90L V6 polish)

- **Check every hole seed with the status-bar readout.** Select a sketch point and the bar at the bottom right shows `Point: X Y Z`. In one sketch a "33" dimension looked right, yet the point sat at Y 31.35. Read the coordinates before you cut.
- **The origin pixel is crowded.** Lines drawn "from the origin" often start on a nearby endpoint instead, so the click lands on that endpoint and a dimension from it measures the wrong thing. Dimension from the Origin row in the feature list instead (point to the axis line), then read the point again.
- **A sketch circular pattern's centre is wherever the seed started, and nothing constrains it.** If the seed line did not start exactly on the origin, every instance is off. For exact pitch-circle features, cut one seed with Hole and use a feature Circular pattern ("Feature pattern"). For the axis, pick a circular part edge such as the OD rim, not a sketch line.
- **Hole "Start from part" fails when the sketch plane lies inside material.** For example, with bosses 0.05 proud of the sketch plane, the preview runs from the far side of the part. Use "Start from selected plane" and pick the boss top or post end face. For a countersink on the far face of a plate (screws from behind), pick that face too.
- **The countersink diameter must exceed the hole's clearance diameter.** A tapped M2.5 shows a 2.7 clearance, so a 2.6 countersink goes red. Use 2.9 or more.
- **Hole leaves Merge scope empty when the sketch is on a default plane of a one-part studio.** The feature turns red. Click the Merge scope field, then the part in the view.
- **Wait about 1 s between dimension picks.** Fast clicks give "A dimension cannot be created between these items". The same picks then work with pauses: `d`, first entity, wait, second entity, wait, place.
- **Preselect the plane before clicking Sketch.** Clicking Sketch first can scroll the feature list, so the click meant for "Top" lands on "Right".
- **Do not rename a feature by typing into its dialog title.** If the title has not taken focus, the letters reach the canvas as shortcuts and open other tools (one opened a Revolve). Use right-click › Rename in the feature list instead.
- **Show a hidden sketch with right-click › Show.** In a narrow feature list the eye icon sits further right than it looks, at about x 185.
- **To change several standard-content screws:** right-click one › "Select instances with same configuration", right-click again › Edit standard content instance, change the length, press Update, then ✓. All selected instances change.
- **Create version is the second icon in the left rail.** The first icon is Versions and history. The count in the top bar is not the version count. The Named views list can show "No views created" and still refuse a name as "already in use".
- **Changing a part's hole style breaks fasteners mated to those hole edges.** Switching the output cap's plain holes to countersinks turned their three Fastened mates red. Re-mate after any hole-style change, and check Mate features for red icons.
- **Edit standard content cannot change the Component** (cap head to countersunk head): the field is greyed out. Delete the instances and insert the new type. With form_input, set the Component, then the Size, wait for the list to reload, and only then set the Length. Otherwise the size quietly stays at its old value; check the inserted part's name, for example "…M2x0.4 x 5".
- **Replicate across separate pockets:** each counterbore floor is its own face, so "Match edges on face" finds only one. "Match edges on plane" with one pocket floor finds all 12. Delete the old Replicate after moving its seed; it goes red as soon as the seed's mate changes.
- **Picking a hole edge through a pocket can grab the part underneath.** The tapped hole in the housing below won over the ring's own edge, and the connector name in the mate dialog showed "Housing". Hide the part underneath for that pick. For a screw's own connector, pick its "Near" row in the instance list rather than clicking the screw.
- **A screw that goes in from the far side lands upside-down.** Use the mate's flip-primary-axis button, then tune the Z offset in a section view. The offsets that gave a flush head here were: ISO 10642 M2 −2.0 and M2.5 −2.6 against the countersink's top rim.
- **A section view is not saved with the document**, and after a reload it comes back off. A section on the Front plane keeps the back half, so look from Back (shift+2) to see the cut.

## Lessons from the RP70H follower build (2026-12-16, side session)

- **Use real sketch lines to close a region.** "Use" on derived skeleton curves can pick short segments split by other derived sketches' points, leaving open ends. Derived curves alone never close a profile. Draw your own lines snapped onto the derived vertices.
- **Where you place a dimension sets its type.** Placed between the two points' y values it is a vertical distance; placed outside, it is aligned. Escape does not cancel a dimension that is already placed.
- **A duplicated Part Studio keeps the source's hidden state.** Derived sketches hidden in the source stay hidden in the duplicate. Show them in the expanded Derive feature before picking.
- **Choosing a feature-pattern axis by clicking a model face** adds that face's feature to "Features to pattern". Use a derived line, a circular edge or the Output connector row instead.
- **Annular parts are fastest as an offset plane, two diameter circles and an extrude.** Duplicate a finished tab, then edit the offset, the two diameters and the depth.
- **The scroll wheel zooms only about 2 % per tick.** "Zoom to selection" on a sketch line is the quick way in.
- **When a sketch region lies on a part face, clicking it in Extrude picks the face.** Use right-click › Select other… › "Face of Sketch N".
- **Ticking "Starting offset" in Extrude resets New/Add to New.** Set Add again afterwards.

## FeatureScript pasted through the browser, and native holes on derived skeletons (2026-12-16, EYOU RP50H and RP70H V3)

- **Paste FeatureScript with the clipboard.** Copy the file with `pbcopy`, click in the Feature Studio editor, then press cmd+a and cmd+v, then Commit. 26 kB went in whole. This is simpler than passing a huge string to the editor's `setValue`.
- **Compile and regeneration errors show only in the FeatureScript notices panel** (the `{!}` icon at the top right), not as editor annotations. Close that panel before you click the tab bar: while it is open, the tabs sit higher on the screen.
- **`box` is a reserved word** (use another map key). **`Z_AXIS` already exists in the standard library** ("Duplicate top-level symbol"), so give your own constants a prefix.
- **"Parent Id … used at two non-contiguous points in operation history":** every child of one id must be created in an unbroken run. Put each operation's ids under its own sub-id (`pid + "o3" + "t"`, `pid + "o3" + "cut"`). To find the part afterwards, query `qBodyType(qCreatedBy(pid, EntityType.BODY), BodyType.SOLID)`, and subtract the live tool with `qSubtraction`.
- **A Part Studio feature whose dialog shows an error is dropped if you leave it unconfirmed.** Fix the code, Commit, then insert the feature again.
- **Hole picks land on derived skeleton points that sit under your own sketch points.** A tapped hole ignores those picks ("Some selections did not produce holes"). Put each hole type's points in a sketch of their own, then click that sketch in the feature list: the field reads "Vertices of Sketch N".
- **The sketch point tool can create nothing** if you click straight after choosing it. Wait about 1 s after picking the plane and again after choosing the tool. An empty sketch has no blue under-defined marker in the list.
- **`h` and `v` constrain a point horizontal or vertical to the origin.** Select the point, then the origin, then press the key. Add a distance dimension and the seed is exact. A feature Circular pattern then spaces the rest.
- **Hole field positions change as the dialog fills.** Merge scope fills in, a red error clears, the Blind depth row appears. Zoom on the dialog after each change before the next triple-click. A misplaced click can clear the sketch-points field.
- **The hole countersink must be larger than the first diameter the dialog shows** (2.2 for a tapped M2, 1.7 for M1.6). Otherwise the field goes red.
- **The tip-angle dropdown in Hole has a "Flat" choice** for flat-bottom pin holes.
- **Typing into "Search tools" when it does not have focus fires shortcuts** (`f` fits the view, `s` starts a sketch). Click the Search tools button through its page reference first.
- **Escape closes the whole Insert dialog**, including Standard content. Close only the popup toolbar by clicking elsewhere in the dialog.
- **Isolate can block mate picks on the isolated part.** The transparent parts in front swallow the clicks. Hide the parts in front instead: select their rows with cmd-click, press `y`, and press shift+y to show them again.
- **A section view in an assembly with no planes:** click a cylindrical part face (the housing OD). The section then cuts through that face's axis.
- **ISO 10642 M2 from the far side of a 1.5 plate:** flip the primary axis, then set the Z offset to −2.0 against the countersink's outer edge for a flush head (as on the RP90L).

## FeatureScript reading a derived skeleton (2026-12-16, EYOU RP50H V2)

- **Derived sketch entities have no usable names:** `getProperty(NAME)` fails on them, and each circle or line comes in as its own wire or point body. Find each value by geometry instead: lines on a given plane, circles of a given diameter on a face plane, mate connectors on the axis.
- **`qEverything(BODY)` also returns the default planes as sheet bodies, with ±75 mm edges.** Subtract sheets as well as solids and composites before reading the skeleton.
- **`as` is a reserved word**, like `box`.
- **A throwaway probe feature shows what a derive brings in.** Have it `println` every body's circles, lines, isolated points and mate connectors. The output appears in the FeatureScript notices panel, which get_page_text can read.
- **Drag a Derive feature above a FeatureScript feature in the list** so the script sees the skeleton.
- **Moving a sketch pattern seed onto a new pitch circle:** the seed and its copies often carry hidden coincidents with the old construction circle, and adding a dimension then makes the sketch fail to solve. Deleting the seed and its copies is quicker: redraw one circle, add vertical-to-origin or coincident-to-a-construction-line plus a distance, then make a new sketch Circular pattern. In that tool, click the centre, then click empty space to commit; Return or Escape cancels the preview.
- **To make a dense sketch readable**, hide the other sketches (select the rows, right-click › Hide) and press `f`. The scroll wheel barely zooms.
- **A circle centre placed near a construction line may not snap to it.** Read the angle back, for example from the FeatureScript output, and add the coincident explicitly.

## Edit-loop test (2026-12-16, method trade round 2b)

- **The STEP Update route that worked:**
  1. Tab manager (bottom-left icon) › CAD Imports folder › right-click the .step › Update...
  2. Set the file on the second hidden file input (the one that appears after the menu click).
  3. The Part Studio rebuilds in about 10 s and keeps its tab.
- **Mass properties is the bottom-right icon in a Part Studio.** Pick the part from the Parts list, then read the Volume row.
- **The Import dialog's Import button moves after you choose "Combine to a single Part Studio".** A fixed-coordinate click can miss it and nothing imports. Click it by its page reference instead, and check the notifications panel for a new "Import …" entry.
- **An open tab manager moves the Feature Studio's Commit button.** A paste then stays uncommitted: the tab title shows a leading `*`. Close the tab manager before you commit, and check the title for the `*`.

## Native part from a variable skeleton in the browser (2026-12-16, method trade round 3)

- **Feature and sketch dialogs can be dragged by their header.** Move the dialog off the area you are drawing in (for example below the X axis when only v ≥ 0 matters); it stays there for later dialogs.
- **`r` is the centre-point rectangle, `g` the corner rectangle.** A centre rectangle drawn with "corner" clicks comes out twice the size around the first click.
- **A sketch hides itself after its first extrude.** Right-click › Show brings it back, and it then stays visible for the following extrudes from the same sketch. The eye icon position moves as the list scrolls, so a fixed-position eye click often misses.
- **Sketch fillet:** pick the fillet tool, click the vertex, press Return to open the radius box, type the radius, Return. Without the first Return only a preview appears.
- **A sketch region narrower than about 10 px cannot be picked:** the click takes the edge instead and Extrude switches to Surface. Zoom in first, or keep thin strips out of shared sketches.
- **A region that looks closed may not be.** A line end that stopped a fraction of a millimetre short, or a closing line that snapped to an edge midpoint, leaves the region unpickable or merges it with its neighbour; one such merge made an extrude cut the whole outer region. Check that the region is shaded before leaving the sketch, and pick regions with a preview screenshot.
- **Constraining a sketch line on an offset plane to the skeleton's construction line fails** ("Sketch could not be solved"), also on the Front plane. Pick Origin in the feature list instead (select the sketch entity, scroll the list up, shift-click Origin, then the constraint key).
- **If a dimension's value box did not open, the typed value goes to the canvas as shortcuts:** digits switch the view (one turned it to Left). `shift+5` then `f` restores a fitted Top view.
- **Clicking a feature-list row can scroll the list first,** so a double-click to edit a variable opens the wrong row. Scroll the list to the top, then double-click by position.
- **A hidden default plane is not taken as a mirror plane by clicking its row.** Type its name in the feature filter, right-click › Show, then click the row with the plane field active.
- **Dimension expressions take trigonometry:** `#rb*cos(15deg)` and `#rb*sin(15deg)` place a hole seed on a variable bolt circle without a construction line.
- **A driving-variable change can rebuild with no error and a wrong part.** Changing the skeleton length made a multi-region extrude re-resolve to a different region (volume dropped instead of rising). Read the volume after every skeleton edit; prefer one sketch per extrude for anything that moves with the skeleton.

## FeatureScript part from a variable skeleton (2026-12-16, method trade round 3)

- **A new Feature Studio opens on the current std version** (3149 here). Match the header of a pasted file to it, or the editor keeps your older version.
- **Pocket corner radii in FeatureScript:** build each cut tool as a prism, fillet its convex edges that run along the cut direction (`evEdgeConvexity` plus a line-direction test), then subtract. Those edges are the pocket's inside corners. Wrap the fillet in `try silent` with smaller radii as fallbacks.
- **Per-stage `println` of `evVolume`** shows which step disagrees with an expected volume. `reportFeatureInfo` with the volume puts a quick check in the feature dialog's banner.
- **Reading long notices output:** get_page_text can miss the panel. A page script that returns the text of the element containing the printed lines reads it whole.
- **After the browser window changes size, re-screenshot before fixed-coordinate clicks.** A click meant for the notices icon opened the variable table instead.
- **Distance from a hole's axis to a point:** select the hole edge, then the bottom-right measure icon. It shows only while something is selected. That opens a Measured variable: choose Distance, pick the edge and the Origin, and tick "Use axis". The distance and its dx/dy/dz are in the dialog's (hidden) fields, which a page search reads. Cancel the feature afterwards so nothing is added. A plain edge plus Origin selection shows only the diameter, and "Minimum" without "Use axis" measures to the edge.

## STEP edit loop from a variable skeleton (2026-12-16, method trade round 3, build123d)

- **A STEP Update can be done in one batch:** CAD Imports folder in the tab bar › right-click the STEP tab › Update... › set the file on the second hidden file input, wait about 10 s. The STEP tab is renamed to the new file's name; the Part Studio tab and the part keep theirs.
- **A STEP import does not follow the skeleton.** The script's driving value and the skeleton variable are two separate edits that nothing checks against each other. Check the skeleton after the change (select its line: the readout gives the length).
- **The Mass properties panel opens with the last selection.** Clicking the part again then removes it and the fields go blank. Read the panel first, and click the part only if Volume is empty.
- **Clicks sent back to back with no wait can be dropped** (an edge pick, then a shift-click on Origin). Put a 1 s wait between selection clicks.
- **Shift-click in the feature list selects a range**, not one extra item. To add Origin to an edge selection, select the edge in the view first, then shift-click Origin right after it (it worked that way), or use the Measured variable's entity field.
- **Checking a move along X:** a Measured variable (Distance, Minimum) from an end edge to the Origin fills hidden dx/dy/dz fields that a page search reads. Cancel the feature afterwards.
- **The part's context menu changes once a material is set** ("Assign material" becomes "Edit material" and the rows shift). A fixed-position click meant for Edit appearance opened Copy part (a Transform). Take a screenshot of the menu before clicking.

- **Assembly insert, many parts (2026-12-16):** clicking single parts in the Insert dialog placed some small parts away from their Part Studio positions, and fast consecutive clicks were dropped. Clicking the whole Part Studio row inserts every part where it sits in the studio, so split the parts into one Part Studio per rigid group (a FeatureScript choice per side) and insert each studio whole.
- **FeatureScript MCP `test_featurescript` (2026-12-16):** the lambda is called as `(context, <map>)`, not `(context, id)` as the tool text says, so `id + "x"` fails. Make your own with `const id = newId() + "tp";`. Each call costs 3 API calls even when it fails, and `get_api_usage` lags by about one call. Doc search and usage reads measured 0; `create_geometry` measured 10.
- **Id parents must be contiguous (2026-12-16):** every op under `id + "add"` has to run in one unbroken stretch. A boolean or chamfer with another id in between throws "Parent Id … used at two non-contiguous points in operation history" at the next op under that parent. Put each phase's ops, booleans included, under one parent.

## STEP import loop, single part (2026-12-16, method trade round 4, build123d)

- **In a Part Studio the Create version icon is the top icon of the left rail** (tooltip "Create version..."); hover to confirm before clicking. Its dialog preselects the name (V1, V2…): triple-click, type, Create.
- **Mass properties value without a screenshot:** open the panel, then a page search for "Volume textbox" returns the value as text (e.g. "53131.767 mm3").
- **A new Part Studio from "Combine to a single Part Studio" appears in the tab bar without a reload** in this run, next to a CAD Imports folder tab; the import took under 10 s for a 208 KB STEP.
- **If the browser window changes height mid-run, every fixed position from an earlier screenshot is off** (the tab bar moved about 30 px). Read `innerWidth x innerHeight` before a run of fixed clicks.

## FeatureScript dialog edit loop (2026-12-16, method trade round 4, featurescript)

- **`reportFeatureInfo` with the volume makes each dialog edit self-checking:** type the value, press Tab, and the banner above the dialog shows the new volume before you accept. The banner covers the dialog's green check; close the banner (its ×) first, then click the check.
- **When the connection drops, the page keeps showing the model but saves and dialogs stop.** Signs: "Poor connection" at the bottom left, the rail's Create version icon does nothing, the Versions panel spins, "Document tabs failed to load. Error code -1". Wait until the network is back, then reload; features accepted before the drop were kept.
- **The Versions and history panel has its own Create version icon** (first icon in the panel header). With the panel open the dialog layout is fixed (name box, Create button), so a version can be made in one batch of clicks.

## Native variable-driven part (2026-12-16, method trade round 4, native)

- **Some tools only start from a page-reference click.** Clicking a toolbar dropdown item by coordinates (Variable, Circular pattern) closed the menu and started nothing; a Search tools result did the same for Circular pattern. Opening the dropdown, finding the item ("Circular pattern") by page search and clicking its reference worked every time. Once Variable has been used, its own toolbar icon appears and works.
- **Never click a page reference that the search reports as hidden.** A hidden "Chamfer" reference resolved to the top-left corner, hit the Onshape logo and left the document. Chamfer has its own toolbar icon next to Fillet.
- **Hole "Start from sketch plane" on the Top plane drills along +Z** (into a part that sits on +Z). Flipping it makes it miss: the only signs are a red Merge scope and a red feature in the list. Extrude › Remove from the same plane defaults to −Z instead and needs the flip.
- **Hole depth is the full-diameter depth;** the 118° point is added below it (a 4-deep dowel and a 12-deep rod hole matched the expected volume exactly).
- **Extrude starting offset takes a variable** (`#t`). Features stacked on a plate this way follow a thickness change with no other edit; a cut with a fixed numeric offset keeps its floor where it is.
- **A dimension placed near the right edge of the canvas** can land on the right-hand panel icons and open a side panel; the typed value then goes to the page as shortcuts.
- **Dimension to the origin:** clicking the Origin row in the feature list as the second entity did not register (the dimension measured the first entity alone); clicking the origin glyph in the view did.
- **Read a volume after a variable edit in one batch:** double-click the variable row (its value is preselected), type the value, Tab, accept, click the part in the Parts list, click the Mass properties icon, then a page search for "Volume textbox".
