#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const skillsDir = path.join(root, "skills");
const MAX_AMBIENT_CHARS = 1800;

const errors = [];
const ambient = [];
const manual = [];

function parseFrontmatter(content, file) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    errors.push(`${file}: missing YAML frontmatter`);
    return null;
  }
  const fields = {};
  let currentKey = null;
  for (const rawLine of match[1].split("\n")) {
    const kv = rawLine.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      let val = kv[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      fields[currentKey] = val;
    } else if (currentKey && (rawLine.startsWith("  ") || rawLine.startsWith("\t"))) {
      fields[currentKey] = `${fields[currentKey]} ${rawLine.trim()}`.trim();
    }
  }
  return fields;
}

// 1. Validate skill frontmatter, Codex parity, ambient budget, and script syntax
const skillFolders = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const folder of skillFolders) {
  const skillFile = path.join(skillsDir, folder, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    errors.push(`skills/${folder}: missing SKILL.md`);
    continue;
  }
  const content = fs.readFileSync(skillFile, "utf8");
  const fm = parseFrontmatter(content, `skills/${folder}/SKILL.md`);
  if (!fm) continue;

  if (fm.name !== folder) {
    errors.push(`skills/${folder}/SKILL.md: frontmatter name "${fm.name}" does not match folder "${folder}"`);
  }
  if (!fm.description || fm.description.length < 15) {
    errors.push(`skills/${folder}/SKILL.md: description missing or too short`);
  }
  const rawDescLine = content.match(/^description:\s*(.+)$/m);
  if (rawDescLine) {
    const rawVal = rawDescLine[1].trim();
    if (!rawVal.startsWith('"') && !rawVal.startsWith("'") && !rawVal.startsWith(">") && !rawVal.startsWith("|") && rawVal.includes(": ")) {
      errors.push(`skills/${folder}/SKILL.md: description contains ": " without YAML quotes (breaks strict parsers like Cursor)`);
    }
  }

  const isManual = fm["disable-model-invocation"] === "true";
  const openaiYaml = path.join(skillsDir, folder, "agents", "openai.yaml");

  if (isManual) {
    manual.push({ name: folder, descLen: fm.description.length });
    if (!fs.existsSync(openaiYaml)) {
      errors.push(`skills/${folder}: manual skill missing agents/openai.yaml (needed for Codex)`);
    } else {
      const yamlText = fs.readFileSync(openaiYaml, "utf8");
      if (!yamlText.includes("allow_implicit_invocation: false")) {
        errors.push(`skills/${folder}/agents/openai.yaml: must set allow_implicit_invocation: false`);
      }
    }
  } else {
    ambient.push({ name: folder, descLen: fm.description.length });
    if (fm.description.length > 260) {
      errors.push(`skills/${folder}/SKILL.md: ambient description too long (${fm.description.length} chars; keep <= 260)`);
    }
  }
}

const totalAmbientChars = ambient.reduce((sum, s) => sum + s.descLen, 0);
if (totalAmbientChars > MAX_AMBIENT_CHARS) {
  errors.push(`Ambient skill descriptions total ${totalAmbientChars} chars (limit ${MAX_AMBIENT_CHARS}). Move non-ambient skills to manual-only.`);
}

// 2. Public-repo leak and secret guardrails
const leakRules = [
  { name: "private-vault-or-secret-uri", pattern: /\bop:\/\/|1password/i },
  { name: "private-artifact-url", pattern: /claude\.ai\/artifact\//i },
  { name: "api-key-or-token", pattern: /\b(?:sk_[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|xox[bpoa]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35})\b|BEGIN [A-Z ]*PRIVATE KEY/ },
  { name: "hardcoded-voice-id", pattern: /voice[_ -]?id.{0,20}\b[A-Za-z0-9]{18,24}\b/i },
  { name: "local-machine-path", pattern: /(?:\/Users\/[A-Za-z0-9_.-]+|\/home\/[A-Za-z0-9_.-]+|~\/home\b)/ },
  { name: "email-address", pattern: /[A-Za-z0-9_.+-]+@(?!example\.com\b|users\.noreply\.github\.com\b)[A-Za-z0-9-]+\.[A-Za-z0-9-.]+/ },
  { name: "private-repo-pointer", pattern: /axel-rock\/(?:private-skills|journalist|orage|home)\b|cobl-ai\//i },
  { name: "internal-company-name", pattern: /\b(?:cobl|orage)\b/i },
  { name: "personal-name-in-skill", pattern: /\b(?:axel|rockaxel)\b/i, skipFiles: new Set(["README.md", "LICENSE", "AGENTS.md"]) },
  { name: "private-skill-reference", pattern: /\b(?:spoken-digest|ship-watcher|angle-finder|publish-queue|learning-loop|ghostwriter|tech-article)\b/ },
];

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

const binaryExts = new Set([".mp4", ".mp3", ".wav", ".png", ".jpg", ".jpeg", ".webp", ".gif"]);
const allFiles = walkFiles(root);
for (const file of allFiles) {
  const rel = path.relative(root, file);
  // Skip this guardrail script itself so rule patterns do not self-trigger
  if (rel === "scripts/check-skills.mjs") continue;
  if (binaryExts.has(path.extname(rel).toLowerCase())) continue;

  if (rel.endsWith(".mjs")) {
    const res = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (res.status !== 0) {
      errors.push(`${rel}: JS syntax error: ${(res.stderr || res.stdout).trim()}`);
    }
  } else if (rel.endsWith(".sh")) {
    const res = spawnSync("bash", ["-n", file], { encoding: "utf8" });
    if (res.status !== 0) {
      errors.push(`${rel}: shell syntax error: ${(res.stderr || res.stdout).trim()}`);
    }
  }

  const lines = fs.readFileSync(file, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const rule of leakRules) {
      if (rule.skipFiles && rule.skipFiles.has(rel)) continue;
      if (rule.pattern.test(line)) {
        errors.push(`${rel}:${i + 1}: blocked by public guardrail [${rule.name}]`);
      }
    }
  }
}

console.log(`Skills checked: ${skillFolders.length} total (${ambient.length} ambient, ${manual.length} manual-only)`);
console.log(`Ambient description budget: ${totalAmbientChars} / ${MAX_AMBIENT_CHARS} chars`);
for (const s of ambient) {
  console.log(`  ambient: ${s.name} (${s.descLen} chars)`);
}

if (errors.length > 0) {
  console.error("\nCheck failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("All skill and public-safety checks passed.");
