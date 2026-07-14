import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import blogWatchPlugin from './scripts/vite-blog-plugin.mjs';

export default defineConfig({
  plugins: [react(), blogWatchPlugin()],
  // GitHub Pages user site
  base: '/',
  server: {
    watch: {
      // Ensure content outside src/ is watched on some macOS setups
      ignored: ['**/node_modules/**', '**/dist/**', '**/src/generated/**'],
    },
  },
});
