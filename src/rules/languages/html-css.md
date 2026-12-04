---
id: lang-html-css
title: HTML & CSS Guardrails
description: Semantic HTML, WCAG accessibility, modern CSS layout, and design-token hygiene for maintainable frontend styling.
scope: language
language: html-css
globs: ["**/*.html", "**/*.css", "**/*.scss"]
alwaysApply: false
---

# HTML & CSS Guardrails

## Semantic HTML & Accessibility
- Use landmark elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and a single logical heading hierarchy (`<h1>`–`<h6>`) without skipping levels.
- Every `<input>`, `<select>`, and `<textarea>` must have an associated `<label>` (or `aria-label` when visually hidden).
- Provide meaningful `alt` text on informative images and `alt=""` on purely decorative images.
- Never remove `:focus-visible` outlines without providing an equally clear focus indicator.

## Modern CSS Hygiene
- Use CSS custom properties (semantic design tokens) for colors, spacing, radii, and typography—avoid hardcoded hex literals and magic pixel numbers.
- Avoid `!important` and deeply nested selectors (`> 3` levels); keep specificity low and predictable.
- Respect `prefers-reduced-motion: reduce` for animations and transitions.
- Use logical properties (`margin-inline`, `padding-block`) where practical for RTL/i18n readiness.

## Verification
- Check layout across mobile, tablet, and desktop viewports and verify both light and dark modes before claiming completion.
