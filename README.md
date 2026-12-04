# universal-coding-rules-skills

**Write your AI coding guardrails once. Sync them across every agentic IDE with zero dependencies.**  
Enforce evidence-before-completion, minimal diffs, code reusability, responsive/themed UI standards, and architecture alignment across Cursor, Claude Code, Codex (`AGENTS.md`), GitHub Copilot, Windsurf, and Gemini CLI.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)
[![Multi-IDE](https://img.shields.io/badge/IDEs-Cursor%20%7C%20Claude%20%7C%20Copilot%20%7C%20Windsurf%20%7C%20Codex%20%7C%20Gemini-purple.svg)](#compatibility-matrix)

![One command syncs rules and skills to every IDE](assets/demo.gif)

---

## 10-Second Quick Start

Requires Node.js 18+ (see [Prerequisites](#0-prerequisites-one-time-setup)). No `npm install` is needed.

```bash
# Preview what will be generated for all IDEs (TypeScript + Python + UI rules)
node scripts/sync.mjs --ide all --lang typescript,python --dry-run

# Sync Cursor + Claude Code rules and skills into your project
node scripts/sync.mjs --ide cursor,claude --lang typescript --out ../my-project

# Backend-only repo (skip UI rules) with Go + AGENTS.md
node scripts/sync.mjs --ide agents-md --lang go --no-ui --out ../my-service
```

Or via `npm` scripts inside this repo:

```bash
npm run test:dry-run
npm run sync:all
```

---

## Add to an Existing Live Project

By default, `sync.mjs` **skips existing files** so it never overwrites your team's existing `CLAUDE.md`, `AGENTS.md`, or custom rules. Pass `--force` when you want to overwrite/re-align generated files.

### 0. Prerequisites (one-time setup)

You need **Git** and **Node.js 18 or newer** (Node 20 LTS recommended). There are **no npm packages to install**, so you don't run `npm install`.

**Check what you already have:**
```bash
git --version
node --version   # should print v18.x or higher
```

**If Node.js is missing, install it:**

| OS | Command |
| --- | --- |
| macOS (Homebrew) | `brew install node` |
| Windows (winget) | `winget install OpenJS.NodeJS.LTS` |
| Ubuntu / Debian | `sudo apt update && sudo apt install -y nodejs git` (or use nvm below for a newer version) |
| Any OS (recommended) | Install [nvm](https://github.com/nvm-sh/nvm), then `nvm install --lts && nvm use --lts` |
| Any OS (manual) | Download the LTS installer from [nodejs.org](https://nodejs.org) |

After installing, open a new terminal and run `node --version` again to confirm.

### 1. Create a safe branch in your live project
```bash
cd /path/to/your-live-project
git checkout -b add-ucrs-guardrails
```

### 2. Clone this repo (or connect a remote to stay updated)
```bash
# Option A: Clone once into a shared tools folder
git clone https://github.com/sanketpatell/universal-coding-rules-skills.git ~/tools/ucrs

# Option B: If you already have a local copy, add the remote and pull latest
cd ~/tools/ucrs
git remote add origin https://github.com/sanketpatell/universal-coding-rules-skills.git
git pull origin main
```

### 3. Preview, then sync into your project
```bash
# Dry-run first to inspect what will be written or skipped
node ~/tools/ucrs/scripts/sync.mjs \
  --ide cursor,claude \
  --lang typescript,react \
  --out /path/to/your-live-project \
  --dry-run

# Run for real (skips any files that already exist)
node ~/tools/ucrs/scripts/sync.mjs \
  --ide cursor,claude \
  --lang typescript,react \
  --out /path/to/your-live-project
```

### 4. Review, commit, and open a PR
```bash
cd /path/to/your-live-project
git status && git diff
git add -A && git commit -m "chore: add universal coding rules and skills"
```

### 5. Pull updates & re-align later
```bash
cd ~/tools/ucrs && git pull origin main
node ~/tools/ucrs/scripts/sync.mjs \
  --ide cursor,claude \
  --lang typescript,react \
  --out /path/to/your-live-project \
  --force
```

---

## Compatibility Matrix

| IDE / Agent | Generated Rules | Generated Skills |
| --- | --- | --- |
| **Cursor** (`cursor`) | `.cursor/rules/<rule-id>.mdc` | `.cursor/skills/<skill>/SKILL.md` |
| **Claude Code** (`claude`) | `./CLAUDE.md` | `.claude/skills/<skill>/SKILL.md` |
| **Codex / AGENTS.md** (`agents-md`) | `./AGENTS.md` | Indexed in `./AGENTS.md` |
| **GitHub Copilot** (`copilot`) | `.github/copilot-instructions.md` + `.github/instructions/<name>.instructions.md` | Indexed in `copilot-instructions.md` |
| **Windsurf** (`windsurf`) | `.windsurf/rules/<rule-id>.md` | `.windsurf/skills/<skill>/SKILL.md` |
| **Gemini CLI** (`gemini`) | `./GEMINI.md` | `.gemini/skills/<skill>/SKILL.md` |

- **Frontend Packs:** `typescript` · `javascript` · `react` · `html-css`
- **Backend Packs:** `python` · `go` · `rust` · `java` · `csharp` · `kotlin` · `php`
- **Web Services & Data:** `api-design` · `sql`
- **Mobile Packs:** `swift` · `dart-flutter` · `react-native` · `android-compose` · `mobile-app-hygiene`
- **UI Packs (`--ui` / `--no-ui`):** `responsive-multi-screen` · `theme-and-typography` · `web-and-dashboard-ux`

---

## What's Inside

### 1. Core Rules (`src/rules/core/`) — Always-On Guardrails
- **`minimal-diffs`**: Strictly scope edits to the task; forbid drive-by formatting and unrelated refactors.
- **`verification-before-completion`**: Iron-law evidence gate + Anti-Rationalization table blocking agents from claiming "fixed" without running checks.
- **`security-hygiene`**: Zero hardcoded secrets, parameterized queries, boundary validation, and safe dependency hygiene.
- **`error-handling`**: Explicit error propagation with context; no empty `catch` blocks or swallowed failures.
- **`code-quality-reusability`**: Clean modularity, small focused functions, DRY discipline, and shared utility extraction.
- **`architecture-alignment`**: Inspect existing structure first; confirm and document architecture with the user before scaffolding features.
- **`logging-and-audit`**: Shared toggleable logger utility (`LOG_ENABLED` / `LOG_LEVEL`), structured backend log files with rotation, clean web/mobile release builds, and always-on audit trails.

### 2. UI & Adaptive Design Rules (`src/rules/ui/`)
- **`responsive-multi-screen`**: Mobile, tablet, desktop, and ultrawide layouts, `@container` queries, adaptive sidebars/drawers, responsive tables/charts (`tabular-nums`), and accessible touch targets.
- **`theme-and-typography`**: Semantic tokens supporting **light**, **dark**, and **system** (`prefers-color-scheme`) modes with WCAG AA contrast and adaptive `rem`/`clamp()` typography.
- **`web-and-dashboard-ux`**: All 4 async states (loading skeleton, empty, error+retry, populated), URL-synced filters/pagination, accessible dialogs/forms, and Core Web Vitals/SEO hygiene.

### 3. Language & Stack Packs (`src/rules/languages/`)
Concise, high-signal, idiomatic guardrails (<80 lines each) across **Frontend** (`typescript`, `javascript`, `react`, `html-css`), **Backend** (`python`, `go`, `rust`, `java`, `csharp`, `kotlin`, `php`), **Web Services & Data** (`api-design`, `sql`), and **Mobile** (`swift`, `dart-flutter`, `react-native`, `android-compose`, `mobile-app-hygiene`).

### 4. Agent Skills (`src/skills/`) — Repeatable Multi-Step Playbooks
- **`systematic-debugging`**: 4-phase root-cause workflow (*Reproduce → Isolate/Trace → Minimal Fix → Regression Test*).
- **`test-driven-development`**: Strict *RED → GREEN → REFACTOR* loop with verification gates between every phase.
- **`spec-and-plan`**: Clarify ambiguities and produce a concise technical spec + atomic task list before coding.
- **`architecture-setup`**: Guide selecting, confirming, and documenting directory layout, layer boundaries, shared utilities, and UI tokens.
- **`responsive-ui-build`**: End-to-end responsive website & dashboard workflow with multi-viewport (`375px`/`768px`/`1280px`), light/dark/system theme, and keyboard accessibility verification gates.
- **`pre-pr-review`**: 7-axis pre-merge audit covering correctness, edge cases, reusability, UI responsiveness/theme tokens, security, tests, and diff scope.

See [`examples/before-after-demo.md`](./examples/before-after-demo.md) for concrete side-by-side comparisons.

---

## CLI Reference

```text
--ide <cursor|claude|copilot|windsurf|agents-md|gemini|all>   Target IDE(s) (default: all)
--lang <comma-separated|all|none>                             Language packs (default: all)
--ui / --no-ui                                                Include or skip UI rules (default: --ui)
--skills <comma-separated|all|none>                           Agent skills (default: all)
--out <directory>                                             Output directory (default: ./)
--force                                                       Overwrite existing files (default: skip existing)
--dry-run                                                     Preview outputs without writing
--help                                                        Show usage
```

---

## Inspiration & Credits

This repository synthesizes architectural patterns from leading open-source agentic engineering projects:
- [`obra/superpowers`](https://github.com/obra/superpowers) — Anti-rationalization discipline, verification gates, and RED-GREEN-REFACTOR workflows.
- [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) — Structured engineering playbooks and evidence-driven agent habits.
- [`mattpocock/skills`](https://github.com/mattpocock/skills) — Focused, composable skill authoring.
- [`affaan-m/everything-claude-code`](https://github.com/affaan-m/everything-claude-code) — Clean separation of always-on rules vs. multi-step skills and multi-tool ergonomics.

---

## Contributing & License

Contributions for new core rules, UI packs, languages, skills, and IDE adapters are welcome—see [`CONTRIBUTING.md`](./CONTRIBUTING.md).  
Licensed under the [MIT License](./LICENSE).
