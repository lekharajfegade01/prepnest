import { useEffect, useState } from 'react'

// Android and desktop Chrome send this event when the site can be installed.
let prompt = null
const listeners = new Set()
const tell = () => listeners.forEach((listener) => listener())
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  prompt = event
  tell()
})
window.addEventListener('appinstalled', () => {
  prompt = null
  tell()
})

export function useInstall() {
  const [, refresh] = useState(0)
  useEffect(() => {
    const listener = () => refresh((n) => n + 1)
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, [])

  return {
    installed: window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
    install: prompt && (async () => {
      await prompt.prompt()
      prompt = null
      tell()
    }),
  }
}
