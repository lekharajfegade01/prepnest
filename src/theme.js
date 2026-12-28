import { useEffect } from 'react'
import { useStored } from './useStored.js'

export const THEMES = [['auto', '🌓 Auto'], ['time', '🕖 Time: dark 7 pm to 7 am'], ['light', '☀️ Light'], ['dark', '🌙 Dark']]

// Uses the clock of the phone or computer, so no location is needed. The same hours are in index.html.
const isNight = (date) => date.getHours() >= 19 || date.getHours() < 7

// "Auto" follows the light or dark setting of the phone or computer. "Time" goes by the hour.
// The choice stays on this device. index.html applies it before the page is drawn.
export function useTheme() {
  const [theme, setTheme] = useStored('py-theme', 'auto')
  useEffect(() => {
    const device = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'auto' && device.matches) || (theme === 'time' && isNight(new Date()))
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    device.addEventListener('change', apply)
    // For "Time": look at the clock while the page is open, and again on coming back to it.
    const timer = setInterval(apply, 30000)
    document.addEventListener('visibilitychange', apply)
    return () => {
      device.removeEventListener('change', apply)
      clearInterval(timer)
      document.removeEventListener('visibilitychange', apply)
    }
  }, [theme])
  return [theme, setTheme]
}
