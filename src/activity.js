import { useEffect, useState } from 'react'
import { SYNCED } from './cloud/data.js'

// Counts practice actions for each day, saved on this device.
// py-activity: { day: count }, kept for the streak and the calendar.
// py-actions:  { day: { id: what was done } }, kept for a week to show the list.
const listeners = new Set()
const KEEP_DAYS = 7

export const dayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

// A short fingerprint, to notice the same code again without storing it all.
function fingerprint(text) {
  let hash = 5381
  for (let i = 0; i < text.length; i++) hash = (hash * 33 + text.charCodeAt(i)) >>> 0
  return hash.toString(36)
}

// Old lists are dropped, so the saved data stays small.
export function recentActions(actions, today = new Date()) {
  const from = new Date(today)
  from.setDate(from.getDate() - (KEEP_DAYS - 1))
  return Object.fromEntries(Object.entries(actions).filter(([day]) => day >= dayKey(from)))
}

// Counts one action, unless the same one was already counted today.
// kind + what say what "the same one" is; label is the line shown in the list.
export function logActivity(kind, what, label) {
  // Spaces at the end of a line and empty lines do not make code new.
  const text = String(what).split('\n').map((line) => line.trimEnd()).filter(Boolean).join('\n')
  if (!text) return
  const today = dayKey()
  const id = `${kind}-${fingerprint(text)}`
  const actions = recentActions(read('py-actions', {}))
  if (actions[today]?.[id] !== undefined) return
  const line = label.replace(/\s+/g, ' ').trim()
  actions[today] = { ...actions[today], [id]: line.length > 60 ? `${line.slice(0, 59)}…` : line }
  localStorage.setItem('py-actions', JSON.stringify(actions))
  const days = read('py-activity', {})
  days[today] = (days[today] ?? 0) + 1
  localStorage.setItem('py-activity', JSON.stringify(days))
  listeners.forEach((listener) => listener())
}

// Days in a row with practice. Today may still be empty without breaking the streak.
export function streakOf(days, today = new Date()) {
  const date = new Date(today)
  if (!days[dayKey(date)]) date.setDate(date.getDate() - 1)
  let streak = 0
  while (days[dayKey(date)]) {
    streak++
    date.setDate(date.getDate() - 1)
  }
  return streak
}

// Two devices used on one day can list more than either of them counted.
function readDays() {
  const days = read('py-activity', {})
  for (const [day, list] of Object.entries(read('py-actions', {}))) {
    days[day] = Math.max(days[day] ?? 0, Object.keys(list).length)
  }
  return days
}
const readActions = () => read('py-actions', {})

function useSaved(load) {
  const [value, setValue] = useState(load)
  useEffect(() => {
    const listener = () => setValue(load())
    listeners.add(listener)
    window.addEventListener(SYNCED, listener)
    return () => {
      listeners.delete(listener)
      window.removeEventListener(SYNCED, listener)
    }
  }, [load])
  return value
}

export const useActivity = () => useSaved(readDays)
export const useActions = () => useSaved(readActions)
