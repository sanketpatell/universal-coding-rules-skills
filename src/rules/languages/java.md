---
id: lang-java
title: Java Idioms & Guardrails
description: Modern Java (17+) standards covering records, null safety, constructor injection, and explicit resource management.
scope: language
language: java
globs: ["**/*.java"]
alwaysApply: false
---

# Java Guardrails

## Modern Language Features
- Prefer `record` for immutable data carriers and DTOs, and `sealed` interfaces with pattern matching `switch` for closed domain hierarchies.
- Use `List.of`, `Map.of`, and unmodifiable copies (`List.copyOf`) to prevent unintended state mutation.
- Keep Stream pipelines short and readable; use a plain loop when complex side effects or checked exceptions make streams obscure.

## Null Safety & Exceptions
- Return `Optional<T>` for methods that may legitimately produce no value; never use `Optional` as a field or method parameter.
- Validate non-null invariants at boundaries with `Objects.requireNonNull(arg, "arg must not be null")`.
- Never catch `Throwable` or `Exception` silently; preserve the cause when wrapping (`throw new DomainException("context", e)`).
- Always use `try-with-resources` for `AutoCloseable` resources.

## Architecture & Testing
- Prefer constructor injection with `final` fields over field injection for immutability and easy unit testing.
- Write focused JUnit 5 tests (`@Test`, `@ParameterizedTest`) verifying behavior and edge cases.

## Verification
- Run `./gradlew test` or `mvn test` (plus checkstyle/spotbugs if configured) before claiming completion.
