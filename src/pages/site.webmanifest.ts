import type { APIRoute } from 'astro'
import { getStaticProxy } from '../lib/env'
import { getChannelInfo } from '../lib/telegram'

const MANIFEST_THEME_COLOR = '#ffffff'
const FALLBACK_MANIFEST_NAME = 'BroadcastChannel'
export const FALLBACK_ICONS = [
  {
    src: '/pwa-64x64.png',
    sizes: '64x64',
    type: 'image/png',
    purpose: 'any',
  },
  {
    src: '/pwa-192x192.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'any',
  },
  {
    src: '/pwa-512x512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'any',
  },
  {
    src: '/maskable-icon-512x512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'maskable',
  },
  {
    src: '/apple-touch-icon-180x180.png',
    sizes: '180x180',
    type: 'image/png',
    purpose: 'any',
  },
  {
    src: '/favicon.ico',
    sizes: '48x48',
    type: 'image/x-icon',
    purpose: 'any',
  },
]

function getAvatarIconUrl(avatar: string | undefined, staticProxy: string): string | null {
  if (!avatar?.startsWith('http')) {
    return null
  }

  return `${staticProxy}${avatar}`
}

export function buildSiteManifest(siteName: string, avatarIcon?: string | null) {
  const icons = avatarIcon
    ? [
        {
          src: avatarIcon,
          sizes: '192x192',
          purpose: 'any maskable',
        },
        {
          src: avatarIcon,
          sizes: '512x512',
          purpose: 'any maskable',
        },
      ]
    : FALLBACK_ICONS

  return {
    name: siteName,
    short_name: siteName,
    icons,
    id: '/',
    start_url: '/',
    scope: '/',
    theme_color: MANIFEST_THEME_COLOR,
    background_color: MANIFEST_THEME_COLOR,
    display: 'standalone',
  }
}

export const GET: APIRoute = async () => {
  const channel = await getChannelInfo()
  const siteName = channel.title || FALLBACK_MANIFEST_NAME
  const avatarIcon = getAvatarIconUrl(channel.avatar, getStaticProxy(import.meta.env))
  const manifest = buildSiteManifest(siteName, avatarIcon)

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
