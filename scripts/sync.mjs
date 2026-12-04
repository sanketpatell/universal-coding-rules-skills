#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const SCRIPT_DIR =
  typeof import.meta.dirname === "string"
    ? import.meta.dirname
    : path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
const REPO_ROOT = path.resolve(SCRIPT_DIR, "..");
const SRC_DIR = path.join(REPO_ROOT, "src");
const CORE_RULES_DIR = path.join(SRC_DIR, "rules", "core");
const UI_RULES_DIR = path.join(SRC_DIR, "rules", "ui");
const LANG_RULES_DIR = path.join(SRC_DIR, "rules", "languages");
const SKILLS_DIR = path.join(SRC_DIR, "skills");

const VALID_IDES = ["cursor", "claude", "copilot", "windsurf", "agents-md", "gemini"];

function printHelp() {
  console.log(`universal-coding-rules-skills (ucrs) — Zero-dependency multi-IDE rules & skills sync

Usage:
  node scripts/sync.mjs [options]

Options:
  --ide <list|all>         Target IDE(s): cursor, claude, copilot, windsurf, agents-md, gemini, all
                           (comma-separated allowed; default: all)
  --lang <list|all|none>   Language packs to include (e.g., typescript,python; default: all)
  --ui / --no-ui           Include or skip UI & adaptive design rules (default: --ui)
  --skills <list|all|none> Skills to include (e.g., systematic-debugging,pre-pr-review; default: all)
  --out <dir>              Target output directory (default: current working directory)
  --force                  Overwrite existing files (by default, existing files are skipped)
  --dry-run                Print files that would be generated without writing to disk
  --help, -h               Show this help message

Examples:
  node scripts/sync.mjs --ide all --lang typescript,python --dry-run
  node scripts/sync.mjs --ide cursor,claude --lang go --no-ui --out ../my-app
  node scripts/sync.mjs --ide agents-md --lang none --skills all
`);
}

function parseArgs(argv) {
  const opts = {
    ide: "all",
    lang: "all",
    ui: true,
    skills: "all",
    out: process.cwd(),
    force: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--ui") {
      opts.ui = true;
    } else if (arg === "--no-ui") {
      opts.ui = false;
    } else if (arg === "--ide" || arg.startsWith("--ide=")) {
      opts.ide = arg.includes("=") ? arg.split("=")[1] : argv[++i];
    } else if (arg === "--lang" || arg.startsWith("--lang=")) {
      opts.lang = arg.includes("=") ? arg.split("=")[1] : argv[++i];
    } else if (arg === "--skills" || arg.startsWith("--skills=")) {
      opts.skills = arg.includes("=") ? arg.split("=")[1] : argv[++i];
    } else if (arg === "--out" || arg.startsWith("--out=")) {
      const val = arg.includes("=") ? arg.split("=")[1] : argv[++i];
      opts.out = path.resolve(process.cwd(), val);
    } else {
      throw new Error(`Unknown argument: ${arg}. Run with --help for usage.`);
    }
  }

  return opts;
}

/**
 * Minimal YAML frontmatter parser (zero dependencies).
 * Supports scalar strings, booleans, inline arrays (["a", "b"]), and multi-line lists (- item).
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw.trim() };
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const meta = {};
  const lines = yamlBlock.split(/\r?\n/);

  let currentListKey = null;
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const listItemMatch = line.match(/^\s+-\s+(.*)$/);
    if (listItemMatch && currentListKey) {
      meta[currentListKey].push(stripQuotes(listItemMatch[1].trim()));
      continue;
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kvMatch) continue;

    const [, key, rawVal] = kvMatch;
    const val = rawVal.trim();
    currentListKey = null;

    if (val === "") {
      meta[key] = [];
      currentListKey = key;
    } else if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      meta[key] = inner
        ? inner.split(",").map((s) => stripQuotes(s.trim()))
        : [];
    } else if (val === "true") {
      meta[key] = true;
    } else if (val === "false") {
      meta[key] = false;
    } else {
      meta[key] = stripQuotes(val);
    }
  }

  return { meta, body };
}

function stripQuotes(str) {
  if (
    (str.startsWith('"') && str.endsWith('"')) ||
    (str.startsWith("'") && str.endsWith("'"))
  ) {
    return str.slice(1, -1);
  }
  return str;
}

function loadMarkdownDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { meta, body } = parseFrontmatter(raw);
      return {
        file,
        slug: path.basename(file, ".md"),
        meta,
        body,
        raw,
      };
    });
}

function loadSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .map((name) => {
      const skillFile = path.join(SKILLS_DIR, name, "SKILL.md");
      if (!fs.existsSync(skillFile)) return null;
      const raw = fs.readFileSync(skillFile, "utf8");
      const { meta, body } = parseFrontmatter(raw);
      return { name, meta, body, raw };
    })
    .filter(Boolean);
}

function filterSelection(items, selection, keyFn, label) {
  if (!selection || selection === "all") return items;
  if (selection === "none") return [];

  const requested = selection
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const available = new Set(items.map((item) => keyFn(item).toLowerCase()));
  const unknown = requested.filter((r) => !available.has(r));
  if (unknown.length > 0) {
    throw new Error(
      `Unknown ${label}: ${unknown.join(", ")}. Available: ${[...available].join(", ")}`
    );
  }

  return items.filter((item) => requested.includes(keyFn(item).toLowerCase()));
}

function resolveIdes(ideFlag) {
  if (!ideFlag || ideFlag === "all") return [...VALID_IDES];
  const requested = ideFlag
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const unknown = requested.filter((i) => !VALID_IDES.includes(i));
  if (unknown.length > 0) {
    throw new Error(
      `Unknown IDE(s): ${unknown.join(", ")}. Valid options: ${VALID_IDES.join(", ")}, all`
    );
  }
  return requested;
}

function buildCombinedDocument({ title, coreRules, uiRules, langRules, skills, skillsDirHint }) {
  const sections = [
    `# ${title}`,
    "",
    "> Generated by `universal-coding-rules-skills`. Do not edit generated sections manually; re-run `sync.mjs` to update.",
    "",
    "## Core Engineering Rules",
    "",
  ];

  for (const rule of coreRules) {
    sections.push(rule.body, "", "---", "");
  }

  if (uiRules.length > 0) {
    sections.push("## UI & Adaptive Design Rules", "");
    for (const rule of uiRules) {
      sections.push(rule.body, "", "---", "");
    }
  }

  if (langRules.length > 0) {
    sections.push("## Language-Specific Rules", "");
    for (const rule of langRules) {
      sections.push(rule.body, "", "---", "");
    }
  }

  if (skills.length > 0) {
    sections.push("## Available Agent Skills", "");
    for (const skill of skills) {
      const desc = skill.meta.description || "";
      const loc = skillsDirHint ? ` (\`${skillsDirHint}/${skill.name}/SKILL.md\`)` : "";
      sections.push(`- **${skill.name}**${loc}: ${desc}`);
    }
    sections.push("");
  }

  return sections.join("\n");
}

function formatCursorMdc(rule) {
  const description = rule.meta.description || rule.meta.title || rule.slug;
  const globs = Array.isArray(rule.meta.globs) ? rule.meta.globs.join(", ") : "**/*";
  const alwaysApply = Boolean(rule.meta.alwaysApply);

  return [
    "---",
    `description: ${description}`,
    `globs: ${globs}`,
    `alwaysApply: ${alwaysApply}`,
    "---",
    "",
    rule.body,
    "",
  ].join("\n");
}

function formatCopilotScopedInstruction(rule) {
  const applyTo = Array.isArray(rule.meta.globs) ? rule.meta.globs.join(",") : "**/*";
  return [
    "---",
    `applyTo: "${applyTo}"`,
    "---",
    "",
    rule.body,
    "",
  ].join("\n");
}

function planFiles({ ides, coreRules, uiRules, langRules, skills, outDir }) {
  const allRules = [...coreRules, ...uiRules, ...langRules];
  const outputs = [];

  const add = (relPath, content, ide) => {
    outputs.push({
      ide,
      relPath,
      absPath: path.join(outDir, relPath),
      content,
    });
  };

  for (const ide of ides) {
    if (ide === "agents-md") {
      add(
        "AGENTS.md",
        buildCombinedDocument({
          title: "AGENTS.md — Universal Coding Rules & Skills",
          coreRules,
          uiRules,
          langRules,
          skills,
          skillsDirHint: null,
        }),
        ide
      );
    }

    if (ide === "cursor") {
      for (const rule of allRules) {
        const ruleId = rule.meta.id || rule.slug;
        add(path.join(".cursor", "rules", `${ruleId}.mdc`), formatCursorMdc(rule), ide);
      }
      for (const skill of skills) {
        add(path.join(".cursor", "skills", skill.name, "SKILL.md"), skill.raw, ide);
      }
    }

    if (ide === "claude") {
      add(
        "CLAUDE.md",
        buildCombinedDocument({
          title: "CLAUDE.md — Project Rules & Agent Skills",
          coreRules,
          uiRules,
          langRules,
          skills,
          skillsDirHint: ".claude/skills",
        }),
        ide
      );
      for (const skill of skills) {
        add(path.join(".claude", "skills", skill.name, "SKILL.md"), skill.raw, ide);
      }
    }

    if (ide === "copilot") {
      add(
        path.join(".github", "copilot-instructions.md"),
        buildCombinedDocument({
          title: "GitHub Copilot Instructions",
          coreRules,
          uiRules: [],
          langRules: [],
          skills,
          skillsDirHint: null,
        }),
        ide
      );
      for (const rule of uiRules) {
        const name = rule.meta.id || rule.slug;
        add(
          path.join(".github", "instructions", `${name}.instructions.md`),
          formatCopilotScopedInstruction(rule),
          ide
        );
      }
      for (const rule of langRules) {
        const lang = rule.meta.language || rule.slug;
        add(
          path.join(".github", "instructions", `${lang}.instructions.md`),
          formatCopilotScopedInstruction(rule),
          ide
        );
      }
    }

    if (ide === "windsurf") {
      for (const rule of allRules) {
        const ruleId = rule.meta.id || rule.slug;
        add(path.join(".windsurf", "rules", `${ruleId}.md`), rule.raw, ide);
      }
      for (const skill of skills) {
        add(path.join(".windsurf", "skills", skill.name, "SKILL.md"), skill.raw, ide);
      }
    }

    if (ide === "gemini") {
      add(
        "GEMINI.md",
        buildCombinedDocument({
          title: "GEMINI.md — Project Rules & Agent Skills",
          coreRules,
          uiRules,
          langRules,
          skills,
          skillsDirHint: ".gemini/skills",
        }),
        ide
      );
      for (const skill of skills) {
        add(path.join(".gemini", "skills", skill.name, "SKILL.md"), skill.raw, ide);
      }
    }
  }

  return outputs;
}

function main() {
  try {
    const opts = parseArgs(process.argv.slice(2));
    if (opts.help) {
      printHelp();
      process.exit(0);
    }

    const ides = resolveIdes(opts.ide);
    const coreRules = loadMarkdownDir(CORE_RULES_DIR);
    const uiRules = opts.ui ? loadMarkdownDir(UI_RULES_DIR) : [];
    const allLangRules = loadMarkdownDir(LANG_RULES_DIR);
    const allSkills = loadSkills();

    const langRules = filterSelection(
      allLangRules,
      opts.lang,
      (r) => r.meta.language || r.slug,
      "language(s)"
    );
    const skills = filterSelection(allSkills, opts.skills, (s) => s.name, "skill(s)");

    const planned = planFiles({
      ides,
      coreRules,
      uiRules,
      langRules,
      skills,
      outDir: opts.out,
    });

    const modeLabel = opts.dryRun ? "[DRY RUN]" : "[SYNC]";
    console.log(
      `${modeLabel} Target IDEs: ${ides.join(", ")} | UI Rules: ${
        opts.ui ? "on" : "off"
      } | Languages: ${
        langRules.map((r) => r.meta.language || r.slug).join(", ") || "none"
      } | Skills: ${skills.map((s) => s.name).join(", ") || "none"}`
    );
    console.log(`${modeLabel} Output directory: ${opts.out}\n`);

    let writtenCount = 0;
    let skippedCount = 0;

    for (const file of planned) {
      const exists = fs.existsSync(file.absPath);
      if (exists && !opts.force) {
        skippedCount += 1;
        const label = opts.dryRun ? "would skip  " : "skipped     ";
        console.log(`  ${label} [${file.ide}]  ${file.relPath} (exists; use --force to overwrite)`);
        continue;
      }

      writtenCount += 1;
      if (opts.dryRun) {
        const label = exists ? "would update" : "would write ";
        console.log(`  ${label} [${file.ide}]  ${file.relPath}`);
      } else {
        fs.mkdirSync(path.dirname(file.absPath), { recursive: true });
        fs.writeFileSync(file.absPath, file.content, "utf8");
        const label = exists ? "overwrote   " : "wrote       ";
        console.log(`  ${label} [${file.ide}]  ${file.relPath}`);
      }
    }

    const actionWord = opts.dryRun ? "planned" : "generated";
    const skipNote = skippedCount > 0 ? `, ${skippedCount} skipped (already exist)` : "";
    console.log(`\n${modeLabel} ${writtenCount} file(s) ${actionWord}${skipNote}.`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
