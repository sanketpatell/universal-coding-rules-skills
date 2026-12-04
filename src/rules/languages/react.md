---
id: lang-react
title: React & Next.js Guardrails
description: Modern React conventions covering hooks discipline, minimal state, server/client boundaries, accessibility, and rendering performance.
scope: language
language: react
globs: ["**/*.tsx", "**/*.jsx"]
alwaysApply: false
---

# React & Next.js Guardrails

## State & Effects
- Derive values during render instead of syncing them via `useEffect` + `useState`.
- Keep state as local as possible; lift or share state only when multiple components genuinely need it.
- Always supply accurate dependency arrays to `useEffect`, `useMemo`, and `useCallback`—never silence exhaustive-deps warnings without a documented reason.
- Clean up subscriptions, timers, and `AbortController` requests in `useEffect` return functions.

## Components & Boundaries
- Keep components small and focused; extract reusable UI primitives and custom hooks (`use*`) when logic repeats.
- Use stable, unique `key` props in lists—never use array indices for reorderable or filterable lists.
- In Next.js / RSC apps, default to Server Components and add `"use client"` only at the smallest interactive leaf boundary.

## Accessibility & UX
- Use semantic elements (`<button>`, `<a>`, `<label>`) instead of clickable `<div>`s; ensure keyboard navigation and visible focus rings.
- Handle loading, empty, and error states explicitly for every async data view.

## Verification
- Run component/unit tests, type-check (`tsc --noEmit`), and linter before claiming completion.
