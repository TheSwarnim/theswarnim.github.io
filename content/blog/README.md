# Blog

Author notes for this repo (not shown on the public site).

## One-liner workflow

```bash
make setup                         # once after clone
make new TITLE="My post title"
# edit content/blog/<slug>.md → set draft: false when ready
# make dev auto-reloads on save
make ship MSG="Add post about X"   # verify + commit + push → live
```

While `make dev` is running, saving Markdown or blog images under `content/blog/` / `public/blog/` rebuilds and refreshes the browser.

Or without Make:

```bash
npm run new:post -- "My post title"
npm run build:blog
```

Run `make help` for all targets.

## Quick start (manual)

1. Create `content/blog/<slug>.md` with the frontmatter template below
2. Optional cover: `public/blog/heroes/<name>.webp` (or png/svg) → set `hero: /blog/heroes/<name>.webp`
3. Inline images: put files under `public/blog/images/<slug>/` and reference them in Markdown
4. Run `make blog` (or `npm run build:blog`)

Published posts appear on `/#/blog` and `/#/blog/<slug>`.

## Frontmatter

```md
---
title: "Your post title"
description: "One sentence readers see on cards and in search previews."
date: 2026-07-14
updated: 2026-07-14
tags: [observability, sre]
hero: /blog/heroes/my-cover.webp
author: Swarnim Pratap Singh
draft: false
---
```

| Field | Required | Notes |
|-------|----------|-------|
| `title` | yes | Page title + cards |
| `description` | yes | Preview / meta description |
| `date` | yes | `YYYY-MM-DD` (sorts newest first) |
| `updated` | no | Defaults to `date` |
| `tags` | no | List of strings |
| `hero` | no | Cover image under `public/` |
| `author` | no | Defaults to site owner |
| `draft` | no | `true` = keep file, do not publish |
| `slug` | no | Defaults to filename |

## Images

**Cover (hero)** — used on cards and at the top of the post:

```text
public/blog/heroes/my-cover.webp
→ hero: /blog/heroes/my-cover.webp
```

**Inline images** — keep them next to the post slug so nothing gets lost:

```text
public/blog/images/my-slug/architecture.png
```

In the Markdown body:

```md
![Architecture overview](/blog/images/my-slug/architecture.png)

![Same image with a caption](/blog/images/my-slug/architecture.png "How traffic enters the pipeline")
```

Paths always start with `/` and live under `public/` so Vite serves them as-is in prod.

Prefer WebP or compressed PNG. SVG works for diagrams.

## What the build gives you

- Static JSON for each post (HTML + metadata)
- Sitemap entries for GitHub Pages (`https://theswarnim.github.io`)
- Reading time, heading IDs, and a table of contents for posts with sections
- Draft filtering
