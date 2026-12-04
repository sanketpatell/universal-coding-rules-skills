---
id: lang-vue
title: Vue 3 Guardrails
description: Vue 3 Composition API conventions covering typed props and emits, reactivity pitfalls, keyed lists, and accessible, theme-aware templates.
scope: language
language: vue
globs: ["**/*.vue"]
alwaysApply: false
---

# Vue 3 Guardrails

## Composition API
- Use `<script setup lang="ts">` for every new single-file component; avoid the Options API in new code.
- Use `ref()` for primitives and for values you reassign; use `reactive()` only for objects you update as a unit.
- Never destructure a `reactive()` object; it loses reactivity. Use `toRefs()` or keep the object intact.
- Use `computed()` for derived values instead of watchers that copy state around.
- Clean up side effects (listeners, timers, `AbortController`) in `onScopeDispose` or `onUnmounted`.

## Props & Emits
- Type every prop: `defineProps<{ label: string; count?: number }>()`; give optional props defaults with `withDefaults`.
- Type every emit: `defineEmits<{ (e: 'save', id: string): void }>()` so payloads are checked.
- Never mutate props. Copy them into local state or emit an update event.
- Use `defineModel()` (Vue 3.4+) for `v-model` support instead of hand-wiring `modelValue` and `update:modelValue`.

## Templates
- Give every `v-for` a stable, unique `:key`; never use the array index for reorderable or filterable lists.
- Never put `v-if` on the same element as `v-for`. Wrap the loop in `<template v-for>` or filter with a `computed` list.
- Use native elements (`<button>`, `<a>`, `<label>`) and expose state with `aria-*` attributes (for example `aria-expanded`, `aria-invalid`).
- Handle loading, empty, and error states explicitly with `v-if` / `v-else` branches for every async view.
- Never render untrusted HTML with `v-html`; render text with interpolation or sanitize first.

## Styling & Theming
- Use semantic CSS custom properties (for example `var(--color-surface)`) instead of hard-coded colors, so light, dark, and system themes all work.
- Keep components scoped (`<style scoped>`) and avoid deep selectors that leak styles across components.

## Structure
- Keep components small. Extract repeated stateful logic into `use*` composables under `composables/`.
- Import child components locally in `<script setup>`; register globally only for app-wide primitives.

## Verification
- Run unit tests (for example `vitest`), type-check with `vue-tsc --noEmit`, and lint (`eslint-plugin-vue`) before claiming completion.
