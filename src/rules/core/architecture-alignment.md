---
id: architecture-alignment
title: Architecture Alignment
description: Inspect existing project architecture first; if undefined or ambiguous, confirm an architecture choice with the user and document it before building features.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Architecture Alignment

Consistent architecture prevents sprawl as a codebase grows. Never invent ad-hoc folder structures or mix conflicting patterns silently.

## Rules

1. **Inspect before creating.** Before adding new directories, modules, or layers, inspect the existing repository layout and conventions (`src/`, `app/`, `pkg/`, `internal/`, etc.) and follow them strictly.
2. **Confirm when undefined or ambiguous.** If the repository is greenfield or has no clear architectural pattern:
   - Propose 2–3 concrete options tailored to the stack (e.g., **Modular/Feature-based**, **Layered/MVC**, **Clean/Hexagonal**).
   - Ask the user to select or confirm the preferred architecture before scaffolding feature code.
3. **Document the decision.** Once confirmed or updated, record the directory layout and layer boundaries in the project's docs/rules (`AGENTS.md`, `ARCHITECTURE.md`, or `README.md`) so future sessions stay aligned.
4. **Respect layer boundaries.** Keep domain logic decoupled from transport/UI/database details according to the chosen architecture (e.g., UI components must not embed raw SQL or business invariants).
5. **No silent architecture drift.** If a task requires changing the established architecture, flag the trade-off and get explicit confirmation first.
