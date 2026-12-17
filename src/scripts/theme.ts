import type { ThemeMode } from '../lib/theme'
import { getNextThemeMode, getThemeLabel, isThemeMode, THEME_STORAGE_KEY } from '../lib/theme'

const root = document.documentElement
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')
const media = window.matchMedia('(prefers-color-scheme: dark)')

function readMode(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return isThemeMode(stored) ? stored : 'system'
  }
  catch {
    return 'system'
  }
}

function applyMode(mode: ThemeMode, persist: boolean) {
  root.dataset.theme = mode

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode)
    }
    catch {}
  }

  if (button) {
    const label = getThemeLabel(mode)
    button.dataset.themeMode = mode
    button.dataset.themeIcon = mode
    button.setAttribute('aria-label', `Theme: ${label}. Switch theme`)
    button.title = `Theme: ${label}`
  }

  window.dispatchEvent(new CustomEvent('themechange', { detail: { mode } }))
}

if (button) {
  applyMode(readMode(), false)

  button.addEventListener('click', () => {
    const current = isThemeMode(button.dataset.themeMode) ? button.dataset.themeMode : 'system'
    applyMode(getNextThemeMode(current), true)
  })

  media.addEventListener('change', () => {
    if (readMode() === 'system') {
      window.dispatchEvent(new CustomEvent('themechange', { detail: { mode: 'system' } }))
    }
  })

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applyMode(readMode(), false)
    }
  })
}
