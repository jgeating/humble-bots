# Onshape Keyboard Shortcuts & Productivity Layout

Factory-default Onshape bindings (`Shift + /` or `?` opens the live map inside Onshape). See [`ONSHAPE.md`](../../ONSHAPE.md) for assembly micro-mechanics and custom `S`-toolbar recommendations.

---

## 1. Global & Navigation Shortcuts

| Action | macOS Shortcut | Windows / Linux Shortcut | Description |
| :--- | :--- | :--- | :--- |
| **Shortcut Toolbar** | `S` | `S` | Contextual popup toolbar at cursor (Sketch, Part Studio, Assembly, Drawing) |
| **Search Tools** | `Option + C` | `Alt + C` | Fast command search (remap on macOS if `ç` conflicts) |
| **Select Other** | `` ` `` (backtick) | `` ` `` (backtick) | Cycle overlapping/occluded faces, edges, or mate connectors under cursor |
| **Keyboard Map** | `Shift + /` (`?`) | `Shift + /` (`?`) | Opens full interactive Onshape shortcut map |
| **Rotate View** | Right Mouse Button drag | Right Mouse Button drag | Rotate 3D viewport |
| **Pan View** | `Ctrl + Right Mouse` or Middle Mouse | `Ctrl + Right Mouse` or Middle Mouse | Pan 2D/3D viewport |
| **Zoom View** | Scroll wheel | Scroll wheel | Zoom in/out at cursor position |
| **Zoom to Fit** | `F` | `F` | Fits entire model to viewport |
| **View Normal To** | `N` | `N` | Orients view perpendicular to selected face/sketch plane |
| **Isometric View** | `Shift + 7` | `Shift + 7` | Resets viewport to standard isometric orientation |
| **Section View** | `Shift + X` | `Shift + X` | Toggles dynamic section clipping plane |

---

## 2. Sketch Mode Shortcuts

| Command | Shortcut | Function |
| :--- | :--- | :--- |
| **New Sketch** | `Shift + S` | Create sketch on selected plane/face |
| **Line** | `L` | Activate line tool |
| **Line ↔ Tangent Arc** | `Shift + A` | Toggle between Line and Tangent Arc while drawing |
| **3-Point Arc** | `A` | Sketch 3-point arc |
| **Center Point Circle** | `C` | Circle by center and radius |
| **Corner Rectangle** | `G` | 2-point corner rectangle |
| **Center Point Rectangle** | `R` | Centered rectangle |
| **Dimension** | `D` | Smart dimension tool |
| **Construction Line** | `Q` | Toggle construction geometry |
| **Trim** | `M` | Trim sketch curves to nearest boundary |
| **Project / Use** | `U` | Project 3D edge into active sketch |
| **Coincident Constraint** | `I` | Constrain point to point or point to curve |
| **Horizontal / Vertical** | `H` / `V` | Horizontal or vertical alignment constraint |
| **Equal Constraint** | `E` | Equal length / radius constraint |
| **Parallel Constraint** | `B` | Parallel line constraint |
| **Tangent Constraint** | `T` | Tangent arc/line constraint |

---

## 3. Part Studio & Surfacing Shortcuts

| Command | Default Shortcut | Function |
| :--- | :--- | :--- |
| **Extrude** | `Shift + E` | Boss/cut/surface extrude (commits active sketch automatically) |
| **Revolve** | `Shift + W` | Revolve sketch around axis (commits active sketch automatically) |
| **Fillet** | `Shift + F` | Round edges or faces |
| **Explicit Mate Connector** | `Ctrl + M` | Create explicit Mate Connector (physical `Control + M` on macOS too; `Cmd + M` minimizes browser) |
| **Show Curvature** | `Shift + C` | Toggle curvature combs / surface curvature visualization |
| **Commit & Repeat** | `Shift + Enter` | Accept current feature dialog and immediately reopen the same tool |
| **Clear Selection** | `Spacebar` | Clear all active graphics selections |
| **Hide / Show Entity** | `Y` / `Shift + Y` | Hide hovered/selected entity (`Y`) or show hidden entity (`Shift + Y`) |
| **Hide All Planes** | `P` | Toggles visibility of all reference planes |
| **Hide Mate Connectors** | `K` | Toggles visibility of all mate connectors |
| **Hide All Construction** | `Shift + P` | Hides all sketches, planes, curves, and origin (`Chamfer`, `Shell`, `Boolean` are unassigned by default; bind via *Preferences → Keyboard shortcuts*) |

---

## 4. Assembly Mode Shortcuts

| Command | Default Shortcut | Function |
| :--- | :--- | :--- |
| **Fastened Mate** | `M` | Open Mate dialog defaulted to Fastened Mate (switch *Mate type* inside dialog, or put `Revolute` / `Slider` on `S`-toolbar) |
| **Explicit Mate Connector** | `Ctrl + M` | Create explicit Mate Connector (physical `Control + M` on macOS too; `Cmd + M` minimizes browser) |
| **Flip / Reorient Mate** | `A` / `Q` | Flip primary Z-axis (`A`) or rotate secondary X/Y orientation (`Q`) inline |
| **Face-Inference Lock** | Hold `Shift` | Lock hover inference to current face so you can pick buried hole/slot centers |
| **Insert Parts / Assemblies** | `I` | Open Insert dialog for parts, subassemblies, sketches, or surfaces |
| **Isolate** | `Shift + I` | Keep selected instances opaque and ghost all surrounding assembly parts |
| **Toggle Snap Mode** | `Shift + S` | Toggle drag-and-snap automatic mating in Assembly tab |
| **Show / Hide Mates** | `J` | Toggle visibility of mate indicators in viewport |
| **Show / Hide Mate Connectors** | `K` | Toggle visibility of mate connectors in viewport |
| **Group / Replicate** | *(Unassigned)* | Prime candidates to place on Assembly `S`-toolbar or custom single-key bindings |
