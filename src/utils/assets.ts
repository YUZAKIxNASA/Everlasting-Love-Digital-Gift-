/**
 * Resolves static asset paths relative to Vite's configured `base` (`./`),
 * so images, transparent PNGs, and local audio files resolve identically on:
 *  - Local development (http://localhost:3000/)
 *  - Root domains (https://example.com/)
 *  - GitHub Pages project subpaths (https://<user>.github.io/<repo>/)
 */
export function assetUrl(relativePath: string): string {
  const cleaned = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleaned}`;
}
