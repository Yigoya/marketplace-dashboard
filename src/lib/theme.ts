export type Theme = 'light' | 'dark' | 'system'

const THEME_KEY = 'theme'

export function getSystemPref(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  return mq.matches ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  const resolved = theme === 'system' ? getSystemPref() : theme
  if (resolved === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}

export function setTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme)
  applyTheme(theme)
}

export function getTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  return 'system'
}

export function initTheme() {
  try {
    applyTheme(getTheme())
  } catch {}
}
