# Contributing to `universal-coding-rules-skills`

Contributions are welcome! Whether you are adding a core rule, a UI/adaptive design rule, a language pack, a reusable agent skill, or a new IDE adapter, please keep content **concise, high-signal, and verifiable**.

## Quality Bar

- **High signal over length:** Language and UI rules should stay under **80 lines**. Every bullet should prevent a real bug or bad habit.
- **Zero dependencies:** `scripts/sync.mjs` must use only Node.js built-ins (`node:fs`, `node:path`, `node:process`).
- **Verify before opening a PR:** Run `npm test` (validates frontmatter, scopes, IDs, and line limits, then dry-runs the sync CLI). CI runs the same checks on every pull request.

---

## Adding a Core or UI Rule

1. Create `src/rules/core/<rule-name>.md` (always-on) or `src/rules/ui/<rule-name>.md` (UI-scoped).
2. Use the required YAML frontmatter schema:

```markdown
---
id: <rule-id>
title: <Rule Title>
description: Concise one-line summary of what this rule enforces.
scope: core # or: ui
globs: ["**/*"] # narrow to UI globs for scope: ui
alwaysApply: true # false for scope: ui
---

# <Rule Title>

## Rules
1. ...
```

---

## Adding a New Language Rule

1. Create `src/rules/languages/<language>.md`.
2. Use the required YAML frontmatter schema:

```markdown
---
id: lang-<language>
title: <Language> Idioms & Guardrails
description: Concise one-line summary of what this rule enforces.
scope: language
language: <language>
globs: ["**/*.<ext>"]
alwaysApply: false
---

# <Language> Guardrails

## Core Conventions
- ...

## Error Handling
- ...

## Verification
- Run `<test command>` and `<lint/typecheck command>` before claiming completion.
```

3. Test syncing your new language:
   ```bash
   node scripts/sync.mjs --ide all --lang <language> --dry-run
   ```

---

## Adding a New Agent Skill

1. Create `src/skills/<skill-name>/SKILL.md` (kebab-case directory name).
2. Use the required YAML frontmatter schema:

```markdown
---
name: <skill-name>
description: One-line summary of the multi-step workflow.
triggers:
  - "phrase or scenario that activates this skill"
  - "another trigger phrase"
tools_required:
  - file_read
  - file_edit
  - terminal
---

# <Skill Title>

**Core Principle:** One-sentence non-negotiable rule.

## Phase 1: ...
1. ...
2. **Gate:** What must be true before moving to Phase 2.
```

3. Test syncing your new skill:
   ```bash
   node scripts/sync.mjs --ide all --skills <skill-name> --dry-run
   ```

---

## Adding a New IDE Adapter

1. Add the IDE slug to `VALID_IDES` in `scripts/sync.mjs`.
2. Add its output mapping inside `planFiles()` in `scripts/sync.mjs`.
3. Update the compatibility matrix in `README.md`.
4. Run `npm test` to verify the generated file paths.
