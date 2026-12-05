import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const ROUTES = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.9' },
  { path: '/quote', priority: '0.9' },
  { path: '/about', priority: '0.8' },
  { path: '/contact', priority: '0.8' },
]

/**
 * Single source of truth for the public site URL.
 * Priority: VITE_SITE_URL -> Netlify's URL env var -> placeholder.
 * It is injected into index.html and used to emit sitemap.xml + robots.txt.
 */
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/$/, '')
  return {
    name: 'bhairav-seo-files',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', base)
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = ROUTES.map(
        (r) =>
          `  <url>\n    <loc>${base}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`,
      ).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl =
    env.VITE_SITE_URL || process.env.URL || 'https://www.example.com' // CONFIRM: set VITE_SITE_URL to the live domain
  return {
    plugins: [react(), seoFiles(siteUrl)],
    build: { target: 'es2020', sourcemap: false },
  }
})
