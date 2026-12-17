import { describe, expect, it } from 'vitest'
import { buildSiteManifest } from './site.webmanifest'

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
})
