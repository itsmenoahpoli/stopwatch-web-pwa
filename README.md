# Stopwatch

A minimal mobile-first stopwatch you can install as a PWA. The top half shows the time and reset; the bottom half is one full-height control—green to start, red to stop.

## Features

- **Mobile layout** — 50/50 split: timer + reset above, tap-to-start/stop below
- **Light timer panel** — dark monospace display with centiseconds
- **PWA** — installable on phone/desktop; `fullscreen` / `standalone` display when launched from the home screen
- **Offline** — service worker precaches the app shell after install

## Tech stack

- [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [@vueuse/core](https://vueuse.org/) — `requestAnimationFrame` timing
- [@vueuse/motion](https://motion.vueuse.org/) — light entrance motion
- [oh-vue-icons](https://oh-vue-icons.js.org/) — play / pause icons (Bootstrap Icons)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — manifest + service worker

## Getting started

```bash
npm install
npm run dev
```

Open the local URL (use device mode or a real phone on the same network).

### Production build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder over **HTTPS** so install prompts and the service worker work on real devices.

Set your public URL so link previews resolve images and canonical URLs correctly:

```bash
cp .env.example .env
# VITE_SITE_URL=https://your-domain.com
npm run build
```

Share metadata (Open Graph, Twitter Card, JSON-LD) is defined in `seo.config.js` and injected at build time.

## Install as an app

| Platform | How |
| -------- | --- |
| **Android (Chrome)** | **Install on this device** in the app (when Chrome offers it), or menu → **Install app** |
| **iOS (Safari)** | **Share** → **Add to Home Screen** — Safari never shows an automatic install banner |
| **Desktop Chrome** | Install icon in the address bar |

After install, the shell uses the full screen width (no phone-frame borders). The notch and home-indicator areas use the same colors as the timer panel (top) and start/stop control (bottom).

### Why doesn’t “Install” pop up automatically?

Browsers are strict about when they allow install prompts:

1. **HTTPS required** — Opening the dev server on `http://192.168.x.x` from your phone usually **will not** qualify. Use `npm run build && npm run preview` on your computer with HTTPS, or deploy `dist/` to an HTTPS host (Vercel, Netlify, etc.).
2. **iOS** — Apple does not support `beforeinstallprompt`. You must use **Share → Add to Home Screen**; the app shows a short in-ui hint on Safari until you dismiss it.
3. **Android** — Chrome may wait until you’ve visited the site at least once and met engagement rules. When eligible, you’ll see **Install on this device** or Chrome’s menu option.
4. **Already installed** — Prompts are hidden if the app is already on the home screen.

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Dev server with PWA plugin enabled on localhost |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run icons` | Rasterize icons from `preview/*.svg` → `preview/generated/` |
| `npm run icons:apply` | Regenerate PNGs and copy SVGs + PNGs into `public/` |

## Icons

Sources live under `preview/`:

- `icon-master.svg` — clock app icon (192 / 512 / Apple touch)
- `favicon.svg` — browser tab
- `icon-maskable.svg` — Android maskable safe zone

Open **`preview/icons.html`** in a browser to review sizes before shipping. Edit the SVGs, then run `npm run icons:apply` and rebuild.

## Project layout

```text
src/
  App.vue                 # UI
  composables/
    useStopwatch.js       # Timer state + formatting
  icons.js                # oh-vue-icons registration
  main.js
  style.css
public/                   # Favicon, PWA PNGs (generated)
preview/                  # Icon sources + preview page
scripts/
  generate-icons.mjs      # sharp → PNG export
```