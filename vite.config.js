import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function getSiteOrigin() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : '')
  return raw.replace(/\/+$/, '')
}

function absoluteMetaUrlsPlugin() {
  return {
    name: 'absolute-meta-urls',
    transformIndexHtml(html) {
      const origin = getSiteOrigin()
      if (!origin) return html

      return html.replace(
        /(<(?:meta|link)[^>]+(?:property=["']og:(?:url|image(?::secure_url)?)["']|name=["']twitter:(?:url|image)["']|itemprop=["']image["']|rel=["'](?:image_src|icon|shortcut icon|apple-touch-icon)["'])[^>]+(?:content|href)=["'])(\/[^"']*)(["'])/g,
        (_, prefix, path, quote) => `${prefix}${origin}${path}${quote}`
      )
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), absoluteMetaUrlsPlugin()],
  server: {
    port: 3000,
    open: false
  }
})
