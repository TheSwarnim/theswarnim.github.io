#!/usr/bin/env node
/**
 * Scaffold a new blog post.
 *
 * Usage:
 *   node scripts/new-post.mjs "My post title"
 *   node scripts/new-post.mjs "My post title" --slug custom-slug
 *   node scripts/new-post.mjs "My post title" --publish   # draft: false
 *
 * Or via Make:
 *   make new TITLE="My post title"
 *   make new TITLE="My post title" PUBLISH=1
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'content', 'blog');
const IMAGES = path.join(ROOT, 'public', 'blog', 'images');

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function parseArgs(argv) {
  const flags = new Set();
  const kv = {};
  const positionals = [];

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--publish' || a === '-p') {
      flags.add('publish');
      continue;
    }
    if (a === '--draft' || a === '-d') {
      flags.add('draft');
      continue;
    }
    if (a === '--slug' || a === '-s') {
      kv.slug = argv[++i];
      continue;
    }
    if (a === '--help' || a === '-h') {
      flags.add('help');
      continue;
    }
    if (a.startsWith('--')) {
      console.error(`Unknown flag: ${a}`);
      process.exit(1);
    }
    positionals.push(a);
  }

  return { flags, kv, title: positionals.join(' ').trim() };
}

function usage() {
  console.log(`Usage:
  npm run new:post -- "Your post title"
  make new TITLE="Your post title"
  make new TITLE="Your post title" PUBLISH=1

Flags:
  --slug, -s     Custom URL slug
  --publish, -p  Start with draft: false (live after build + push)
  --draft, -d    Start as draft (default)
`);
}

function main() {
  const { flags, kv, title } = parseArgs(process.argv.slice(2));

  if (flags.has('help') || !title) {
    usage();
    process.exit(title ? 0 : 1);
  }

  const slug = slugify(kv.slug || title);
  if (!slug) {
    console.error('Could not derive a slug from the title.');
    process.exit(1);
  }

  const file = path.join(CONTENT, `${slug}.md`);
  if (fs.existsSync(file)) {
    console.error(`Already exists: content/blog/${slug}.md`);
    process.exit(1);
  }

  const asDraft = !flags.has('publish');
  const date = today();
  const imgDir = path.join(IMAGES, slug);

  fs.mkdirSync(CONTENT, { recursive: true });
  fs.mkdirSync(imgDir, { recursive: true });

  const body = `---
title: "${title.replace(/"/g, '\\"')}"
description: "One sentence readers see on cards and in search previews."
date: ${date}
updated: ${date}
tags: []
hero: 
author: Swarnim Pratap Singh
draft: ${asDraft}
---

Write your post here.

## Section

Put inline images in \`public/blog/images/${slug}/\`, then reference them:

\`\`\`md
![Alt text](/blog/images/${slug}/diagram.png "Optional caption")
\`\`\`

Optional cover: drop a file in \`public/blog/heroes/\` and set \`hero: /blog/heroes/your-file.webp\` above.
`;

  fs.writeFileSync(file, body);

  console.log(`✓ Created content/blog/${slug}.md`);
  console.log(`✓ Image folder public/blog/images/${slug}/`);
  console.log(asDraft ? '  draft: true  → set draft: false when ready to publish' : '  draft: false → will go live on next push to main');
  console.log(`
Next:
  1. Edit the post + description
  2. make blog          # regenerate site data
  3. make publish       # verify build, then commit & push
`);
}

main();
