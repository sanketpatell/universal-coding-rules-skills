---
id: lang-rust
title: Rust Idioms & Guardrails
description: Idiomatic Rust conventions covering Result/Option error propagation, ownership clarity, and cargo clippy hygiene.
scope: language
language: rust
globs: ["**/*.rs"]
alwaysApply: false
---

# Rust Guardrails

## Error Handling
- Return `Result<T, E>` and `Option<T>` and propagate with `?`; forbid `.unwrap()` and `.expect()` in production code paths (acceptable only in tests or with a documented infallible invariant).
- Use `thiserror` for structured library error enums and `anyhow` (with `.context(...)`) for application binaries.

## Ownership & API Design
- Borrow (`&T`, `&str`, `&[T]`) in function parameters unless ownership is genuinely required; avoid gratuitous `.clone()` calls to silence the borrow checker.
- Prefer iterators and combinators over manual index loops to eliminate bounds-check panics.
- Avoid `unsafe` blocks unless strictly necessary; every `unsafe` block must include a `// SAFETY:` comment proving the invariant.

## Concurrency & Correctness
- Do not hold a `std::sync::MutexGuard` across `.await` points; scope locks tightly or use async-aware primitives.
- Derive standard traits (`Debug`, `Clone`, `PartialEq`, `Eq`) judiciously on domain types.

## Verification
- Run `cargo test` and `cargo clippy --all-targets -- -D warnings` before claiming completion.
