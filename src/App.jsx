import React, { useMemo, useSyncExternalStore, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import Home from './pages/Home';

const Blog = lazy(() => import('./pages/Blog'));

function subscribe(listener) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

function getSnapshot() {
  return window.location.hash || '#/';
}

function parseRoute(hash) {
  const path = (hash.replace(/^#\/?/, '') || '/').replace(/\/+$/, '') || '/';
  if (path === '/' || path === '') return { name: 'home' };
  if (path === 'blog') return { name: 'blog' };
  const post = path.match(/^blog\/([^/]+)$/);
  if (post) return { name: 'blog-post', slug: post[1] };
  return { name: 'home' };
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => '#/');
  const route = useMemo(() => parseRoute(hash), [hash]);

  return (
    <MotionConfig reducedMotion="user">
      {route.name === 'home' ? (
        <Home />
      ) : (
        <Suspense
          fallback={
            <div className="min-h-screen bg-surface flex items-center justify-center text-zinc-500 font-mono text-sm">
              Loading…
            </div>
          }
        >
          <Blog slug={route.name === 'blog-post' ? route.slug : null} />
        </Suspense>
      )}
    </MotionConfig>
  );
}
