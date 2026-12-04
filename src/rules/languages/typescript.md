---
id: lang-typescript
title: TypeScript Idioms & Guardrails
description: Strict TypeScript conventions covering type safety, zero any usage, boundary validation, and modern ESM hygiene.
scope: language
language: typescript
globs: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"]
alwaysApply: false
---

# TypeScript Guardrails

## Type Safety
- **No `any`.** Use `unknown` for untrusted values and narrow with type guards or schema parsers.
- **No unsafe assertions.** Avoid `as SomeType` and non-null `!` unless immediately preceded by an invariant check.
- **Discriminated unions over optional bags.** Model mutually exclusive states (e.g., `loading | success | error`) with a literal discriminant field rather than multiple optional booleans.
- **Explicit return types on public APIs.** Annotate exported functions and module boundaries; let local variables infer types.

## Boundaries & Validation
- Validate all external data (HTTP payloads, env vars, JSON files, query params) at the boundary with a runtime schema validator (e.g., Zod, Valibot, or explicit type guards) before entering domain logic.
- Prefer `readonly` properties and `ReadonlyArray<T>` for inputs that must not be mutated.

## Async & Error Handling
- Always `await` promises or explicitly handle rejections; never leave floating promises.
- Narrow caught errors (`catch (err: unknown)`) before accessing `.message` or `.stack`.

## Verification
- Run `tsc --noEmit` (strict mode) alongside unit tests and linter before claiming completion.
