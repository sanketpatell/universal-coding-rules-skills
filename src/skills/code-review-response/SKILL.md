---
name: code-review-response
description: Structured workflow for responding to PR review comments without blindly agreeing or silently skipping items.
triggers:
  - "respond to PR review"
  - "address review comments"
  - "code review feedback"
tools_required:
  - file_read
  - file_edit
  - terminal
---

# Code Review Response

**Core Principle:** Verify every review comment against the actual code before editing anything or writing a reply.

Follow these four phases in order. Do not skip a phase or move on until its gate is satisfied.

## Phase 1: Triage

List every review comment in the PR and classify each one:

- **blocking**: Must be fixed before merge (bug, security issue, broken test, or explicit change request).
- **suggestion**: Optional improvement or style preference.
- **question**: Request for clarification or rationale.
- **wrong**: Factually incorrect claim or based on a misunderstanding of the code.

**Gate:** Every comment has an explicit classification before any code is edited.

## Phase 2: Verify

For each comment, inspect the referenced code or reproduce the reported behavior before changing anything:

- Confirm whether the issue actually exists in the current diff.
- If a comment is classified as **wrong**, gather the exact file path, line, or command output that disproves it.

**Gate:** Every comment's claim is verified against the codebase.

## Phase 3: Fix

Make the minimal change needed for each accepted comment:

- Keep edits scoped to the comment; avoid unrelated refactors.
- Reply to each comment stating what changed (or why no change was made, with evidence).

**Gate:** All accepted comments have a targeted fix and a draft/posted reply; no comment is silently skipped.

## Phase 4: Re-verify

Run the repository's test and lint commands after the final edit:

- Confirm all relevant checks pass.
- Report the exact command(s) run and their output.

**Gate:** Tests and linters pass with zero new failures.
