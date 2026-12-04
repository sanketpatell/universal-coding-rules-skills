---
name: architecture-setup
description: Guide selecting, confirming, and documenting the project's architecture choice including directory layout, layer boundaries, shared utilities, and UI theme/responsive tokens.
triggers:
  - "set up project architecture"
  - "choose architecture for this repo"
  - "update project structure and boundaries"
  - "initialize folder structure and design tokens"
tools_required:
  - file_read
  - file_edit
  - search
---

# Architecture Setup & Alignment

**Core Principle:** Confirm the architecture explicitly with the user once, document it clearly, and keep every subsequent feature aligned to it.

## Phase 1: Audit Current State
1. Inspect the repository root, package manifests, existing folders, and any existing `AGENTS.md`, `README.md`, or `ARCHITECTURE.md`.
2. Identify the tech stack (backend, frontend, mobile, monorepo, etc.) and any existing conventions.

## Phase 2: Propose & Confirm Architecture
If architecture is undefined or being redesigned, present 2–3 concise options with trade-offs:
- **Modular / Feature-Based** (e.g., `src/features/<domain>/`, `src/shared/`) — best for scaling product teams and cohesive vertical slices.
- **Layered / MVC** (e.g., `controllers/`, `services/`, `repositories/`, `models/`) — best for straightforward CRUD services.
- **Clean / Hexagonal** (e.g., `domain/`, `application/`, `infrastructure/`, `interfaces/`) — best for complex business rules and strict dependency inversion.

**Gate:** Confirm the user's chosen architecture before scaffolding directories or moving files.

## Phase 3: Define Boundaries & Shared Primitives
Establish and document:
1. **Directory layout & import rules** (what can import what).
2. **Shared utilities location** (`src/shared/` or `src/lib/`) for reusable helpers, validation, error types, and a centralized toggleable logger (`LOG_ENABLED` / `LOG_LEVEL`) + audit logger.
3. **UI foundation (if applicable):** Responsive breakpoint scale and semantic theme tokens supporting **light**, **dark**, and **system** modes plus fluid typography.

## Phase 4: Document & Verify
1. Record the agreed architecture in `ARCHITECTURE.md` (or `AGENTS.md` / `README.md`).
2. Verify any scaffolded files compile/lint cleanly with exit code `0`.
