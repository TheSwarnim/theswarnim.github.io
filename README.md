# Portfolio

Modern React + Vite + Tailwind portfolio with a chat-like experience.

## Local dev

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Deploy to GitHub Pages (recommended)

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and deploys to GitHub Pages.

### Steps
1. Push to the `main` branch.
2. In GitHub → Settings → Pages, set Source to "GitHub Actions".
3. The workflow publishes `dist/` to Pages.

### Custom domain
- `public/CNAME` contains `theswarnim.com`. After the first deploy:
  - In repo Settings → Pages → Custom domain: enter `theswarnim.com` and save.
  - Add DNS records at your domain provider:
    - A records (apex):
      - `@` → `185.199.108.153`
      - `@` → `185.199.109.153`
      - `@` → `185.199.110.153`
      - `@` → `185.199.111.153`
    - Optional CNAME for `www`:
      - `www` → `theswarnim.github.io`
  - Wait for DNS to propagate, then enable HTTPS in Pages settings if not auto-enabled.

### SEO/static files
- `public/robots.txt` allows crawling and points to the sitemap.
- `public/sitemap.xml` lists the Home and Chat routes.

## Notes
- Router uses hash-based navigation (`#/chat`) to avoid 404s on Pages.
- Avatar asset is bundled via import so production path is handled.
