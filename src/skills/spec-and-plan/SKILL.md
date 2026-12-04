---
name: spec-and-plan
description: Clarify ambiguities first, then produce a concise technical specification and atomic task breakdown before writing implementation code.
triggers:
  - "plan this feature"
  - "write a spec before coding"
  - "design and break down this task"
  - "architect a multi-file change"
tools_required:
  - file_read
  - search
---

# Spec & Plan Before Coding

**Core Principle:** Resolve ambiguity on paper (cheap) before writing code (expensive).

## Phase 1: Explore & Clarify
1. Read the relevant existing files, interfaces, tests, and conventions in the codebase.
2. Identify open questions, edge cases, and non-obvious trade-offs (e.g., API contract, backward compatibility, error states, performance limits).
3. If critical requirements are ambiguous, ask concise, targeted clarifying questions before designing. If reasonable defaults exist, state your assumptions explicitly.

## Phase 2: Concise Technical Spec
Write a short, high-signal spec covering:
- **Goal & Non-Goals:** What is in scope and explicitly out of scope.
- **Data & Interface Changes:** Exact types, endpoints, CLI flags, or schema changes.
- **Edge Cases & Failure Modes:** How invalid input, retries, or partial failures behave.
- **Verification Strategy:** Which unit, integration, or manual checks will prove correctness.

## Phase 3: Atomic Task Breakdown
Break the implementation into small, ordered, independently verifiable steps:
1. Each step lists the exact file(s) to create or modify.
2. Each step has a concrete "done" criterion (e.g., test passes, compiles cleanly).
3. Order tasks to de-risk unknowns early (core types/contracts → core logic → wiring → tests).

## Gate
- Do not write implementation code until the spec and task list are reviewed or clearly confirmed.
