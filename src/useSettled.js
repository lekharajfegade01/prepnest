import { useEffect, useState } from 'react'

// The value, once it has stopped changing. Used to avoid slow work on every key press.
export function useSettled(value, wait = 500) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), wait)
    return () => clearTimeout(timer)
  }, [value, wait])
  return settled
}
