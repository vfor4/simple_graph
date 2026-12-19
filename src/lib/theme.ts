import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

// Keep in sync with the inline script in index.html, which applies the theme before first paint.
const STORAGE_KEY = 'knowledge-garden.theme'
const THEME_COLOR: Record<Theme, string> = { light: '#f5f4fc', dark: '#121120' }

const media = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

const stored = (): Theme | null => {
  const value = localStorage.getItem(STORAGE_KEY)
  return value === 'light' || value === 'dark' ? value : null
}

let current: Theme = stored() ?? (media.matches ? 'dark' : 'light')

function apply(theme: Theme) {
  current = theme
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  listeners.forEach((listener) => listener())
}

/** Sets the theme and remembers it; from then on the OS setting is ignored. */
export function setTheme(theme: Theme) {
  localStorage.setItem(STORAGE_KEY, theme)
  apply(theme)
}

// Until the user picks a theme, follow the OS setting live.
media.addEventListener('change', (event) => {
  if (!stored()) apply(event.matches ? 'dark' : 'light')
})

apply(current)

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useTheme = () => useSyncExternalStore(subscribe, () => current)
