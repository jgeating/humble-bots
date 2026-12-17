---
name: onshape-settings-distribution
description: >-
  Use this skill when capturing, configuring, or distributing Onshape enterprise settings, company preferences, custom drawing templates (DWT), custom material libraries, metadata schemas, or keyboard shortcuts.
---

# Onshape Settings & Distribution Skill

This skill provides procedures for standardizing CAD environments and distributing configurations across engineering teams and external collaborators.

## Assets & Templates
- [Settings Guide](../../../cad/settings/README.md): Step-by-step rollout protocol.
- [Custom Material Library](../../../cad/settings/material_libraries/custom_materials.csv): CSV template with densities, moduli, and tensile limits.
- [Metadata Properties Schema](../../../cad/settings/custom_properties/metadata_schema.json): Standardized Part Number, Revision, and Lifecycle definitions.
- [Shortcuts Guide](../../../cad/settings/shortcuts/keyboard_shortcuts_reference.md): Recommended key bindings and navigation tips.

## Standardization Checklist
1. **Units & Precision**: Standardize on metric (mm) or imperial (in) at the Company Preferences level.
2. **Centralized Material Library**: Distribute read-only shared company material libraries.
3. **Drawing Templates (`.dwt`)**: Ensure borders auto-populate part numbers, revisions, descriptions, and materials from Part Studio metadata.
4. **Release Management**: Set up release candidate workflows and sign-off gates.
