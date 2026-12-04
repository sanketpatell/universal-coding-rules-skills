---
name: responsive-ui-build
description: End-to-end workflow for building and verifying responsive websites and dashboards across mobile/tablet/desktop viewports, light/dark/system themes, and all async UI states.
triggers:
  - "build a responsive dashboard"
  - "create a responsive website or landing page"
  - "build this UI screen or component"
  - "make this page responsive and support dark mode"
tools_required:
  - file_read
  - file_edit
  - terminal
  - search
---

# Responsive Website & Dashboard Build Workflow

**Core Principle:** Never call a UI "responsive" or "done" until layout, theme modes, interactive states, and keyboard accessibility are verified across viewports.

## Phase 1: Layout, Tokens & Reuse Plan
1. Inspect existing design tokens, UI primitives, and layout shell in the codebase—reuse existing components before creating new ones.
2. Define the responsive grid/shell behavior across:
   - **Mobile (`375px`)**: single column, drawer/bottom nav, stacked or scrollable tables.
   - **Tablet (`768px`)**: 2-column grids, collapsible sidebar.
   - **Desktop (`1280px+`) & Ultrawide**: multi-column grid with sensible `max-width` container cap.
3. Confirm semantic color tokens (`--bg-surface`, `--text-primary`, `--border-subtle`, `--accent`) covering **light**, **dark**, and **system** (`prefers-color-scheme`) modes, plus fluid `rem`/`clamp()` typography.

## Phase 2: Mobile-First Implementation
1. Build mobile-first using fluid CSS Grid/Flexbox (`min-w-0`, `@container` queries for reusable widgets, `tabular-nums` for KPI metrics).
2. Implement all 4 async states (**Loading skeleton**, **Empty**, **Error + Retry**, **Populated**) for every data-driven widget/page.
3. Wire accessible interactions: semantic HTML, `>= 44×44px` touch targets, `:focus-visible` rings, `Escape` to close drawers/modals, and URL-synced filters/pagination where applicable.

## Phase 3: Verification Gate
Before claiming completion, verify and report:
1. **Build & Checks:** Type-check, linter, and unit/component tests pass with exit code `0`.
2. **Viewport Check:** Confirm zero horizontal overflow (`scrollWidth <= innerWidth`) and clean hierarchy at `375px`, `768px`, and `1280px` (via browser preview/tests or explicit checklist if headless).
3. **Theme & A11y Check:** Verify **light**, **dark**, and **system** modes for contrast/legibility, and verify keyboard navigation (`Tab`, `Enter`, `Esc`).
