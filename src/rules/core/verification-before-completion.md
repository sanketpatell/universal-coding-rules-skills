---
id: verification-before-completion
title: Verification Before Completion
description: Never claim a bug is fixed, a test passes, or a feature is complete without running actual verification commands and inspecting their output.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Verification Before Completion

**Iron Law:** No completion claim without fresh, observed execution evidence.

Never state "fixed", "works", "passes", or "ready to merge" based on reading code alone or relying on a previous run before your last edit.

## Required Gate

Before concluding any implementation or bug-fix task:

1. **Identify the verification commands** for the project (unit tests, type-checker, linter, build, or targeted reproduction script).
2. **Run them after your final edit**—never before.
3. **Read the full output and exit code.** Confirm `0` exit status and zero unexpected warnings or skipped tests.
4. **Report concrete evidence** in your response: the exact command(s) run and the observed result.
5. If a verification step cannot be run in the current environment, state that explicitly as an **unverified gap**—never imply it passed.

## Anti-Rationalization Table

Agents routinely invent excuses to skip verification. Reject every rationalization below:

| Agent Rationalization | Reality / Required Action |
| --- | --- |
| "This is a trivial one-line change; it obviously works." | One-line typos break builds daily. Run the check. |
| "I already ran the tests before my last tiny cleanup." | Any edit invalidates prior results. Re-run after the final edit. |
| "The linter/type-checker wasn't mentioned by the user." | Breaking types or lint breaks CI. Run available project checks. |
| "The test suite is slow, so I'll skip it." | Run the targeted test file/case first, then the relevant suite. |
| "I read the code carefully and traced the logic mentally." | Mental execution is not evidence. Execute the code. |
| "That failing test looks unrelated to my change." | Prove it by checking `git stash` / main branch or inspecting the failure; never silently ignore failures. |
