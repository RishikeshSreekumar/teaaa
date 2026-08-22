import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

const KEYS = ['q', 'category', 'country', 'caffeine', 'region', 'sort']

// Typing in the search box would otherwise put one history entry per keystroke,
// so `q` replaces. Everything else is a deliberate click, and Back should undo it.
const REPLACE_ONLY = new Set(['q'])

/** Filter state lives in the URL, so a filtered view is a shareable link. */
export function useFilters() {
  const [params, setParams] = useSearchParams()

  const filters = useMemo(
    () => Object.fromEntries(KEYS.map((k) => [k, params.get(k) ?? ''])),
    [params],
  )

  const setFilter = useCallback(
    (key, value) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) next.set(key, value)
          else next.delete(key)
          return next
        },
        { replace: REPLACE_ONLY.has(key) },
      )
    },
    [setParams],
  )

  const clearFilters = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        KEYS.forEach((k) => next.delete(k))
        return next
      },
      { replace: false },
    )
  }, [setParams])

  return { filters, setFilter, clearFilters }
}
