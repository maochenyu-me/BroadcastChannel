import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const astroConfig = readFileSync(new URL('../../astro.config.mjs', import.meta.url), 'utf8')
const baseLayout = readFileSync(new URL('../layouts/BaseLayout.astro', import.meta.url), 'utf8')
const updatePrompt = readFileSync(new URL('../components/PwaUpdate.astro', import.meta.url), 'utf8')
const offlinePage = readFileSync(new URL('../pages/offline.astro', import.meta.url), 'utf8')
const pwaStyles = readFileSync(new URL('../styles/app/pwa.css', import.meta.url), 'utf8')
const pwaAssetsConfig = readFileSync(new URL('../../pwa-assets.config.ts', import.meta.url), 'utf8')

describe('pWA setup', () => {
  it('uses the @vite-pwa/astro integration with prompt updates and a custom manifest', () => {
    expect(astroConfig).toContain('AstroPWAIntegration')
    expect(astroConfig).toContain('manifest: false')
    expect(astroConfig).toContain('registerType: \'prompt\'')
    expect(astroConfig).toContain('injectRegister: false')
  })

  it('caches static assets, theme styles, and Telegram media with bounded caches', () => {
    expect(astroConfig).toContain('CacheFirst')
    expect(astroConfig).toContain('StaleWhileRevalidate')
    expect(astroConfig).toContain('NetworkFirst')
    expect(astroConfig).toContain('telegram-media')
    expect(astroConfig).toContain('maxEntries')
    expect(astroConfig).toContain('purgeOnQuotaError: true')
  })

  it('falls back to the prerendered offline page for navigation failures', () => {
    expect(astroConfig).toContain('precacheFallback')
    expect(astroConfig).toContain('fallbackURL: \'/offline\'')
    expect(astroConfig).toContain('navigateFallback: null')
    expect(offlinePage).toContain('export const prerender = true')
    expect(offlinePage).toContain('You are offline')
  })

  it('registers the service worker and exposes an update prompt in the base layout', () => {
    expect(baseLayout).toContain('<PwaUpdate />')
    expect(updatePrompt).toContain('registerSW')
    expect(updatePrompt).toContain('onNeedRefresh')
    expect(updatePrompt).toContain('pwa-update')
    expect(pwaStyles).toContain('.pwa-update')
    expect(pwaStyles).toContain('@media print')
  })

  it('generates PWA assets from the channel avatar source', () => {
    expect(pwaAssetsConfig).toContain('images: [\'public/icon-source.png\']')
  })
})
