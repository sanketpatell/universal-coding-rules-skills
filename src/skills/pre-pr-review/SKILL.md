---
name: pre-pr-review
description: Multi-axis pre-merge code review audit covering correctness, edge cases, reusability, UI responsiveness/theme tokens, security, tests, and diff scope.
triggers:
  - "review my changes before PR"
  - "pre-PR audit"
  - "check this diff before merging"
  - "self-review this branch"
tools_required:
  - file_read
  - terminal
  - search
---

# Pre-PR Review Audit

**Core Principle:** Catch defects, duplication, UI regressions, security gaps, and noisy diffs locally before a human reviewer ever sees the PR.

## Step 1: Inspect the Full Diff
Run `git status` and `git diff` (or `git diff main...HEAD`) to review every changed line.

## Step 2: 7-Axis Audit

1. **Correctness & Logic**
   - Does the implementation satisfy every requirement?
   - Are there off-by-one errors, race conditions, stale closures, or unhandled `null`/`undefined` states?
2. **Edge Cases & Error Handling**
   - What happens on empty inputs, large payloads, network timeouts, or invalid types?
   - Are all errors propagated with context (no swallowed `catch` blocks)?
3. **Code Quality, Reusability & Architecture**
   - Are functions small and focused? Is duplicated logic extracted into shared utilities?
   - Do new files and imports respect the project's established architecture and layer boundaries?
   - Does logging use the shared toggleable logger utility (zero raw `console.log`/`print`/`Log.d`), and do sensitive mutations emit structured audit logs?
4. **UI Responsiveness & Theme Tokens (when UI files changed)**
   - Does the layout work cleanly across mobile, tablet, and desktop without horizontal overflow?
   - Are semantic tokens used for **light**, **dark**, and **system** themes with accessible contrast and fluid/relative typography (no hardcoded raw color hexes or rigid fixed-pixel text)?
5. **Security Hygiene**
   - Any hardcoded secrets, tokens, or `.env` leaks?
   - Are all external inputs validated and all queries/commands parameterized?
6. **Tests & Verification**
   - Are new behaviors and bug fixes covered by automated tests?
   - Run the full relevant test suite, type-checker, linter, and build—confirm exit code `0`.
7. **Diff Cleanliness**
   - Remove debug logs, unused imports, commented-out code, and unrelated formatting changes.
   - Verify every file in `git status` belongs in this PR.

## Step 3: Report
Output a concise structured summary:
- **Blockers (must fix before merge)**
- **Warnings / Suggestions**
- **Verification Evidence** (exact commands run and their results)
