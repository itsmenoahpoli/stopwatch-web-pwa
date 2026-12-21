import { mkdirSync, readFileSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const previewDir = join(root, 'preview', 'generated')
const publicDir = join(root, 'public')

mkdirSync(previewDir, { recursive: true })

const masterSvg = readFileSync(join(root, 'preview', 'icon-master.svg'))
const maskableSvg = readFileSync(join(root, 'preview', 'icon-maskable.svg'))
const faviconSvg = readFileSync(join(root, 'preview', 'favicon.svg'))

async function pngFrom(svg, size, outPath) {
  await sharp(svg).resize(size, size).png().toFile(outPath)
}

await pngFrom(masterSvg, 512, join(previewDir, 'pwa-512x512.png'))
await pngFrom(masterSvg, 192, join(previewDir, 'pwa-192x192.png'))
await pngFrom(masterSvg, 180, join(previewDir, 'apple-touch-icon.png'))
await pngFrom(maskableSvg, 512, join(previewDir, 'pwa-maskable-512x512.png'))
await pngFrom(faviconSvg, 32, join(previewDir, 'favicon-32.png'))
await pngFrom(faviconSvg, 16, join(previewDir, 'favicon-16.png'))

const apply = process.argv.includes('--apply')

if (apply) {
  copyFileSync(join(root, 'preview', 'favicon.svg'), join(publicDir, 'favicon.svg'))
  copyFileSync(join(root, 'preview', 'icon-master.svg'), join(publicDir, 'pwa-icon.svg'))
  copyFileSync(join(previewDir, 'pwa-192x192.png'), join(publicDir, 'pwa-192x192.png'))
  copyFileSync(join(previewDir, 'pwa-512x512.png'), join(publicDir, 'pwa-512x512.png'))
  copyFileSync(join(previewDir, 'apple-touch-icon.png'), join(publicDir, 'apple-touch-icon.png'))
  copyFileSync(
    join(previewDir, 'pwa-maskable-512x512.png'),
    join(publicDir, 'pwa-maskable-512x512.png'),
  )
  console.log('Applied icons to public/')
} else {
  console.log('Preview only. Open preview/icons.html — then: npm run icons:apply')
}