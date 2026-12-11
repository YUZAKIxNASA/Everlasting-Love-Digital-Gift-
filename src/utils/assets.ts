/**
 * Resolves static asset paths relative to the current HTML page (`./...`),
 * working identically across:
 *  - GitHub Pages branch deploy (https://<user>.github.io/ or /<repo>/)
 *  - GitHub Actions Pages build (dist/)
 *  - Local Vite dev server (http://localhost:3000/)
 */
export function assetUrl(relativePath: string): string {
  const cleaned = relativePath.replace(/^\/+/, '');
  return `./${cleaned}`;
}
