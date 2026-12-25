import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

/** Link previews (LinkedIn, WhatsApp…) need absolute URLs, so these tags are added once the site address is known. */
function socialTags(siteUrl) {
  return {
    name: 'social-tags',
    transformIndexHtml() {
      if (!siteUrl) return []
      const url = new URL('/', siteUrl).href
      const image = new URL('/og-image.png', siteUrl).href
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
        meta({ property: 'og:url', content: url }),
        meta({ property: 'og:image', content: image }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: 'Hi, I’m Vishva. MERN Stack Developer' }),
        meta({ name: 'twitter:image', content: image }),
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_', 'VERCEL_'])
  // On Vercel the production address is known without any setup
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = env.VITE_SITE_URL?.trim() || (vercel && `https://${vercel}`)

  return {
    plugins: [react(), tailwindcss(), socialTags(siteUrl)],
    build: {
      // three.js is big by nature; it is lazy-loaded into its own chunk.
      chunkSizeWarningLimit: 1200,
    },
  }
})
