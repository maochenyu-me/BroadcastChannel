import { describe, expect, it } from 'vitest'
import {
  getNextThemeMode,
  getThemeIcon,
  getThemeLabel,
  getThemeStylesheetHref,
  isThemeMode,
  THEME_STORAGE_KEY,
} from './theme'

describe('theme mode helpers', () => {
  it('cycles system, light, and dark in order', () => {
    expect(getNextThemeMode('system')).toBe('light')
    expect(getNextThemeMode('light')).toBe('dark')
    expect(getNextThemeMode('dark')).toBe('system')
  })

  it('uses the project Remix Icon names', () => {
    expect(getThemeIcon('system')).toBe('ri:computer-line')
    expect(getThemeIcon('light')).toBe('ri:sun-line')
    expect(getThemeIcon('dark')).toBe('ri:moon-line')
  })

  it('provides readable labels and storage key', () => {
    expect(getThemeLabel('system')).toBe('System')
    expect(getThemeLabel('light')).toBe('Light')
    expect(getThemeLabel('dark')).toBe('Dark')
    expect(THEME_STORAGE_KEY).toBe('broadcastchannel-theme')
  })

  it('rejects unknown stored values', () => {
    expect(isThemeMode('system')).toBe(true)
    expect(isThemeMode('light')).toBe(true)
    expect(isThemeMode('dark')).toBe(true)
    expect(isThemeMode('auto')).toBe(false)
    expect(isThemeMode(null)).toBe(false)
  })

  it('maps space-free built-in THEME values to stylesheet paths', () => {
    expect(getThemeStylesheetHref('aria')).toBe('/themes/aria.css')
    expect(getThemeStylesheetHref('terminal-green')).toBe('/themes/terminal-green.css')
    expect(getThemeStylesheetHref('')).toBeUndefined()
    expect(getThemeStylesheetHref(undefined)).toBeUndefined()
  })

  it('rejects unknown built-in THEME values', () => {
    expect(() => getThemeStylesheetHref('custom')).toThrow('Unknown THEME: custom')
  })
})
