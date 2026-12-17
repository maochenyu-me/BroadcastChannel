export const THEME_STORAGE_KEY = 'broadcastchannel-theme'
export const THEME_MODES = ['system', 'light', 'dark'] as const

export type ThemeMode = (typeof THEME_MODES)[number]

export function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && THEME_MODES.includes(value as ThemeMode)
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
