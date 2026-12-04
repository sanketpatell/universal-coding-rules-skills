---
name: test-driven-development
description: Strict RED-GREEN-REFACTOR test-driven development workflow with mandatory verification gates between every phase.
triggers:
  - "implement with TDD"
  - "write tests first"
  - "test-driven development"
  - "add a new feature or bug fix using red-green-refactor"
tools_required:
  - file_read
  - file_edit
  - terminal
---

# Test-Driven Development (RED → GREEN → REFACTOR)

**Core Principle:** No production code is written until a failing test demands it.

## Phase 1: RED (Write a Failing Test)
1. Write the smallest focused test that specifies the desired behavior or reproduces the bug.
2. Run the test runner and observe the test **fail**.
3. **Gate:** Confirm the test fails for the *right reason* (missing behavior or assertion mismatch—not a syntax error or broken import). If it passes immediately, the test is not testing new behavior.

## Phase 2: GREEN (Minimal Passing Implementation)
1. Write the simplest, cleanest production code needed to make the failing test pass.
2. Do not add speculative abstractions, extra flags, or untested branches.
3. Run the test suite and observe the new test **and** all existing tests pass.
4. **Gate:** Zero failing tests.

## Phase 3: REFACTOR (Clean Up Safely)
1. Now that behavior is locked in by green tests, improve clarity: remove duplication, sharpen names, and simplify control flow.
2. Do not change observable behavior during refactor.
3. Re-run the full relevant test suite, type-checker, and linter after refactoring.
4. **Gate:** All tests, types, and lint checks pass with exit code `0`.

## Anti-Shortcuts
- Never write all implementation code first and "backfill" tests afterward.
- Never weaken an assertion just to make a failing test pass.
- Repeat RED → GREEN → REFACTOR in small increments for each requirement or edge case.
