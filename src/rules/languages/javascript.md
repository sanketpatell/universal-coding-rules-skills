---
id: lang-javascript
title: JavaScript Idioms & Guardrails
description: Modern ES2022+ JavaScript conventions covering strict equality, immutability, async safety, and JSDoc/boundary validation.
scope: language
language: javascript
globs: ["**/*.js", "**/*.jsx", "**/*.mjs", "**/*.cjs"]
alwaysApply: false
---

# JavaScript Guardrails

## Language Hygiene
- Use `const` by default and `let` only when reassignment is required; never use `var`.
- Always use strict equality (`===` / `!==`); never rely on implicit type coercion (`==`).
- Prefer modern ES modules (`import`/`export`) and optional chaining (`?.`) / nullish coalescing (`??`) over `||` when `0`, `""`, or `false` are valid values.
- Document public function signatures and complex payloads with JSDoc (`@param`, `@returns`) when TypeScript is not used.

## Immutability & Boundaries
- Avoid mutating function arguments or shared objects in place; return new objects/arrays.
- Validate all external inputs (HTTP payloads, env vars, CLI args, JSON) at module boundaries before use.

## Async & Error Handling
- Always `await` promises or attach `.catch()`; never leave unhandled promise rejections.
- Throw `Error` instances (or subclasses) with contextual messages—never throw raw strings or plain objects.

## Verification
- Run the project's test suite and linter (`eslint` / `biome`) before claiming completion.
