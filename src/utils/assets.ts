/**
 * Resolves static asset paths cleanly across every hosting environment:
 *  - GitHub Actions Pages subpath build (BASE_URL = '/Everlasting-Love-Digital-Gift-/')
 *  - GitHub Pages branch deploy (BASE_URL = './' -> './assets/...')
 *  - Local Vite dev server (BASE_URL = '/' -> '/assets/...')
 */
export function assetUrl(relativePath: string): string {
  const cleaned = relativePath.replace(/^\/+/, '');
  const base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : './';
  if (base === './' || base === '') {
    return `./${cleaned}`;
  }
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleaned}`;
}
