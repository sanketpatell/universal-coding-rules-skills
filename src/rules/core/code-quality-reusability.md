---
id: code-quality-reusability
title: Code Quality & Reusability
description: Enforce clean modularity, small focused functions, DRY discipline, and extracting repeated helpers into shared universal utilities.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Code Quality & Reusability

Write clean, modular code that is easy to read, test, and reuse across the codebase.

## Rules

1. **Single-responsibility functions.** Keep functions small and focused on one clear job. Avoid deeply nested conditionals—use early returns/guard clauses.
2. **DRY with judgment.** When the same logic, formatting, validation, or data transformation appears in 2+ places, extract it into a shared utility module (e.g., `utils/`, `lib/`, `shared/`) rather than copy-pasting.
3. **Reuse before reinventing.** Before writing a new helper, search the codebase for an existing utility, hook, or component that already solves the problem.
4. **Pure, composable helpers.** Prefer pure functions with explicit inputs and outputs over hidden state or side effects so shared utilities are trivially testable.
5. **Clear boundaries over premature abstraction.** Do not force unrelated behaviors into one overly generic function with 10 boolean flags; share cohesive primitives instead.
6. **Self-documenting names.** Choose descriptive names for functions, types, and constants; reserve comments for *why* (invariants, trade-offs), not *what*.
