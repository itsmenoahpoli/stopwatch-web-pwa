import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { seo } from './seo.config.js'

function seoHtmlPlugin(siteUrl) {
  const base = siteUrl.replace(/\/$/, '')
  const ogImage = base ? `${base}${seo.ogImagePath}` : seo.ogImagePath
  const pageUrl = base ? `${base}/` : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: seo.shortTitle,
    description: seo.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    ...(pageUrl ? { url: pageUrl, image: ogImage } : { image: ogImage }),
  }

  return {
    name: 'stopwatch-seo-html',
    transformIndexHtml(html) {
      return html
        .replaceAll('<!--seo-title-->', seo.title)
        .replaceAll('<!--seo-short-title-->', seo.shortTitle)
        .replaceAll('<!--seo-description-->', seo.description)
        .replaceAll('<!--seo-locale-->', seo.locale)
        .replaceAll('<!--seo-og-image-->', ogImage)
        .replaceAll('<!--seo-og-image-alt-->', seo.ogImageAlt)
        .replace(
          '<!--seo-canonical-->',
          pageUrl ? `<link rel="canonical" href="${pageUrl}" />` : '',
        )
        .replace(
          '<!--seo-og-url-->',
          pageUrl ? `<meta property="og:url" content="${pageUrl}" />` : '',
        )
        .replace('<!--seo-json-ld-->', JSON.stringify(jsonLd))
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || ''

  return {
    plugins: [
      vue(),
      tailwindcss(),
      seoHtmlPlugin(siteUrl),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: [
          'favicon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
        ],
        manifest: {
          id: '/',
          name: seo.title,
          short_name: seo.shortTitle,
          description: seo.description,
          theme_color: '#fafafa',
          background_color: '#fafafa',
          display: 'fullscreen',
          display_override: ['fullscreen', 'standalone'],
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        },
        devOptions: {
          enabled: true,
        },
      }),
    ],
  }
})