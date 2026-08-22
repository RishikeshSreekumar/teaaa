import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'tea-atlas.compare'
export const MAX_COMPARE = 4

/**
 * A comparison is a working set, not a saved collection. Without an expiry it
 * survives forever, so you come back days later to a tray floating over the
 * atlas holding three teas you have no memory of picking. An hour of inactivity
 * is long enough to survive a reload, a tab restore or a detour to another
 * page, and short enough that a new visit starts clean.
 */
const TTL_MS = 60 * 60 * 1000

const CompareContext = createContext(null)

function readStored() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    // Pre-TTL format was a bare array; treat it as stale rather than guessing.
    if (!parsed || !Array.isArray(parsed.slugs)) return []
    if (!Number.isFinite(parsed.at) || Date.now() - parsed.at > TTL_MS) {
      localStorage.removeItem(KEY)
      return []
    }
    return parsed.slugs.slice(0, MAX_COMPARE)
  } catch {
    return []
  }
}

export function CompareProvider({ children }) {
  const [slugs, setSlugs] = useState(readStored)

  useEffect(() => {
    try {
      // Stamping on every change makes the hour idle-based: an active session
      // keeps its picks, an abandoned one lets them lapse.
      if (slugs.length) localStorage.setItem(KEY, JSON.stringify({ slugs, at: Date.now() }))
      else localStorage.removeItem(KEY)
    } catch {
      /* private mode — the tray still works, it just won't persist */
    }
  }, [slugs])

  const toggle = useCallback((slug) => {
    setSlugs((current) => {
      if (current.includes(slug)) return current.filter((s) => s !== slug)
      // At capacity, drop the oldest pick rather than ignoring the click —
      // a dead button with no explanation reads as a broken feature.
      const kept = current.length >= MAX_COMPARE ? current.slice(1 - MAX_COMPARE) : current
      return [...kept, slug]
    })
  }, [])

  const remove = useCallback((slug) => setSlugs((c) => c.filter((s) => s !== slug)), [])
  const clear = useCallback(() => setSlugs([]), [])
  const replace = useCallback((next) => setSlugs(next.slice(0, MAX_COMPARE)), [])

  const value = useMemo(
    () => ({ slugs, toggle, remove, clear, replace, isFull: slugs.length >= MAX_COMPARE }),
    [slugs, toggle, remove, clear, replace],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used inside <CompareProvider>')
  return ctx
}
