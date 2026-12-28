import { useEffect, useState } from 'react'
import { SYNCED } from './cloud/data.js'

// Counts practice actions for each day, saved on this device.
const listeners = new Set()

export const dayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function logActivity() {
  const days = read('py-activity', {})
  days[dayKey()] = (days[dayKey()] ?? 0) + 1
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

export function useActivity() {
  const [days, setDays] = useState(() => read('py-activity', {}))
  useEffect(() => {
    const listener = () => setDays(read('py-activity', {}))
    listeners.add(listener)
    window.addEventListener(SYNCED, listener)
    return () => {
      listeners.delete(listener)
      window.removeEventListener(SYNCED, listener)
    }
  }, [])
  return days
}
