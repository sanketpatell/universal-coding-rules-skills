---
id: ui-web-and-dashboard-ux
title: Website & Dashboard UX Hygiene
description: Standards for production websites and dashboards covering async UI states, URL-synced filters, accessible dialogs/forms, and Core Web Vitals.
scope: ui
globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html"]
alwaysApply: false
---

# Website & Dashboard UX Hygiene

Production websites and dashboards fail most often on missing edge states, broken keyboard flows, and layout shifts—not just styling.

## Async Data & Dashboard States
1. **Always implement all 4 states.** Every dashboard widget, table, chart, and async page must explicitly handle:
   - **Loading:** Skeletons or placeholders matching final dimensions (avoid layout shift).
   - **Empty:** Clear explanation plus a primary next action (never a blank white/dark box).
   - **Error:** Human-readable message with a working **Retry** button.
   - **Populated:** Crisp hierarchy and formatted values.
2. **URL-synced view state.** Sync active dashboard filters, search queries, sort order, tabs, and pagination to URL query parameters so browser refresh, back/forward, and shared links preserve state.

## Interactive Controls & Forms
3. **Accessible modals, drawers & menus.** Trap focus while open, close on `Escape` and backdrop click, and restore focus to the trigger element on close.
4. **Resilient forms.** Associate labels (`htmlFor`/`id`) and inline validation errors (`aria-describedby`), preserve user input on error, and disable/show pending state on submit buttons to prevent duplicate submissions.

## Website Performance & SEO
5. **Core Web Vitals hygiene.** Animate only compositor-friendly properties (`transform`, `opacity`), respect `prefers-reduced-motion`, lazy-load below-the-fold images, and set semantic `<title>`, meta descriptions, and one `<h1>` per page.
