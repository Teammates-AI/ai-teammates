#!/usr/bin/env node
/**
 * Validates version parity, endpoint consistency, and skill guardrails across
 * every multi-host manifest in Teammates-AI/ai-teammates.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED_MCP_URL = 'https://api-hq.teammates.ai/mcp';
const VERSIONED_MANIFESTS = [
  'plugin.json',
  '.antigravity-plugin/plugin.json',
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  'gemini-extension.json',
  'server.json',
];
const ANTIGRAVITY_ALLOWED_KEYS = new Set([
  '$schema',
  'name',
  'displayName',
  'display_name',
  'description',
  'version',
  'disabled',
  'logo',
  'suggestedPrompts',
  'suggested_prompts',
  'skills',
  'author',
  'homepage',
  'repository',
  'license',
  'keywords',
  'extensions',
]);

const errors = [];
const versions = new Map();

for (const rel of VERSIONED_MANIFESTS) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required manifest: ${rel}`);
    continue;
  }
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in ${rel}: ${err.message}`);
    continue;
  }
  if (typeof parsed.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(parsed.version)) {
    errors.push(`Invalid semver version in ${rel}: ${parsed.version}`);
  } else {
    versions.set(rel, parsed.version);
  }
}

const uniqueVersions = new Set(versions.values());
if (uniqueVersions.size !== 1) {
  errors.push(
    `Version drift across manifests: ${JSON.stringify(Object.fromEntries(versions))}`,
  );
}

// Verify canonical MCP endpoint across server & mcp manifests
for (const rel of ['.mcp.json', 'mcp.json', 'mcp_config.json', 'gemini-extension.json', 'server.json']) {
  const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (!raw.includes(EXPECTED_MCP_URL)) {
    errors.push(`${rel} does not reference canonical MCP URL ${EXPECTED_MCP_URL}`);
  }
}

// Verify plugin.json and .antigravity-plugin/plugin.json strictly match Antigravity v1 schema
const rootPluginRaw = fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8');
const agyPluginRaw = fs.readFileSync(path.join(ROOT, '.antigravity-plugin/plugin.json'), 'utf8');
if (rootPluginRaw !== agyPluginRaw) {
  errors.push('plugin.json and .antigravity-plugin/plugin.json must stay identical');
}
const rootPlugin = JSON.parse(rootPluginRaw);
for (const rel of ['plugin.json', '.antigravity-plugin/plugin.json']) {
  const parsed = JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  for (const key of Object.keys(parsed)) {
    if (!ANTIGRAVITY_ALLOWED_KEYS.has(key)) {
      errors.push(`${rel} contains unknown Antigravity schema key "${key}"`);
    }
  }
}
const forbiddenMediaRe = /\b(photo|photos|video|videos|shoot|shooting|shoot_campaign_assets)\b/i;
for (const prompt of rootPlugin.suggestedPrompts ?? []) {
  if (forbiddenMediaRe.test(String(prompt))) {
    errors.push(`plugin.json suggestedPrompts contains disallowed media-gen reference: ${prompt}`);
  }
}

// Verify skills/ files obey SOURCE.md guardrail
function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const next = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(next));
    else if (entry.name.endsWith('.md')) files.push(next);
  }
  return files;
}
for (const file of walk(path.join(ROOT, 'skills'))) {
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, 'utf8');
  if (forbiddenMediaRe.test(text)) {
    errors.push(`${rel} contains disallowed media-gen reference (see SOURCE.md)`);
  }
}

if (errors.length > 0) {
  console.error('Manifest validation FAILED:');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `OK: ${VERSIONED_MANIFESTS.length} manifests synced at v${[...uniqueVersions][0]}, canonical MCP URL verified, skills clean.`,
);
