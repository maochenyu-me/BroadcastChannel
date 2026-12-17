export const THEME_STORAGE_KEY = 'broadcastchannel-theme'
export const THEME_MODES = ['system', 'light', 'dark'] as const
export const BUILTIN_THEME_STYLESHEETS = {
  'sepia': '/themes/sepia.css',
  'aria': '/themes/aria.css',
  'terminal-amber': '/themes/terminal-amber.css',
  'terminal-green': '/themes/terminal-green.css',
  'terminal-cyan': '/themes/terminal-cyan.css',
  'terminal-magenta': '/themes/terminal-magenta.css',
  'hn-news': '/themes/hn-news.css',
  'tg-channel': '/themes/tg-channel.css',
  'zae': '/themes/zae.css',
  'polar': '/themes/polar.css',
} as const

export type ThemeMode = (typeof THEME_MODES)[number]
export type BuiltinTheme = keyof typeof BUILTIN_THEME_STYLESHEETS

export function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && THEME_MODES.includes(value as ThemeMode)
}

export function getThemeStylesheetHref(value: string | undefined): string | undefined {
  const theme = value?.trim()
  if (!theme) {
    return undefined
  }

  const stylesheet = BUILTIN_THEME_STYLESHEETS[theme as BuiltinTheme]
  if (!stylesheet) {
    throw new Error(`Unknown THEME: ${theme}. Use one of: ${Object.keys(BUILTIN_THEME_STYLESHEETS).join(', ')}.`)
  }

  return stylesheet
}

export function getNextThemeMode(mode: ThemeMode): ThemeMode {
  return THEME_MODES[(THEME_MODES.indexOf(mode) + 1) % THEME_MODES.length]
}

export function getThemeLabel(mode: ThemeMode): string {
  switch (mode) {
    case 'light':
      return 'Light'
    case 'dark':
      return 'Dark'
    default:
      return 'System'
  }
}

export function getThemeIcon(mode: ThemeMode): string {
  switch (mode) {
    case 'light':
      return 'ri:sun-line'
    case 'dark':
      return 'ri:moon-line'
    default:
      return 'ri:computer-line'
  }
}
