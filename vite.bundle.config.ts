import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

/**
 * Compiles src/main.tsx + Tailwind CSS into deterministic browser-ready files
 * at assets/bundle/site.js and assets/bundle/site.css so root index.html works
 * directly on GitHub Pages ("Deploy from a branch" -> main / root) without any
 * server-side bundler or raw .tsx execution.
 */
export default defineConfig({
  mode: 'production',
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  build: {
    outDir: 'assets/bundle',
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(import.meta.dirname, 'src/main.tsx'),
      output: {
        format: 'es',
        entryFileNames: 'site.js',
        chunkFileNames: 'chunk-[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.names?.some((n) => n.endsWith('.css'))) {
            return 'site.css';
          }
          return '[name][extname]';
        },
      },
    },
  },
});
