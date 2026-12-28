// Sign-in and progress sync. Without signing in, nothing here contacts the internet.
import { useEffect, useSyncExternalStore } from 'react'
import { recentActions } from '../activity.js'
import { SAVED, SYNCED } from './data.js'
import { merge, same } from './merge.js'

// Remembers, on this device, whose progress it holds and what was last synced.
const LINK = 'py-account'
const CHECK_EVERY = 5000
// The free database allows a limited number of saves a day, so changes are
// collected for a while. Leaving the page and signing out still save at once.
const SAVE_AT_MOST_EVERY = 30000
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
  // The same person with a new account, after deleting the old one: nothing to ask.
  if (link && link.uid !== user.uid && link.email === user.email) localStorage.removeItem(LINK)
  else if (link && link.uid !== user.uid) {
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

// A test lock or pass is not held back, so it is never left behind on one device.
const results = (data) =>
  Object.fromEntries(Object.entries(data?.['py-exam'] ?? {}).map(([track, exam]) => [track, [exam.lockedUntil ?? 0, exam.passed ?? null]]))

let running = null
let failedAt = 0
let syncedAt = 0
let deleting = false
export function sync() {
  const { user } = state
  if (!user || deleting) return Promise.resolve()
  running ??= (async () => {
    set({ status: 'saving' })
    try {
      const remote = await firebase.load(user.uid)
      // Read the device only now, so work done while waiting is included.
      const link = read(LINK)
      // It was saved before and is gone now: deleted from another device. Do not upload it again.
      if (!remote && link?.uid === user.uid) {
        localStorage.removeItem(LINK)
        set({ error: 'Your online data was deleted, so you are signed out here. Progress on this device is kept.' })
        await firebase.logout()
        return
      }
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
      // Merging can bring back old lists from the other side.
      if (merged['py-actions']) merged['py-actions'] = recentActions(merged['py-actions'])
      writeLocal(merged)
      if (!same(remote, merged)) await firebase.save(user.uid, merged)
      localStorage.setItem(LINK, JSON.stringify({ uid: user.uid, email: user.email, data: merged, named: true }))
      failedAt = 0
      syncedAt = Date.now()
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

// Removes the online data, the sign-in record and the copy on this device.
export async function deleteAccount() {
  const { uid } = state.user
  set({ error: '' })
  try {
    await firebase.confirmUser()
  } catch (error) {
    if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)) return
    set({ error: 'Nothing was deleted. Choose the same Google account, and allow the pop-up window.' })
    return
  }
  deleting = true
  try {
    await running
    await firebase.removeData(uid)
    await firebase.removeUser()
    localStorage.removeItem(LINK)
    writeLocal({})
  } catch {
    set({ error: 'Could not delete everything. Check your internet and try again.' })
  } finally {
    deleting = false
  }
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const useAccount = () => useSyncExternalStore(subscribe, () => state)

// True when nobody is signed in. A returning learner is given time to be
// signed back in first, so nothing flashes grey while the account loads.
export function useSignedOut() {
  const { ready, user, error } = useAccount()
  return !user && (ready || Boolean(error) || !read(LINK))
}

// Runs once in App: signs back in after reopening, and saves changes as they happen.
export function useCloudSync() {
  useEffect(() => {
    if (read(LINK)) loadCloud()
    const timer = setInterval(() => {
      const last = read(LINK)?.data
      const local = readLocal()
      if (!state.user || same(last, local) || Date.now() - failedAt <= WAIT_AFTER_ERROR) return
      if (Date.now() - syncedAt > SAVE_AT_MOST_EVERY || !same(results(last), results(local))) sync()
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
