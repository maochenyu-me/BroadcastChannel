import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const theme = readFileSync(new URL('./app/theme.css', import.meta.url), 'utf8')
const shell = readFileSync(new URL('./app/shell.css', import.meta.url), 'utf8')
const responsive = readFileSync(new URL('./app/responsive.css', import.meta.url), 'utf8')
const interactive = readFileSync(new URL('./content/interactive.css', import.meta.url), 'utf8')
const linkPreview = readFileSync(new URL('./content/link-preview.css', import.meta.url), 'utf8')
const aria = readFileSync(new URL('../../public/themes/aria.css', import.meta.url), 'utf8')
const baseLayout = readFileSync(new URL('../layouts/BaseLayout.astro', import.meta.url), 'utf8')
const siteHeader = readFileSync(new URL('../components/SiteHeader.astro', import.meta.url), 'utf8')
const postEntry = readFileSync(new URL('../components/PostEntry.astro', import.meta.url), 'utf8')
const toggle = readFileSync(new URL('../components/ThemeToggle.astro', import.meta.url), 'utf8')
const themeScript = readFileSync(new URL('../scripts/theme.ts', import.meta.url), 'utf8')
const themeInit = readFileSync(new URL('../../public/theme-init.js', import.meta.url), 'utf8')

const compact = (css: string) => css.replace(/\s+/g, ' ').trim()

describe('theme mode and warm-paper palette', () => {
  it('defines explicit light, dark, and system states for Base and Aria', () => {
    expect(theme).toContain(':root[data-theme=\'light\']')
    expect(theme).toContain(':root[data-theme=\'dark\']')
    expect(compact(theme)).toMatch(/@media \(prefers-color-scheme: dark\) \{ :root\[data-theme='system'\]/)
    expect(aria).toContain(':root[data-theme=\'light\']')
    expect(aria).toContain(':root[data-theme=\'dark\']')
    expect(aria).toContain(':root[data-theme=\'system\']')
    expect(compact(aria)).toMatch(/@media \(prefers-color-scheme: dark\) \{ :root\[data-theme='system'\]/)

    expect(aria).toContain(':root:not([data-theme])')
    expect(aria).toContain('--background-color: #f5efe4;')
    expect(aria).toContain('--background-color: #0a0a0a;')
  })

  it('keeps the light paper palette warm and keeps Base Bear light tokens intact', () => {
    expect(theme).toContain('--background-color: #fff;')
    expect(theme).toContain('--background-color: #f5efe4;')
    expect(theme).toContain('--heading-color: #241f18;')
    expect(theme).toContain('--surface-color: #fbf8f1;')
    expect(theme).toContain('--code-background-color: #ebe3d4;')
    expect(theme).toContain('--reaction-paid-color: #6a4c00;')
    expect(theme).toContain(':root[data-theme=\'system\'],\n  :root:not([data-theme])')
  })

  it('routes overlay and image badge colors through theme tokens', () => {
    expect(interactive).toContain('background: var(--color-overlay')
    expect(interactive).toContain('color: var(--color-on-overlay)')
    expect(linkPreview).toContain('background: var(--color-image-badge-bg)')
    expect(linkPreview).toContain('color: var(--color-image-badge-text)')
    expect(theme).toContain('--color-overlay:')
    expect(theme).toContain('--color-image-badge-bg:')
  })

  it('mounts the toggle to the left of social links and initializes before paint', () => {
    expect(siteHeader).toContain('<ThemeToggle />')
    expect(siteHeader.indexOf('<ThemeToggle />')).toBeLessThan(siteHeader.indexOf('socialLinks.map'))
    expect(baseLayout).toContain('<script is:inline src="/theme-init.js"></script>')
    expect(themeInit).toContain('dataset.theme')

    for (const icon of ['ri:sun-line', 'ri:moon-line', 'ri:computer-line']) {
      expect(toggle).toContain(icon)
    }
  })

  it('persists selection, follows storage, and fires a theme change event', () => {
    expect(themeScript).toContain('THEME_STORAGE_KEY')
    expect(themeScript).toContain('localStorage.setItem')
    expect(themeScript).toContain('addEventListener(\'storage\'')
    expect(themeScript).toContain('themechange')
    expect(themeScript).toContain('getNextThemeMode')
    expect(shell).toContain('.theme-toggle')
    expect(responsive).toContain('.theme-toggle::after')
  })

  it('accepts a space-free THEME override without requiring HEADER_INJECT HTML', () => {
    expect(baseLayout).toContain('const THEME = getEnv(import.meta.env, \'THEME\')')
    expect(baseLayout).toContain('getThemeStylesheetHref(THEME)')
    expect(baseLayout).toContain('<link rel="stylesheet" href={themeStylesheet} />')
    expect(baseLayout).toContain('Configure only one theme override: THEME or HEADER_INJECT.')
  })

  it('recreates Telegram comments with token-derived accent when the theme changes', () => {
    expect(postEntry).toContain('window.addEventListener(\'themechange\'')
    expect(postEntry).toContain('media.addEventListener(\'change\'')
    expect(postEntry).toContain('readToken(\'--color-comment-accent-dark\'')
    expect(postEntry).toContain('readToken(\'--color-comment-accent-light\'')
    expect(postEntry).toContain('widget.dataset.dark')
    expect(postEntry).toContain('widget.dataset.darkColor')
    expect(postEntry).not.toContain('widget.dataset.color = \'454545\'')
    expect(theme).toContain('--color-comment-accent-light: #2b5d6c;')
    expect(theme).toContain('--color-comment-accent-dark: #8cc2dd;')
  })

  it('keeps reaction tokens available in both modes', () => {
    expect(compact(aria)).toContain('--reaction-paid-border-color: #a48636;')
    expect(compact(aria)).toContain('--reaction-paid-border-color: #ad8d24;')
    expect(compact(theme)).toContain('--reaction-paid-background-color: color-mix(in oklab, #d5a000 14%, var(--background-color));')
  })
})
