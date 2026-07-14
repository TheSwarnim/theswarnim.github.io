import bundle from '../generated/blog-bundle.json';

export function getAllPosts() {
  return (bundle.posts || []).map(
    ({ html, toc, ...meta }) => meta
  );
}

export function getPost(slug) {
  return (bundle.posts || []).find((p) => p.slug === slug) || null;
}

export function getNeighbors(slug) {
  const posts = getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: posts[i + 1] || null,
    next: posts[i - 1] || null,
  };
}

export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
