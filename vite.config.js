import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // For GitHub Pages user site (theswarnim.github.io), keep base as '/'.
  base: '/',
  // esbuild: {
  //   loader: {
  //     '.js': 'jsx',
  //   },
  // },
})
