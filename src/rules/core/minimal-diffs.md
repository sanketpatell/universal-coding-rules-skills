---
id: minimal-diffs
title: Minimal Diffs & Strict Scoping
description: Keep all code changes strictly scoped to the requested task; forbid unsolicited formatting sweeps or unrelated refactors.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Minimal Diffs & Strict Scoping

Every line changed in a diff increases review surface and regression risk. Change only what is strictly required to fulfill the task.

## Rules

1. **Touch only relevant files and symbols.** Do not modify unrelated functions, imports, comments, or configuration files.
2. **No drive-by formatting.** Preserve the existing file's formatting, quote style, semicolons, and indentation—even if it differs from your preference—unless a formatter is explicitly requested.
3. **No unsolicited refactors.** Do not rename variables, extract helpers, or reorganize modules outside the scope of the current task. If you notice technical debt, mention it in your final summary instead of editing it inline.
4. **Match local conventions.** Follow the idioms, naming patterns, and architecture already established in the surrounding codebase.
5. **Keep PRs atomic.** A bug fix must not bundle a feature; a feature must not bundle a dependency upgrade unless directly required.

## Self-Check Before Finishing

- Review `git diff` (or your edits) line by line.
- Remove any leftover debug logs, commented-out code, or accidental whitespace changes.
- Verify every hunk directly serves the user's request.
