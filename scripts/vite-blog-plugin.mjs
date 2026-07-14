import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_SCRIPT = path.join(ROOT, 'scripts', 'build-blog.mjs');
const WATCH_DIRS = [
  path.join(ROOT, 'content', 'blog'),
  path.join(ROOT, 'public', 'blog'),
];

function isWatchedSource(file) {
  const normalized = path.resolve(file);
  if (normalized.includes(`${path.sep}src${path.sep}generated${path.sep}`)) return false;
  if (normalized.endsWith('sitemap.xml')) return false;
  return WATCH_DIRS.some((dir) => normalized === dir || normalized.startsWith(dir + path.sep));
}

function runBuild() {
  execFileSync(process.execPath, [BUILD_SCRIPT], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

/**
 * Rebuilds Markdown blog → JSON on change and hot-reloads the browser.
 * No server restart needed while editing posts or blog images.
 */
export default function blogWatchPlugin() {
  let debounceTimer = null;
  let building = false;
  let pending = false;

  async function rebuild(server, reason) {
    if (building) {
      pending = true;
      return;
    }
    building = true;
    try {
      runBuild();
      server.config.logger.info(
        `[blog] rebuilt${reason ? ` (${reason})` : ''} → reload`,
        { timestamp: true }
      );
      server.ws.send({ type: 'full-reload', path: '*' });
    } catch (err) {
      const detail = err?.stderr?.toString?.() || err?.message || err;
      server.config.logger.error(`[blog] rebuild failed: ${detail}`);
    } finally {
      building = false;
      if (pending) {
        pending = false;
        await rebuild(server, 'queued');
      }
    }
  }

  function schedule(server, file) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const label = path.relative(ROOT, file);
      rebuild(server, label);
    }, 120);
  }

  return {
    name: 'blog-watch',
    buildStart() {
      runBuild();
    },
    configureServer(server) {
      for (const dir of WATCH_DIRS) {
        server.watcher.add(dir);
      }

      const onFsEvent = (file) => {
        if (!isWatchedSource(file)) return;
        schedule(server, file);
      };

      server.watcher.on('add', onFsEvent);
      server.watcher.on('change', onFsEvent);
      server.watcher.on('unlink', onFsEvent);

      server.config.logger.info(
        '[blog] watching content/blog + public/blog (auto-rebuild on save)',
        { timestamp: true }
      );
    },
  };
}
