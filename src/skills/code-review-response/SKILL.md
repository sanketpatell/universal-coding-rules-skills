---
name: code-review-response
description: Disciplined response to PR review comments. Triage every comment, verify each claim before changing code, make minimal fixes with replies, and re-verify with evidence.
triggers:
  - "respond to review comments"
  - "address PR feedback"
  - "handle these review comments"
  - "fix the review comments on my PR"
tools_required:
  - file_read
  - terminal
  - search
---

# Code Review Response

**Core Principle:** Every review comment gets an explicit decision. Agree only after verifying the claim, and never silently skip a comment.

## Phase 1: Triage
- List every comment: inline comments, review bodies, and general PR comments. Record the file and line for each.
- Classify each one as **blocking**, **suggestion**, **question**, or **wrong**.
- **Gate:** every comment has exactly one classification. Show the list before editing any code.

## Phase 2: Verify
- For each comment, reproduce the problem or check the claim against the code: run the failing test, read the call sites, or check the documentation.
- Mark a comment **wrong** only with evidence, such as a passing test, documented behavior, or a code path that disproves it.
- **Gate:** every blocking or suggestion comment has a confirmed problem, and every **wrong** comment has written evidence.

## Phase 3: Fix
- Make the minimal change for each comment. Do not bundle unrelated refactors into the same change.
- Reply to every comment with what changed, or with the evidence for why no change is needed.
- For a **question** that needs a decision, ask the reviewer instead of guessing.
- **Gate:** every listed comment has a reply: fixed, declined with evidence, or waiting on an answer.

## Phase 4: Re-verify
- Re-run the project's test, type-check, and lint commands. Report the exit codes and a short output summary.
- Re-read the diff to confirm each fix landed and nothing else changed.
- **Gate:** all verification commands exit with `0`. If any fail, return to Phase 3.

## Anti-Patterns
- Replying "You're right" to every comment without checking it.
- Skipping a comment because it looks minor.
- Pushing a fix without re-running verification.
