---
id: ui-responsive-multi-screen
title: Responsive Multi-Screen Layouts
description: Require multi-screen responsive layouts across mobile, tablet, desktop, and ultrawide viewports with adaptive shells, tables, charts, and touch targets.
scope: ui
globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.css", "**/*.scss", "**/*.html"]
alwaysApply: false
---

# Responsive Multi-Screen Layouts

Every website and dashboard surface must work cleanly across **mobile**, **tablet**, **desktop**, and **ultrawide** viewports by default—never design for a single fixed screen width.

## Layout & Breakpoint Rules

1. **Mobile-first, fluid layouts.** Use flexible containers (`flex`, CSS Grid with `minmax()` / `auto-fit`, `%`, `rem`, `dvh`/`svh`) and `@container` queries for reusable cards/widgets placed in varying column widths.
2. **Support all viewport tiers.** Verify compact/mobile (`375px`), tablet (`768px`), desktop (`1280px`), and ultrawide (`1920px+`, with sensible `max-width` container caps so content doesn't over-stretch). Respect mobile safe-area insets.
3. **Overflow protection.** Prevent unintended horizontal scrolling (`scrollWidth <= innerWidth`), clipped text, or overlapping controls. Use `min-w-0` on flex/grid children and graceful text wrapping/truncation.
4. **Adaptive app shell & navigation.** Convert desktop sidebars/topbars into accessible mobile drawers (`Esc` to close, backdrop click, focus management) or bottom navigation. Use a defined `z-index` scale—never arbitrary `z-[99999]` values.
5. **Responsive tables, charts & KPIs.** Wrap wide data tables in horizontally scrollable containers (with sticky key columns or mobile card fallbacks). Make charts resize fluidly (`ResizeObserver` / responsive wrapper, never fixed pixel widths) and apply `font-variant-numeric: tabular-nums` to KPI numbers and table columns.
6. **Accessible touch & pointer targets.** Ensure interactive controls meet `>= 44×44px` on touch viewports with clear hover and `:focus-visible` states for mouse and keyboard users.
7. **Responsive media.** Constrain images/videos with `max-width: 100%` and explicit `aspect-ratio` / dimensions to prevent Cumulative Layout Shift (CLS).
