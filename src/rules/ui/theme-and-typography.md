---
id: ui-theme-and-typography
title: Theme Tokens & Adaptive Typography
description: Require semantic design tokens supporting light, dark, and system themes with high contrast, plus adaptive fluid typography and user font-scale support.
scope: ui
globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.css", "**/*.scss", "**/*.html"]
alwaysApply: false
---

# Theme Tokens & Adaptive Typography

UI styling must adapt seamlessly to user theme preferences (**light**, **dark**, and **system**) and font-size/accessibility settings.

## Theme Modes (Light, Dark, System)

1. **Semantic tokens only.** Define and consume semantic color tokens (e.g., `--bg-surface`, `--text-primary`, `--border-subtle`, `--accent-primary`) rather than hardcoded raw hex/RGB literals inside components.
2. **First-class Light, Dark, and System support.** Default to **system** (`prefers-color-scheme: dark` / OS theme) while allowing explicit user override (`light` | `dark` | `system`) persisted cleanly without flash-of-wrong-theme (FOWT).
3. **Contrast & legibility.** Maintain WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI boundaries) in **both** light and dark modes. Avoid pure `#000000` / `#FFFFFF` glare when softer elevated surface tokens improve readability.

## Adaptive Typography

4. **Relative & fluid sizing.** Use `rem` (and `clamp()` where appropriate) instead of rigid `px` font sizes so typography scales smoothly across viewports and respects browser/OS user font-scale preferences.
5. **Proportional line-height & measure.** Use unitless `line-height` (e.g., `1.5` for body, `1.2` for headings) and constrain long-form reading width (`60ch–75ch`) for readability across all screens.
6. **No clipped text on zoom.** Layouts must remain usable when users scale text up to `200%`—avoid fixed-height containers that clip wrapped text.
