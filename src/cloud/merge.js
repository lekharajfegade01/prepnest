// Joins the progress on this device with the progress in the account.
// base = what both had after the last sync, so we can tell which side changed.
export function merge(base, local, remote) {
  if (remote === undefined || same(local, remote)) return local
  if (local === undefined || same(local, base)) return remote
  if (same(remote, base)) return local
  // Both sides changed: keep the work from both.
  if (isObject(local) && isObject(remote)) {
    const keys = new Set([...Object.keys(local), ...Object.keys(remote)])
    return Object.fromEntries([...keys].map((key) => [key, merge(base?.[key], local[key], remote[key])]))
  }
  if (typeof local === 'number') return Math.max(local, remote)
  return local || remote
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

export function same(a, b) {
  if (a === b) return true
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((item, i) => same(item, b[i]))
  if (!isObject(a) || !isObject(b)) return false
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((key) => key in b && same(a[key], b[key]))
}
