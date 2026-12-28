import { useEffect, useState } from 'react'
import { SYNCED } from './cloud/data.js'

// Like useState, but the value is remembered after closing the browser.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  // The account may bring in newer data from another device.
  useEffect(() => {
    const synced = ({ detail }) => {
      if (detail.includes(key)) setValue(JSON.parse(localStorage.getItem(key)) ?? initial)
    }
    window.addEventListener(SYNCED, synced)
    return () => window.removeEventListener(SYNCED, synced)
  }, [key])
  return [value, setValue]
}
