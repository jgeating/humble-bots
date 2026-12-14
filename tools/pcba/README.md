# Centralized PCBA & Electronics Architecture

Single source of truth for electronic hardware design assets, KiCad 9 libraries, stackups, and fabrication pipelines.

## Subdirectories

### `libraries/`
- **`symbols/`**: Central `.kicad_sym` symbol libraries for custom ICs, connectors, and passives.
- **`footprints/`**: Central `.pretty` footprint libraries with verified pad geometries and courtyard clearances.
- **`3dshapes/`**: Verified STEP/WRL 3D models for component rendering and mechanical clearance checks.

### `templates/`
- Standard PCB stackups (JLCPCB 2-layer, 4-layer JLC04161H-7628, 6-layer 7628).
- DRC and ERC rulesets matching vendor capabilities (min trace/space, annular ring, drill sizes).

### `tools/`
- Automated headless DRC runner scripts (`kicad-cli`).
- Turnkey manufacturing release packagers (Gerber, drill, BOM, and CPL generation for JLCPCB / PCBWay).
