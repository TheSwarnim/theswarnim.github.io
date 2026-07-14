#!/usr/bin/env node
/**
 * Static blog generator for Vite + GitHub Pages.
 *
 * Watched automatically in `npm run dev` (see scripts/vite-blog-plugin.mjs).
 * Manual: `npm run build:blog` or `make blog`.
 *
 * Images:
 *   public/blog/heroes/<name>.{svg,png,webp}  — cover (frontmatter `hero`)
 *   public/blog/images/<slug>/...             — inline images
 *   ![Alt](/blog/images/my-slug/diagram.png "Caption")
 *
 * Outputs:
 *   src/generated/blog-bundle.json  — single file the app imports (HMR-friendly)
 *   src/generated/blog-index.json   — lightweight index
 *   src/generated/posts/<slug>.json — per-post files
 *   public/sitemap.xml
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content', 'blog');
const OUT_DIR = path.join(ROOT, 'src', 'generated');
const POSTS_OUT = path.join(OUT_DIR, 'posts');
const SITE = 'https://theswarnim.github.io';

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

const renderer = new marked.Renderer();
renderer.heading = function heading({ tokens, depth, text }) {
  const plain = this.parser.parseInline(tokens);
  const id = slugify(text);
  return `<h${depth} id="${id}">${plain}</h${depth}>\n`;
};
renderer.image = function image({ href, title, text }) {
  const src = href || '';
  const alt = text || '';
  const caption = title || '';
  const img = `<img src="${src}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" />`;
  if (caption) {
    return `<figure class="blog-figure">${img}<figcaption>${caption}</figcaption></figure>\n`;
  }
  return `<figure class="blog-figure">${img}</figure>\n`;
};

marked.setOptions({ gfm: true, breaks: false, renderer });

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw.trim() };

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (value === 'true' || value === 'false') {
      value = value === 'true';
    }
    meta[key] = value;
  }
  return { meta, body: match[2].trim() };
}

function readingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function extractToc(body) {
  const toc = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) continue;
    toc.push({ level: m[1].length, text: m[2].trim(), id: slugify(m[2]) });
  }
  return toc;
}

function ensureDirs() {
  fs.mkdirSync(POSTS_OUT, { recursive: true });
  fs.mkdirSync(CONTENT_DIR, { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'public', 'blog', 'images'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'public', 'blog', 'heroes'), { recursive: true });
}

function loadPosts() {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md')
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
      const { meta, body } = parseFrontmatter(raw);
      const slug = meta.slug || file.replace(/\.md$/, '');
      const draft = meta.draft === true;
      const html = marked.parse(body);
      const date = meta.date || '1970-01-01';

      return {
        slug,
        title: meta.title || slug,
        description: meta.description || '',
        date,
        updated: meta.updated || date,
        tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : [],
        hero: meta.hero || '',
        author: meta.author || 'Swarnim Pratap Singh',
        draft,
        readingTime: readingTime(body),
        toc: extractToc(body),
        html,
        body,
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function writeSitemap(posts) {
  const urls = [
    { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE}/#/blog`, changefreq: 'weekly', priority: '0.9' },
    ...posts.map((p) => ({
      loc: `${SITE}/#/blog/${p.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
      lastmod: p.updated || p.date,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml);
}

export function buildBlog({ quiet = false } = {}) {
  ensureDirs();
  const posts = loadPosts();

  for (const f of fs.readdirSync(POSTS_OUT)) {
    if (f.endsWith('.json')) fs.unlinkSync(path.join(POSTS_OUT, f));
  }

  const index = posts.map(
    ({ slug, title, description, date, updated, tags, hero, author, readingTime }) => ({
      slug,
      title,
      description,
      date,
      updated,
      tags,
      hero,
      author,
      readingTime,
    })
  );

  const generatedAt = new Date().toISOString();

  fs.writeFileSync(
    path.join(OUT_DIR, 'blog-index.json'),
    JSON.stringify({ generatedAt, posts: index }, null, 2)
  );

  const bundlePosts = posts.map(({ body, draft, ...rest }) => rest);
  fs.writeFileSync(
    path.join(OUT_DIR, 'blog-bundle.json'),
    JSON.stringify({ generatedAt, posts: bundlePosts }, null, 2)
  );

  for (const post of posts) {
    const { body, ...rest } = post;
    fs.writeFileSync(path.join(POSTS_OUT, `${post.slug}.json`), JSON.stringify(rest, null, 2));
  }

  writeSitemap(posts);
  if (!quiet) console.log(`✓ Built ${posts.length} blog post(s) → src/generated/`);
  return { count: posts.length, posts: index };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) buildBlog();
