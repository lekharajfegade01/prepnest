// Sign-in and progress sync. Without signing in, nothing here contacts the internet.
import { useEffect, useSyncExternalStore } from 'react'
import { SAVED, SYNCED } from './data.js'
import { merge, same } from './merge.js'

// Remembers, on this device, whose progress it holds and what was last synced.
const LINK = 'py-account'
const CHECK_EVERY = 5000
const WAIT_AFTER_ERROR = 30000

// checked = the account's saved data has been looked at since signing in.
let state = { ready: false, user: null, checked: false, status: '', error: '' }
const listeners = new Set()
function set(changes) {
  state = { ...state, ...changes }
  listeners.forEach((listener) => listener())
}

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? undefined
  } catch {
    return undefined
  }
}
const readLocal = () => Object.fromEntries(SAVED.map((key) => [key, read(key)]).filter(([, value]) => value !== undefined))

function writeLocal(data) {
  const changed = SAVED.filter((key) => !same(read(key), data[key]))
  for (const key of changed) {
    if (data[key] === undefined) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(data[key]))
  }
  if (changed.length) window.dispatchEvent(new CustomEvent(SYNCED, { detail: changed }))
}

let firebase = null
let loading = null
export function loadCloud() {
  loading ??= import('./firebase.js')
    .then((module) => {
      firebase = module
      firebase.watchUser(userChanged)
    })
    .catch(() => {
      loading = null
      set({ error: 'Could not load sign-in. Check your internet.' })
    })
  return loading
}

async function userChanged(user) {
  set({ ready: true, user, checked: false, status: '' })
  if (!user) return
  const link = read(LINK)
  if (link && link.uid !== user.uid) {
    const replace = window.confirm(
      `This device has progress from another account.\n\nOK: replace it with the progress of ${user.email}.\nCancel: do not sign in.`,
    )
    if (!replace) return firebase.logout()
    // Start this account fresh here, so two people's progress is never mixed.
    writeLocal({})
    localStorage.removeItem(LINK)
  }
  await sync()
}

let running = null
let failedAt = 0
export function sync() {
  const { user } = state
  if (!user) return Promise.resolve()
  running ??= (async () => {
    set({ status: 'saving' })
    try {
      const remote = await firebase.load(user.uid)
      // Read the device only now, so work done while waiting is included.
      const link = read(LINK)
      const base = link?.uid === user.uid ? link.data : undefined
      const local = readLocal()
      const merged = {}
      for (const key of SAVED) {
        // On the first sign-in, the account's daily goal wins over this device's default.
        const value = key === 'py-goal' && !base && remote?.[key]
          ? remote[key]
          : merge(base?.[key], local[key], remote?.[key])
        if (value !== undefined) merged[key] = value
      }
      // Fill in the Google name once, if there is none. A typed or cleared name is left alone.
      if (!link?.named && !merged['py-name'] && user.name) merged['py-name'] = user.name.slice(0, 30)
      writeLocal(merged)
      if (!same(remote, merged)) await firebase.save(user.uid, merged)
      localStorage.setItem(LINK, JSON.stringify({ uid: user.uid, data: merged, named: true }))
      failedAt = 0
      set({ checked: true, status: 'saved', error: '' })
    } catch {
      failedAt = Date.now()
      set({ checked: true, status: 'waiting' })
    } finally {
      running = null
    }
  })()
  return running
}

export async function signIn() {
  set({ error: '' })
  try {
    await firebase.login()
  } catch (error) {
    if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)) return
    set({
      error: error.code === 'auth/popup-blocked'
        ? 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.'
        : 'Sign-in did not work. Check your internet and try again.',
    })
  }
}

export async function signOut() {
  await sync()
  if (state.status === 'waiting' && !window.confirm('Your latest progress is not saved online yet. Sign out anyway?')) return
  await firebase.logout()
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const useAccount = () => useSyncExternalStore(subscribe, () => state)

// Runs once in App: signs back in after reopening, and saves changes as they happen.
export function useCloudSync() {
  useEffect(() => {
    if (read(LINK)) loadCloud()
    const changed = () => !same(read(LINK)?.data, readLocal())
    const timer = setInterval(() => {
      if (state.user && changed() && Date.now() - failedAt > WAIT_AFTER_ERROR) sync()
    }, CHECK_EVERY)
    // Also sync when leaving or coming back, to move work between devices.
    const visibility = () => sync()
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('online', visibility)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('online', visibility)
    }
  }, [])
}
