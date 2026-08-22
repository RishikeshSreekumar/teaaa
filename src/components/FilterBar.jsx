import { useEffect, useId, useState } from 'react'
import { categories } from '../data/categories.js'
import { caffeineBands, countries, categoryCounts, teas } from '../data/teas/index.js'
import { regionById } from '../data/regions.js'
import { hasActiveFilters, sortOptions } from '../lib/search.js'
import { useStuck } from '../hooks/useStuck.js'
import { mix } from './ui.jsx'

const counts = categoryCounts()

// The header is 60 px tall; the bar pins directly under it with no seam for
// cards to scroll through.
const STICKY_TOP = 60

/** Native select, restyled: our own chevron so the arrow keeps its padding. */
function Select({ label, value, onChange, children, className = '' }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={onChange}
        aria-label={label}
        className={`w-full appearance-none rounded-xl border py-3 pr-11 pl-4 text-sm outline-none transition focus:border-[var(--fg-soft)] ${
          value
            ? 'border-[var(--cat-green)] bg-[color-mix(in_srgb,var(--cat-green)_10%,transparent)]'
            : 'border-[var(--line)] bg-[var(--bg)]'
        }`}
      >
        {children}
      </select>
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 opacity-50"
      >
        <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </label>
  )
}

/** One removable summary of an applied filter, shown in the collapsed bar. */
function ActivePill({ label, onClear, color }) {
  return (
    <button
      type="button"
      onClick={onClear}
      title={`Remove the ${label} filter`}
      className="flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition hover:border-[var(--fg-soft)]"
      style={color ? { borderColor: mix(color, 55), color } : { borderColor: 'var(--line)' }}
    >
      {label}
      <span aria-hidden="true" className="opacity-60">
        ✕
      </span>
    </button>
  )
}

/** Every applied filter as {label, onClear}, in the order they read. */
function activeFilterList(filters, setFilter) {
  const list = []
  if (filters.q) list.push({ key: 'q', label: `“${filters.q}”`, onClear: () => setFilter('q', '') })
  if (filters.category) {
    const c = categories.find((x) => x.id === filters.category)
    if (c) list.push({ key: 'category', label: c.label, color: c.color, onClear: () => setFilter('category', '') })
  }
  if (filters.country) {
    list.push({ key: 'country', label: filters.country, onClear: () => setFilter('country', '') })
  }
  if (filters.region && regionById[filters.region]) {
    list.push({
      key: 'region',
      label: `📍 ${regionById[filters.region].name}`,
      onClear: () => setFilter('region', ''),
    })
  }
  if (filters.caffeine) {
    const b = caffeineBands.find((x) => x.id === filters.caffeine)
    if (b) list.push({ key: 'caffeine', label: b.label, onClear: () => setFilter('caffeine', '') })
  }
  return list
}

function SearchInput({ value, onChange, compact, id }) {
  return (
    <label className="relative block min-w-0 flex-1">
      <span className="sr-only">Search teas</span>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-45 ${
          compact ? 'left-3 h-4 w-4' : 'left-4 h-5 w-5'
        }`}
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          d="m21 21-4.3-4.3M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
        />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={
          compact ? 'Search teas' : 'Try “smoky”, “shade-grown”, “Fujian” or “L-theanine”'
        }
        className={`w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] outline-none transition focus:border-[var(--fg-soft)] ${
          compact ? 'py-2 pr-9 pl-9 text-sm' : 'py-3.5 pr-11 pl-12 text-base'
        }`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange({ target: { value: '' } })}
          aria-label="Clear the search box"
          title="Clear search"
          className={`absolute top-1/2 grid -translate-y-1/2 place-items-center rounded-full border border-[var(--line)] text-xs muted transition hover:border-[var(--fg-soft)] hover:text-[var(--fg)] ${
            compact ? 'right-2 h-5 w-5' : 'right-3 h-6 w-6'
          }`}
        >
          ✕
        </button>
      )}
    </label>
  )
}

export default function FilterBar({ filters, setFilter, clearFilters, resultCount }) {
  const [sentinel, stuck] = useStuck(STICKY_TOP)
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const searchId = useId()

  // Scrolling back up restores the full panel; leaving it expanded would put
  // the collapsed/expanded state out of step with where you are on the page.
  useEffect(() => {
    if (!stuck) setOpen(false)
  }, [stuck])

  const active = hasActiveFilters(filters)
  const applied = activeFilterList(filters, setFilter)
  const compact = stuck && !open

  return (
    <>
      {/* Zero-height marker: see useStuck. */}
      <div ref={sentinel} aria-hidden="true" className="h-px" />

      <div
        className={`surface sticky top-[60px] z-20 transition-[padding,border-radius] ${
          compact ? 'rounded-2xl p-2 shadow-md' : 'rounded-3xl p-5 shadow-sm'
        } ${stuck && open ? 'max-h-[75vh] overflow-y-auto' : ''}`}
      >
        {compact ? (
          <div className="flex items-center gap-2">
            <SearchInput
              id={searchId}
              value={filters.q}
              onChange={(e) => setFilter('q', e.target.value)}
              compact
            />

            {/* Applied filters stay visible while collapsed — otherwise the
                result count looks wrong for no visible reason. */}
            <div className="hidden min-w-0 flex-wrap items-center gap-1.5 md:flex">
              {applied
                .filter((f) => f.key !== 'q')
                .slice(0, 2)
                .map((f) => (
                  <ActivePill key={f.key} label={f.label} color={f.color} onClear={f.onClear} />
                ))}
              {applied.filter((f) => f.key !== 'q').length > 2 && (
                <span className="text-xs muted">
                  +{applied.filter((f) => f.key !== 'q').length - 2}
                </span>
              )}
            </div>

            <span className="shrink-0 text-sm whitespace-nowrap">
              <span className="font-semibold">{resultCount}</span>{' '}
              <span className="hidden muted sm:inline">{resultCount === 1 ? 'tea' : 'teas'}</span>
            </span>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              aria-controls={panelId}
              className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs whitespace-nowrap transition hover:border-[var(--fg-soft)]"
            >
              Filters{applied.length > 0 && ` (${applied.length})`} ▾
            </button>
          </div>
        ) : (
          <div id={panelId}>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl">Find a tea</h2>
              <div className="flex items-center gap-3">
                <p className="hidden text-sm muted sm:block">
                  Search {teas.length} teas by name, origin, flavour, compound or brewing note.
                </p>
                {stuck && (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-expanded={true}
                    aria-controls={panelId}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-xs transition hover:border-[var(--fg-soft)]"
                  >
                    Collapse ▴
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_11rem_11rem_12rem]">
              <SearchInput
                id={searchId}
                value={filters.q}
                onChange={(e) => setFilter('q', e.target.value)}
                compact={false}
              />

              <Select
                label="Filter by origin country"
                value={filters.country}
                onChange={(e) => setFilter('country', e.target.value)}
              >
                <option value="">All origins</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>

              <Select
                label="Filter by caffeine level"
                value={filters.caffeine}
                onChange={(e) => setFilter('caffeine', e.target.value)}
              >
                <option value="">Any caffeine</option>
                {caffeineBands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </Select>

              <Select
                label="Sort the results"
                value={filters.sort}
                onChange={(e) => setFilter('sort', e.target.value)}
              >
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.id === '' && !filters.q ? 'Atlas order' : o.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter('category', '')}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  filters.category
                    ? 'border-[var(--line)] hover:border-[var(--fg-soft)]'
                    : 'border-transparent bg-[var(--fg)] text-[var(--bg)]'
                }`}
              >
                All {teas.length}
              </button>
              {categories.map((c) => {
                const on = filters.category === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter('category', on ? '' : c.id)}
                    className="rounded-full border px-3 py-1 text-xs transition"
                    style={
                      on
                        ? { background: c.color, borderColor: c.color, color: 'var(--bg)' }
                        : { borderColor: mix(c.color, 45), color: c.color }
                    }
                    aria-pressed={on}
                  >
                    {c.label} <span className="opacity-60">{counts[c.id]}</span>
                  </button>
                )
              })}

              {filters.region && regionById[filters.region] && (
                <button
                  type="button"
                  onClick={() => setFilter('region', '')}
                  title={`Stop filtering by ${regionById[filters.region].name}`}
                  className="rounded-full border border-[var(--cat-green)] px-3 py-1 text-xs"
                  style={{ background: mix('var(--cat-green)', 12) }}
                >
                  📍 {regionById[filters.region].name} ✕
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
              <p className="text-sm">
                <span className="font-semibold">{resultCount}</span>{' '}
                <span className="muted">
                  {resultCount === 1 ? 'tea matches' : 'teas match'}
                  {active ? ' these filters' : ''}
                </span>
              </p>
              <button
                type="button"
                onClick={clearFilters}
                disabled={!active}
                className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm transition enabled:hover:border-[var(--fg-soft)] enabled:hover:bg-[var(--bg-2)] disabled:opacity-35"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
