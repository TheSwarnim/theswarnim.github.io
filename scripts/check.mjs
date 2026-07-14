#!/usr/bin/env node
/**
 * Project health check — used by `make check`.
 * Verifies Node, dependencies, blog artifacts, and common foot-guns.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIN_NODE = 18;

const ok = (msg) => console.log(`  ✓ ${msg}`);
const warn = (msg) => console.log(`  ⚠ ${msg}`);
const fail = (msg) => console.log(`  ✗ ${msg}`);

let errors = 0;
let warnings = 0;

function must(cond, good, bad) {
  if (cond) ok(good);
  else {
    fail(bad);
    errors += 1;
  }
}

function soft(cond, good, softBad) {
  if (cond) ok(good);
  else {
    warn(softBad);
    warnings += 1;
  }
}

console.log('\nProject check\n');

// Node
const major = Number(process.versions.node.split('.')[0]);
must(major >= MIN_NODE, `Node ${process.versions.node}`, `Node >= ${MIN_NODE} required (got ${process.versions.node})`);

// Package manager / deps
const hasNodeModules = fs.existsSync(path.join(ROOT, 'node_modules'));
const hasVite = fs.existsSync(path.join(ROOT, 'node_modules', 'vite'));
const hasMarked = fs.existsSync(path.join(ROOT, 'node_modules', 'marked'));
must(hasNodeModules, 'node_modules present', 'node_modules missing — run: make install');
must(hasVite && hasMarked, 'vite + marked installed', 'Missing packages — run: make install');

// Blog content + generated
const contentDir = path.join(ROOT, 'content', 'blog');
const generated = path.join(ROOT, 'src', 'generated');
const bundle = path.join(generated, 'blog-bundle.json');
const index = path.join(generated, 'blog-index.json');

must(fs.existsSync(contentDir), 'content/blog/ exists', 'content/blog/ missing');
soft(fs.existsSync(bundle), 'src/generated/blog-bundle.json', 'blog-bundle.json missing — run: make blog');
soft(fs.existsSync(index), 'src/generated/blog-index.json', 'blog-index.json missing — run: make blog');

const mdFiles = fs.existsSync(contentDir)
  ? fs.readdirSync(contentDir).filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md')
  : [];

let published = 0;
let drafts = 0;
for (const f of mdFiles) {
  const t = fs.readFileSync(path.join(contentDir, f), 'utf8');
  if (/^draft:\s*true/m.test(t)) drafts += 1;
  else published += 1;
}
ok(`${published} published post(s), ${drafts} draft(s)`);

if (fs.existsSync(bundle)) {
  try {
    const data = JSON.parse(fs.readFileSync(bundle, 'utf8'));
    soft(
      (data.posts || []).length === published,
      `bundle matches published count (${published})`,
      `bundle has ${(data.posts || []).length} posts but ${published} published — run: make blog`
    );
  } catch {
    fail('blog-bundle.json is invalid JSON');
    errors += 1;
  }
}

// Domain / SEO foot-guns
const robots = fs.readFileSync(path.join(ROOT, 'public', 'robots.txt'), 'utf8');
soft(
  robots.includes('theswarnim.github.io'),
  'robots.txt points at theswarnim.github.io',
  'robots.txt does not mention theswarnim.github.io'
);
soft(!fs.existsSync(path.join(ROOT, 'public', 'CNAME')), 'no CNAME (GitHub Pages user site)', 'public/CNAME exists — remove if staying on *.github.io');

// Scripts
for (const s of ['build-blog.mjs', 'new-post.mjs', 'vite-blog-plugin.mjs', 'check.mjs']) {
  must(fs.existsSync(path.join(ROOT, 'scripts', s)), `scripts/${s}`, `missing scripts/${s}`);
}

// Optional: try import generated via vite-less sanity of build script
try {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-blog.mjs')], {
    cwd: ROOT,
    stdio: 'pipe',
  });
  ok('build-blog.mjs runs');
} catch (e) {
  fail(`build-blog.mjs failed: ${e?.stderr?.toString?.() || e.message}`);
  errors += 1;
}

console.log('');
if (errors) {
  console.log(`Result: ${errors} error(s), ${warnings} warning(s)`);
  console.log('Fix the ✗ items, then re-run: make check\n');
  process.exit(1);
}
console.log(`Result: OK${warnings ? ` (${warnings} warning(s))` : ''}`);
console.log('Next: make dev   or   make build\n');
