#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_DIR = path.join(REPO_ROOT, "src", "rules");
const SKILLS_DIR = path.join(REPO_ROOT, "src", "skills");

const RULE_REQUIRED_KEYS = ["id", "title", "description", "scope", "globs", "alwaysApply"];
const SKILL_REQUIRED_KEYS = ["name", "description", "triggers", "tools_required"];
const RULE_SCOPE_BY_DIR = { core: "core", ui: "ui", languages: "language" };
const MAX_RULE_LINES = 80;
const MAX_RULE_LINES_SCOPES = new Set(["ui", "language"]);

const errors = [];
const fail = (file, message) => errors.push(`${path.relative(REPO_ROOT, file)}: ${message}`);

/** Returns { keys:Set<string>, values:Map<string,string>, body:string } or null if no frontmatter. */
function readFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const keys = new Set();
  const values = new Map();
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      keys.add(kv[1]);
      values.set(kv[1], kv[2].trim().replace(/^["']|["']$/g, ""));
    }
  }
  return { keys, values, body: match[2] };
}

function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => path.join(dir, f));
}

function validateRules() {
  const seenIds = new Map();
  let count = 0;

  for (const [dirName, expectedScope] of Object.entries(RULE_SCOPE_BY_DIR)) {
    for (const file of listMarkdown(path.join(RULES_DIR, dirName))) {
      count += 1;
      const raw = fs.readFileSync(file, "utf8");
      const fm = readFrontmatter(raw);
      if (!fm) {
        fail(file, "missing YAML frontmatter block");
        continue;
      }

      for (const key of RULE_REQUIRED_KEYS) {
        if (!fm.keys.has(key)) fail(file, `frontmatter missing required key "${key}"`);
      }

      const scope = fm.values.get("scope");
      if (scope && scope !== expectedScope) {
        fail(file, `scope "${scope}" does not match folder "${dirName}" (expected "${expectedScope}")`);
      }
      if (expectedScope === "language" && !fm.keys.has("language")) {
        fail(file, `language rule must declare "language"`);
      }

      const id = fm.values.get("id");
      if (id) {
        if (seenIds.has(id)) fail(file, `duplicate id "${id}" (also in ${seenIds.get(id)})`);
        else seenIds.set(id, path.relative(REPO_ROOT, file));
      }

      const lineCount = raw.split(/\r?\n/).length;
      if (MAX_RULE_LINES_SCOPES.has(expectedScope) && lineCount > MAX_RULE_LINES) {
        fail(file, `${lineCount} lines exceeds the ${MAX_RULE_LINES}-line limit for ${expectedScope} rules`);
      }
    }
  }
  return count;
}

function validateSkills() {
  let count = 0;
  if (!fs.existsSync(SKILLS_DIR)) return count;

  for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    count += 1;
    const file = path.join(SKILLS_DIR, entry.name, "SKILL.md");
    if (!fs.existsSync(file)) {
      fail(path.join(SKILLS_DIR, entry.name), "missing SKILL.md");
      continue;
    }
    const fm = readFrontmatter(fs.readFileSync(file, "utf8"));
    if (!fm) {
      fail(file, "missing YAML frontmatter block");
      continue;
    }
    for (const key of SKILL_REQUIRED_KEYS) {
      if (!fm.keys.has(key)) fail(file, `frontmatter missing required key "${key}"`);
    }
    const name = fm.values.get("name");
    if (name && name !== entry.name) {
      fail(file, `name "${name}" must match folder "${entry.name}"`);
    }
  }
  return count;
}

const ruleCount = validateRules();
const skillCount = validateSkills();

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):\n`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`OK: validated ${ruleCount} rule(s) and ${skillCount} skill(s).`);
