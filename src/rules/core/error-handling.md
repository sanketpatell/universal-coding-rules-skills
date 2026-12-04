---
id: error-handling
title: Explicit Error Handling
description: Enforce explicit error propagation, structured contextual error messages, and forbid empty catch blocks or swallowed errors.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Explicit Error Handling

Silent failures hide root causes and turn minor bugs into production incidents. Fail fast, fail loudly, and preserve context.

## Rules

1. **Never swallow errors.** Empty `catch` blocks, bare `except: pass`, or ignored error return values are forbidden. If an error is intentionally ignored, log why or handle the specific expected error type explicitly.
2. **Preserve error context and cause.** When wrapping or re-throwing an error, attach what operation failed and relevant non-sensitive identifiers (e.g., `userId`, `filePath`), while preserving the original cause/stack trace.
3. **Distinguish operational vs. programmer errors.** Return structured, actionable errors for expected failures (invalid input, network timeout, not found). Let unexpected invariant violations fail loudly rather than masking them with fallback defaults.
4. **Clean up resources reliably.** Always release file handles, database connections, locks, and timers in `finally`, `defer`, `with`, or RAII blocks.
5. **Never leak internals to end users.** Log full stack traces and internal details server-side; return safe, consistent error codes and messages to external callers.
6. **Handle async rejections.** Every promise, goroutine, task, or background worker must have an explicit error path so unhandled rejections cannot crash or hang the process silently.
