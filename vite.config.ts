import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // During local Vite dev server (`npm run dev`), swap the precompiled
      // static bundle tags in index.html for live `/src/main.tsx` HMR/reload.
      // On GitHub Pages branch deploy (raw repo root), index.html loads the
      // precompiled `./assets/bundle/site.css` and `./assets/bundle/site.js` directly!
      {
        name: 'dev-live-entry-transform',
        apply: 'serve',
        transformIndexHtml(html: string): string {
          return html
            .replace(/\s*<link rel="stylesheet" href="\.\/assets\/bundle\/site\.css"\s*\/?>/g, '')
            .replace(
              /<script type="module" src="\.\/assets\/bundle\/site\.js"><\/script>/g,
              '<script type="module" src="/src/main.tsx"></script>'
            );
        },
      },
      // Copies static assets, precompiled bundle, src/assets, and .nojekyll into dist/
      // so both GitHub Actions (dist/) and Cloud Run production builds serve identically.
      {
        name: 'copy-static-and-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const rootAssets = path.resolve(__dirname, 'assets');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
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
        '@': path.resolve(__dirname, '.'),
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
