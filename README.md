# Portfolio

Personal site for Swarnim Pratap Singh — React + Vite + Tailwind + Motion.

Live: [https://theswarnim.github.io](https://theswarnim.github.io)

## Commands (`make help`)

```bash
make setup                         # first clone: install + blog + check
make dev                           # local server (Markdown auto-reloads)
make new TITLE="My post title"     # scaffold a draft post
make check                         # verify project is build-ready
make build                         # production build → dist/
make publish                       # verify only (does NOT push)
make ship MSG="Add blog post"      # commit + push → GitHub Pages deploy
```

Full list: `make help`.

## Blog

```bash
make new TITLE="My post title"     # creates content/blog/<slug>.md + images folder
# edit the file, set draft: false
# with make dev running, save = auto reload
make ship MSG="Add post about X"   # build, commit, push (goes live)
```

Details: [`content/blog/README.md`](content/blog/README.md)

Routes: `/#/blog`, `/#/blog/<slug>`.

## Deploy

Pushing to `main` runs GitHub Actions → GitHub Pages.

- Or: `make ship MSG="…"` (local verify + commit + push)
- Or: `make publish` then push yourself

Site: `https://theswarnim.github.io`
