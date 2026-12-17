---
name: improve-codebase-architecture
description: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
disable-model-invocation: true
---

# Improve Codebase Architecture

Surface architectural friction and propose **deepening opportunities**: refactors that turn shallow modules into deep ones. The aim is testability and AI-navigability.

This command is _informed_ by the project's domain model and built on a shared design vocabulary:
- Call the Skill tool with "codebase-design" for the architecture vocabulary (**module**, **interface**, **depth**, **seam**, **adapter**, **leverage**, **locality**) and its principles.
- The domain language in `GLOSSARY.md` gives names to good seams; ADRs in `docs/adr/` record decisions this command should not re-litigate.

## Process

### 1. Explore
- Decisions on where to look based on hot spots and friction.
- Read domain glossary and ADRs first.
- Note shallow modules, leaked seams, and testability barriers.

### 2. Present candidates as an HTML report
Write a self-contained HTML file to OS temp directory.
Render a card for each candidate with files, problem, solution, benefits, and before/after diagram.

### 3. Grilling loop
Call the Skill tool with "grilling" to walk the decision tree with the user.
Update domain model and ADRs as decisions crystallize.
