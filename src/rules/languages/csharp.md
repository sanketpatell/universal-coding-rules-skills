---
id: lang-csharp
title: C# & .NET Guardrails
description: Modern C# (.NET 8+) conventions covering nullable reference types, async/await CancellationToken propagation, records, and DI.
scope: language
language: csharp
globs: ["**/*.cs"]
alwaysApply: false
---

# C# & .NET Guardrails

## Type & Null Safety
- Enable `<Nullable>enable</Nullable>` and resolve nullability warnings rather than suppressing with `!` (`null-forgiving`).
- Prefer `record` / `readonly record struct` for immutable DTOs and value objects.
- Use pattern matching and `switch` expressions for concise, exhaustive branching.

## Async & Resources
- Propagate `CancellationToken` through all async I/O and service methods (`async Task<T> MethodAsync(..., CancellationToken ct = default)`).
- Never block on async code with `.Result` or `.Wait()`; avoid `async void` except for UI event handlers.
- Always wrap `IDisposable` / `IAsyncDisposable` resources in `using` / `await using`.

## Architecture & Testing
- Prefer constructor dependency injection with `readonly` fields; register services with appropriate lifetimes (`Singleton`, `Scoped`, `Transient`) without captive dependencies.
- Use `IOptions<T>` with startup validation for configuration.

## Verification
- Run `dotnet build --warnaserror` and `dotnet test` before claiming completion.
