---
id: ui-responsive-multi-screen
title: Responsive Multi-Screen Layouts
description: Require multi-screen responsive layouts across mobile, tablet, and desktop viewports with flexible grids, overflow protection, and accessible touch targets.
scope: ui
globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.css", "**/*.scss", "**/*.html"]
alwaysApply: false
---

# Responsive Multi-Screen Layouts

Every UI surface must work cleanly across **mobile**, **tablet**, and **desktop** viewports by default—never design for a single fixed screen width.

## Rules

1. **Mobile-first, fluid layouts.** Use flexible containers (`flex`, CSS Grid with `minmax()` / `auto-fit`, `%`, `rem`, `dvh`/`svh`) instead of rigid fixed pixel widths that break on narrow or ultrawide screens.
2. **Support all breakpoint tiers.** Verify layout behavior across compact/mobile (`< 640px`), tablet (`640px–1024px`), and desktop (`> 1024px`) viewports, including safe-area insets on mobile devices.
3. **Overflow protection.** Prevent unintended horizontal scrolling (`overflow-x`), clipped text, or overlapping controls. Use `min-w-0` on flex/grid children, graceful text wrapping/truncation, and horizontally scrollable wrappers for wide data tables.
4. **Accessible touch & pointer targets.** Ensure interactive controls meet minimum touch target sizes (`>= 44×44px` on touch viewports) with adequate spacing, while preserving clear hover/focus-visible states for keyboard and mouse users.
5. **Responsive media & navigation.** Constrain images/videos with `max-width: 100%` and `aspect-ratio` to prevent layout shift (CLS). Adapt dense desktop navigation (e.g., sidebars/topbars) into usable mobile patterns (drawers, collapsible menus, or bottom tabs).
