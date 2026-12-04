---
id: lang-kotlin
title: Kotlin Guardrails
description: Idiomatic Kotlin conventions covering null safety, sealed hierarchies, structured concurrency with coroutines, and immutability.
scope: language
language: kotlin
globs: ["**/*.kt", "**/*.kts"]
alwaysApply: false
---

# Kotlin Guardrails

## Null Safety & Data Modeling
- Avoid the non-null assertion operator (`!!`) in production code; use safe calls (`?.`), Elvis (`?:`), `requireNotNull(...)`, or smart casts.
- Prefer `val` and read-only collections (`List`, `Map`, `Set`) over `var` and mutable collections.
- Use `data class` for value objects and `sealed interface` / `sealed class` with exhaustive `when` expressions for domain states and errors.

## Coroutines & Concurrency
- Follow structured concurrency: launch coroutines inside a scoped `CoroutineScope`, never `GlobalScope`.
- Inject `CoroutineDispatcher`s rather than hardcoding `Dispatchers.IO` so suspend functions remain deterministic in tests.
- Never swallow `CancellationException` inside generic `catch (e: Exception)` blocks—always rethrow it.

## Verification
- Run `./gradlew test` (and `ktlintCheck` / `detekt` if configured) before claiming completion.
