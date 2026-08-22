import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { teaBySlug } from '../data/teas/index.js'
import { MAX_COMPARE, useCompare } from '../hooks/useCompare.jsx'
import TeaImage from './TeaImage.jsx'

export default function CompareTray() {
  const { slugs, remove, clear } = useCompare()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  // Emptying the tray while it is open would leave a stray expanded shell.
  useEffect(() => {
    if (!slugs.length) setOpen(false)
  }, [slugs.length])

  if (!slugs.length || pathname === '/compare') return null

  const names = slugs.map((s) => teaBySlug[s]?.name).filter(Boolean)

  return (
    <>
      {/* Adding a tea from a card is silent otherwise — nothing moves near the
          button and the tray is at the other end of the page. */}
      <p aria-live="polite" className="sr-only">
        {slugs.length} of {MAX_COMPARE} teas in the comparison: {names.join(', ')}.
      </p>

      <div
        role="region"
        aria-label="Comparison tray"
        // Anchored bottom-right rather than spanning the page: a full-width bar
        // covered the last row of the grid on every screen.
        className="fixed right-4 bottom-4 z-30 max-w-[calc(100vw-2rem)] print:hidden"
      >
        {open ? (
          <div className="surface fade-up w-[22rem] max-w-full rounded-2xl p-3 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs tracking-wider uppercase muted">
                Compare {slugs.length}/{MAX_COMPARE}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Collapse the comparison tray"
                aria-expanded={true}
                className="muted transition hover:text-[var(--fg)]"
              >
                ▾
              </button>
            </div>

            <ul className="mt-2 flex flex-wrap gap-2">
              {slugs.map((slug) => {
                const tea = teaBySlug[slug]
                if (!tea) return null
                return (
                  <li
                    key={slug}
                    className="flex items-center gap-2 rounded-full border border-[var(--line)] py-0.5 pr-2 pl-0.5"
                  >
                    <TeaImage tea={tea} className="h-6 w-6 rounded-full" sizes="24px" />
                    <span className="text-xs">{tea.name}</span>
                    <button
                      type="button"
                      onClick={() => remove(slug)}
                      aria-label={`Remove ${tea.name} from the comparison`}
                      className="muted transition hover:text-[var(--fg)]"
                    >
                      ✕
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={clear}
                className="text-xs muted underline underline-offset-2 hover:text-[var(--fg)]"
              >
                clear
              </button>
              <Link
                to={`/compare?ids=${slugs.join(',')}`}
                className="rounded-full bg-[var(--fg)] px-4 py-1.5 text-sm text-[var(--bg)]"
              >
                Compare →
              </Link>
            </div>
          </div>
        ) : (
          <div className="surface fade-up flex items-center gap-1 rounded-full p-1 shadow-lg shadow-black/10">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              title={`In the comparison: ${names.join(', ')}`}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition hover:bg-[var(--bg-2)]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16M5 8h14M5 8 2.5 14h5L5 8Zm14 0-2.5 6h5L19 8Z"
                />
              </svg>
              <span className="font-semibold">{slugs.length}</span>
              <span className="hidden muted sm:inline">
                {slugs.length === 1 ? 'tea' : 'teas'} picked
              </span>
            </button>
            <Link
              to={`/compare?ids=${slugs.join(',')}`}
              className="rounded-full bg-[var(--fg)] px-3.5 py-1.5 text-sm text-[var(--bg)]"
            >
              Compare →
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
