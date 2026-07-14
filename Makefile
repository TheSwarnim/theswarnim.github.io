# Portfolio Makefile — run `make` / `make help`
#
# Typical flows:
#   make setup          first-time install + generate blog + verify
#   make dev            local server (auto-rebuilds blog on save)
#   make new TITLE="…"  scaffold a post
#   make ship MSG="…"   build, stage site files, commit, push to main
#
# Live site: https://theswarnim.github.io
# Blog:      https://theswarnim.github.io/#/blog

.DEFAULT_GOAL := help

.PHONY: help setup install deps blog new list check doctor clean \
        build all ci dev preview verify publish ship status lint

TITLE   ?=
SLUG    ?=
PUBLISH ?= 0
MSG     ?= Update site
PUSH    ?= 0

# Prefer npm (package-lock.json). Override: make install PM=pnpm
PM ?= npm

ifeq ($(PM),pnpm)
  INSTALL = pnpm install
  RUN     = pnpm
else ifeq ($(PM),yarn)
  INSTALL = yarn install
  RUN     = yarn
else
  INSTALL = npm install
  RUN     = npm run
endif

# ── Help ────────────────────────────────────────────────────────────

help:
	@echo ""
	@echo "Setup"
	@echo "  make setup                          Install deps + generate blog + check"
	@echo "  make install                        Install node_modules only"
	@echo "  make check                          Verify project is build-ready"
	@echo ""
	@echo "Blog"
	@echo "  make new TITLE=\"My post title\"      Scaffold draft + image folder"
	@echo "  make new TITLE=\"…\" PUBLISH=1        Scaffold already publishable"
	@echo "  make new TITLE=\"…\" SLUG=my-slug     Custom URL slug"
	@echo "  make blog                           Regenerate JSON + sitemap"
	@echo "  make list                           List published vs drafts"
	@echo ""
	@echo "Build / run"
	@echo "  make dev                            Dev server (watches Markdown)"
	@echo "  make build                          Production build → dist/"
	@echo "  make all                            install + blog + production build"
	@echo "  make preview                        Serve dist/ locally"
	@echo "  make clean                          Remove dist/ (+ optional generated)"
	@echo "  make verify                         check + production build"
	@echo ""
	@echo "Ship (GitHub Pages)"
	@echo "  make publish                        verify build; print git steps (no push)"
	@echo "  make ship MSG=\"Add post\"            commit staged site files + push main"
	@echo "  make status                         git status + blog list"
	@echo ""
	@echo "Live: https://theswarnim.github.io"
	@echo "Blog: https://theswarnim.github.io/#/blog"
	@echo ""

# ── Setup ───────────────────────────────────────────────────────────

setup: install blog check
	@echo ""
	@echo "Setup complete. Run: make dev"

install deps:
	@echo "→ $(INSTALL)"
	@$(INSTALL)
	@echo "✓ dependencies installed"

# ── Blog ────────────────────────────────────────────────────────────

new:
ifndef TITLE
	$(error TITLE is required. Example: make new TITLE="My post title")
endif
	@node scripts/new-post.mjs "$(TITLE)" $(if $(SLUG),--slug "$(SLUG)",) $(if $(filter 1 true yes,$(PUBLISH)),--publish,)

blog:
	@node scripts/build-blog.mjs

list:
	@node -e "\
	const fs=require('fs'),path=require('path');\
	const dir='content/blog';\
	const files=fs.readdirSync(dir).filter(f=>f.endsWith('.md')&&f.toLowerCase()!=='readme.md');\
	const posts=files.map(f=>{\
	  const t=fs.readFileSync(path.join(dir,f),'utf8');\
	  return {f, draft:/^draft:\\s*true/m.test(t)};\
	});\
	console.log('Published:');\
	const live=posts.filter(p=>!p.draft);\
	console.log(live.length?live.map(p=>'  '+p.f).join('\\n'):'  (none)');\
	console.log('\\nDrafts:');\
	const drafts=posts.filter(p=>p.draft);\
	console.log(drafts.length?drafts.map(p=>'  '+p.f).join('\\n'):'  (none)');\
	"

# ── Quality ─────────────────────────────────────────────────────────

check doctor:
	@node scripts/check.mjs

lint:
	@if [ -f .eslintrc.cjs ] || [ -f .eslintrc.js ] || [ -f eslint.config.js ]; then \
		$(RUN) lint; \
	else \
		echo "⚠ No ESLint config yet — skip (add .eslintrc.cjs to enable)"; \
	fi

# ── Build / run ─────────────────────────────────────────────────────

# Ensure deps + blog exist before long-running or production commands
_require-deps:
	@test -d node_modules/vite || (echo "✗ Missing deps. Run: make install" && exit 1)

_require-blog:
	@test -f src/generated/blog-bundle.json || node scripts/build-blog.mjs

dev: _require-deps _require-blog
	@$(RUN) dev

build: _require-deps blog
	@$(RUN) build
	@echo "✓ dist/ ready"

all: install blog build
	@echo "✓ full pipeline OK"

ci: all check
	@echo "✓ CI-equivalent pipeline OK"

preview: _require-deps
	@test -d dist || (echo "✗ No dist/. Run: make build" && exit 1)
	@$(RUN) preview

clean:
	@rm -rf dist .vite
	@echo "✓ removed dist/ and .vite/"
	@echo "  (generated blog kept — use make clean-gen to wipe)"

clean-gen: clean
	@rm -rf src/generated/posts/*.json src/generated/blog-bundle.json src/generated/blog-index.json
	@echo "✓ removed generated blog JSON — run: make blog"

verify: check build
	@echo "✓ verified"

# ── Ship ────────────────────────────────────────────────────────────

# Verify only — does NOT push. Use make ship to push.
publish: verify
	@echo ""
	@echo "Build verified. This did NOT push."
	@echo ""
	@echo "To go live on GitHub Pages:"
	@echo "  make ship MSG=\"Describe your change\""
	@echo ""
	@echo "Or manually:"
	@echo "  git add -A && git commit -m \"…\" && git push origin main"
	@echo ""
	@echo "Live site: https://theswarnim.github.io"
	@echo "Blog:      https://theswarnim.github.io/#/blog"
	@echo ""

# Build + commit relevant files + push to main (triggers Pages deploy).
ship: verify
	@echo "→ staging site / blog changes"
	@git add \
		content/blog \
		public/blog \
		public/sitemap.xml \
		public/robots.txt \
		src/generated \
		src \
		scripts \
		Makefile \
		package.json \
		package-lock.json \
		vite.config.js \
		index.html \
		README.md \
		.eslintrc.cjs \
		.github \
		2>/dev/null || true
	@git add -u
	@if git diff --cached --quiet; then \
		echo "Nothing new to commit. Push only?"; \
		echo "  git push origin HEAD"; \
		exit 0; \
	fi
	@git commit -m "$(MSG)"
	@echo "→ pushing to origin (deploys via GitHub Actions)"
	@git push -u origin HEAD
	@echo ""
	@echo "✓ Pushed. Pages will update in ~1–2 min:"
	@echo "  https://theswarnim.github.io"
	@echo "  https://theswarnim.github.io/#/blog"
	@echo ""

status:
	@echo "── git ──"
	@git status -sb
	@echo ""
	@echo "── blog ──"
	@$(MAKE) --no-print-directory list
