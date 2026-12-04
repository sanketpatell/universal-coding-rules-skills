# Before & After Demo: Disciplined Agent Execution

Concrete side-by-side examples showing how `universal-coding-rules-skills` transforms default AI agent behavior across **debugging**, **code reuse**, **responsive & themed UI**, and **architecture alignment**.

---

## 1. Debugging & Verification (`verification-before-completion` + `systematic-debugging`)

> **Prompt:** *"Users with uppercase email addresses can't log in after password reset. Fix it."*

| ❌ Without Rules & Skills | ✅ With Rules & Skills |
| --- | --- |
| Guesses `auth.ts` is the bug, edits `user.email.toLowerCase()`, reformats 40 unrelated lines, and claims *"Fixed!"* without running tests. | **Phase 1 (Reproduce):** Writes a failing test and observes `InvalidResetTokenError` in `resetTokenStore.ts`. |
| Leaves the real bug in `resetTokenStore.ts` untouched; CI fails after merge. | **Phase 2–4:** Fixes the 3-line root cause in `resetTokenStore.ts`, adds a regression test, runs `npm test` + `tsc --noEmit`, and reports observed exit code `0`. |

---

## 2. Code Reuse (`code-quality-reusability`)

> **Prompt:** *"Format currency amounts in the invoice PDF, checkout summary, and admin table."*

| ❌ Without Rules & Skills | ✅ With Rules & Skills |
| --- | --- |
| Copy-pastes `new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100)` into 3 separate components with slight rounding inconsistencies. | Searches for existing utilities first, then extracts a single pure `formatCurrency(cents, currency, locale)` helper in `src/shared/formatters/currency.ts` with unit tests and reuses it in all 3 places. |

---

## 3. Responsive Multi-Screen & Light/Dark/System Theme (`responsive-multi-screen` + `theme-and-typography`)

> **Prompt:** *"Build a pricing cards section."*

| ❌ Without Rules & Skills | ✅ With Rules & Skills |
| --- | --- |
| Hardcodes `width: 1200px`, `color: #111`, `background: #fff`, and `font-size: 14px`. Breaks with horizontal overflow on mobile and turns unreadable in dark mode. | Uses a fluid CSS Grid (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`), semantic tokens (`--bg-surface`, `--text-primary`, `--border-subtle`) supporting **light**, **dark**, and **system** (`prefers-color-scheme`), and `rem`/`clamp()` typography with `>= 44×44px` touch targets. |

---

## 4. Architecture Alignment (`architecture-alignment` + `architecture-setup`)

> **Prompt:** *"Add a billing module to this new repo."*

| ❌ Without Rules & Skills | ✅ With Rules & Skills |
| --- | --- |
| Invents an ad-hoc `billingHelpers.ts` in the root alongside `src/controllers/`, mixing Stripe API calls directly into route handlers. | Inspects the repo first, notices no documented architecture, asks the user to confirm **Modular/Feature-based** vs. **Layered/MVC** vs. **Clean/Hexagonal**, documents the choice in `ARCHITECTURE.md`, and places billing cleanly within the confirmed boundaries. |
