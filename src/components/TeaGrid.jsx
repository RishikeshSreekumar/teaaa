import TeaCard from './TeaCard.jsx'

/**
 * When nothing matches, the useful thing is not "try clearing a filter" — it is
 * knowing *which* filter is doing the damage. `suggestions` carries the ones
 * that would bring results back, each with the count it would restore.
 */
function EmptyState({ message, suggestions = [], onClearAll }) {
  return (
    <div className="surface rounded-2xl px-6 py-14 text-center">
      <p className="text-lg">{message}</p>

      {suggestions.length > 0 && (
        <>
          <p className="mt-4 text-sm muted">Dropping one filter brings these back:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={s.onApply}
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-sm transition hover:border-[var(--fg-soft)] hover:bg-[var(--bg-2)]"
              >
                Without {s.label}{' '}
                <span className="muted">
                  — {s.count} {s.count === 1 ? 'tea' : 'teas'}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {onClearAll && (
        <div className="mt-6">
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-full bg-[var(--fg)] px-5 py-2 text-sm text-[var(--bg)]"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}

export default function TeaGrid({
  teas,
  query = '',
  emptyMessage = 'No teas match those filters.',
  suggestions = [],
  onClearAll,
}) {
  if (!teas.length) {
    return <EmptyState message={emptyMessage} suggestions={suggestions} onClearAll={onClearAll} />
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {teas.map((tea, i) => (
        <TeaCard key={tea.slug} tea={tea} eager={i < 4} query={query} />
      ))}
    </div>
  )
}
