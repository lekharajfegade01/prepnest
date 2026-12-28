import { useEffect } from 'react'
import { useStored } from './useStored.js'

export const THEMES = [['auto', '🌓 Auto'], ['light', '☀️ Light'], ['dark', '🌙 Dark']]

// "Auto" follows the light or dark setting of the phone or computer.
// The choice stays on this device. index.html applies it before the page is drawn.
export function useTheme() {
  const [theme, setTheme] = useStored('py-theme', 'auto')
  useEffect(() => {
    const device = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = theme === 'dark' || (theme === 'auto' && device.matches) ? 'dark' : 'light'
    }
    apply()
    device.addEventListener('change', apply)
    return () => device.removeEventListener('change', apply)
  }, [theme])
  return [theme, setTheme]
}
