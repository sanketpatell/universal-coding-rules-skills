---
name: systematic-debugging
description: 4-phase root-cause debugging workflow (Reproduce, Isolate/Trace, Minimal Fix, Regression Test) that forbids guessing fixes before reproduction.
triggers:
  - "debug this bug"
  - "fix this failing test"
  - "investigate this error or stack trace"
  - "why is this broken"
tools_required:
  - file_read
  - file_edit
  - terminal
  - search
---

# Systematic Debugging

**Core Principle:** Never edit production code to "try a fix" until you have reproduced the failure and confirmed the root cause with evidence.

## Phase 1: Reproduce
1. Capture the exact failure: error message, stack trace, inputs, and environment.
2. Run a minimal command or test that reliably triggers the bug.
3. **Gate:** You must observe the exact failure yourself. If you cannot reproduce it, gather more logs/context—do not guess.

## Phase 2: Isolate & Trace
1. Trace execution backward from the failure point to the first point where actual state diverges from expected state.
2. Form a specific, falsifiable hypothesis: *"X fails because Y happens when Z is true."*
3. Verify the hypothesis by inspecting code, adding targeted assertions/logging, or running a focused probe.
4. **Gate:** Do not proceed until you can explain *why* the bug happens, not just *where* it surfaces.

## Phase 3: Minimal Fix
1. Fix the root cause—not the symptom (e.g., do not slap a `try/catch` or `|| ""` fallback over an upstream data bug).
2. Keep the diff strictly scoped to the root cause.
3. Remove any temporary debug logging added during Phase 2.

## Phase 4: Regression Test & Verify
1. Write or update an automated test that fails *without* your fix and passes *with* it.
2. Re-run the reproduction case, the new regression test, and the broader relevant test suite + linter/type-checker.
3. **Gate:** Report the exact root cause, the minimal fix, and the observed command outputs proving the fix works.
