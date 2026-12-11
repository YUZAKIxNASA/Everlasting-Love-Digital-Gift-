import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const basePath = process.env.VITE_BASE_PATH || './';
  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      // During Vite serve (`npm run dev`) and Vite build (`dist/`), swap the precompiled
      // root-branch bundle tags in index.html for live `/src/main.tsx` so Vite compiles
      // directly from source with the exact configured `base` path.
      // When root index.html is served raw on GitHub Pages (branch deploy), the browser
      // loads `./assets/bundle/site.css` and `./assets/bundle/site.js` directly.
      {
        name: 'vite-source-entry-transform',
        transformIndexHtml: {
          order: 'pre',
          handler(html: string): string {
            return html
              .replace(/\s*<link rel="stylesheet" href="\.\/assets\/bundle\/site\.css"\s*\/?>/g, '')
              .replace(
                /<script type="module" src="\.\/assets\/bundle\/site\.js"><\/script>/g,
                '<script type="module" src="/src/main.tsx"></script>'
              );
          },
        },
      },
      // Copies static assets, precompiled bundle, src/assets, .nojekyll, and 404.html into dist/
      // so both GitHub Actions (dist/) and Cloud Run production builds serve identically.
      {
        name: 'copy-static-and-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const rootAssets = path.resolve(import.meta.dirname, 'assets');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
            const distIndex = path.join(distDir, 'index.html');
            if (fs.existsSync(distIndex)) {
              fs.copyFileSync(distIndex, path.join(distDir, '404.html'));
            }
            if (fs.existsSync(rootAssets)) {
              fs.cpSync(rootAssets, path.join(distDir, 'assets'), {
                recursive: true,
                force: true,
              });
            }
            if (fs.existsSync(srcAssets)) {
              fs.cpSync(srcAssets, path.join(distDir, 'src/assets'), {
                recursive: true,
                force: true,
              });
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
