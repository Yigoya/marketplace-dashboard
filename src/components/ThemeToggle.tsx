import { Moon, Sun, Monitor } from 'lucide-react'
import Button from './ui/Button'
import { getTheme, setTheme, type Theme } from '../lib/theme'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>('system')

  useEffect(() => {
    setThemeState(getTheme())
  }, [])

  function cycleTheme() {
    const order: Theme[] = ['light', 'dark', 'system']
    const next = order[(order.indexOf(theme) + 1) % order.length]
    setThemeState(next)
    setTheme(next)
  }

  const icon = theme === 'light' ? <Sun size={16}/> : theme === 'dark' ? <Moon size={16}/> : <Monitor size={16}/>
  const label = `Theme: ${theme}`

  return (
    <Button variant="ghost" size="sm" aria-label={label} title={label} onClick={cycleTheme}>
      {icon} <span className="hidden sm:inline">{theme}</span>
    </Button>
  )
}
