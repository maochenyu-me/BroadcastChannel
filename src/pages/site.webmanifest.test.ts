import { describe, expect, it } from 'vitest'
import { buildSiteManifest, FALLBACK_ICONS } from './site.webmanifest'

describe('site manifest', () => {
  it('includes installable PNG icons at root paths', () => {
    const manifest = buildSiteManifest('BroadcastChannel')

    expect(manifest.name).toBe('BroadcastChannel')
    expect(manifest.short_name).toBe('BroadcastChannel')
    expect(manifest.id).toBe('/')
    expect(manifest.start_url).toBe('/')
    expect(manifest.scope).toBe('/')
    expect(manifest.display).toBe('standalone')
    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }),
        expect.objectContaining({ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }),
        expect.objectContaining({ src: '/maskable-icon-512x512.png', sizes: '512x512', purpose: 'maskable' }),
      ]),
    )
  })

  it('keeps local installable icons and does not rely on a remote avatar', () => {
    expect(FALLBACK_ICONS.some(icon => icon.src === '/favicon.svg')).toBe(false)
    expect(FALLBACK_ICONS.every(icon => icon.src.startsWith('/'))).toBe(true)
    expect(FALLBACK_ICONS).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }),
        expect.objectContaining({ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }),
        expect.objectContaining({ src: '/maskable-icon-512x512.png', sizes: '512x512', purpose: 'maskable' }),
        expect.objectContaining({ src: '/apple-touch-icon-180x180.png' }),
        expect.objectContaining({ src: '/favicon.ico' }),
      ]),
    )
  })
})
