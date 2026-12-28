// Keeps the installed app up to date.
export function registerApp() {
  // On the very first visit there is no older version, so nothing to reload.
  let hadApp = Boolean(navigator.serviceWorker.controller)
  let typed = false
  window.addEventListener('input', () => { typed = true })

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadApp) {
      hadApp = true
      return
    }
    // Reload at once, unless that would throw away something the learner typed.
    if (typed) showUpdateButton()
    else window.location.reload()
  })

  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((registration) => {
    const check = () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {})
    }
    // A phone app is often only paused, not closed, so look again when it comes back.
    document.addEventListener('visibilitychange', check)
    window.addEventListener('online', check)
    setInterval(check, 15 * 60 * 1000)
    check()
  })
}

function showUpdateButton() {
  if (document.querySelector('.update-banner')) return
  const button = document.createElement('button')
  button.className = 'update-banner'
  button.textContent = '🔄 New version ready. Tap to update.'
  button.onclick = () => window.location.reload()
  document.body.append(button)
}
