# Enterprise Settings & Collaborator Distribution Guide

This directory manages Onshape standards, templates, custom property schemas, material libraries, and collaborator onboarding settings.

---

## 1. Directory Structure

```text
settings/
├── material_libraries/        # Custom material property tables
│   └── custom_materials.csv
├── drawing_templates/         # DWT templates, border definitions & title blocks
│   └── standards_guide.md
├── custom_properties/         # Metadata schemas & property definitions
│   └── metadata_schema.json
└── shortcuts/                 # Recommended shortcut maps & productivity layouts
    └── keyboard_shortcuts_reference.md
```

---

## 2. Company & Enterprise Distribution Checklist

When standardizing Onshape across a team or collaborator base:

1. **Company Preferences (Admin Level)**:
   - Enforce default units (mm / in, degrees, kg / lb).
   - Specify decimal precision for modeling and drawings.
   - Lock drawing standard: ANSI (ASME Y14.5) or ISO (ISO 1101).

2. **Custom Material Libraries**:
   - Upload `.csv` material libraries to a centralized, shared Company Materials document.
   - Distribute permissions (Read-only for engineering team).

3. **Standard Drawing Templates (`.dwt`)**:
   - Establish corporate borders (A, B, C, D / A4, A3, A2, A1).
   - Automate title block property mapping (`${description}`, `${partNumber}`, `${revision}`, `${material}`).

4. **Release Management & Workflows**:
   - Configure Release Management workflows (Pending, In Review, Approved, Rejected).
   - Require release candidates before exporting production files.
