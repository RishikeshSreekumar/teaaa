import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import FilterBar from '../components/FilterBar.jsx'
import TeaGrid from '../components/TeaGrid.jsx'
import OriginMap from '../components/OriginMap.jsx'
import { categories } from '../data/categories.js'
import { caffeineBands, categoryCounts, countries, teas } from '../data/teas/index.js'
import { regionById } from '../data/regions.js'
import { useFilters } from '../hooks/useFilters.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { filterTeas, hasActiveFilters, sortTeas } from '../lib/search.js'

const counts = categoryCounts()

/** Human name for a filter, used by the empty state's "without X" buttons. */
function filterLabel(key, filters) {
  if (key === 'q') return `“${filters.q}”`
  if (key === 'category') return categories.find((c) => c.id === filters.category)?.label ?? 'that family'
  if (key === 'country') return filters.country
  if (key === 'region') return regionById[filters.region]?.name ?? 'that region'
  if (key === 'caffeine') return caffeineBands.find((b) => b.id === filters.caffeine)?.label ?? 'that level'
  return key
}

function Hero() {
  return (
    <section className="fade-up py-10 md:py-14">
      <p className="text-xs font-semibold tracking-[0.24em] uppercase muted">
        {teas.length} teas · {categories.length} families · {countries.length} origins
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
        Every tea in the world is the same plant.
      </h1>
      <p className="mt-4 max-w-2xl text-lg muted">
        White, green, yellow, oolong, black and pu-erh all come from <em>Camellia sinensis</em>. What
        separates them is what happens in the hours after picking — how long the leaf wilts, whether its
        enzymes are killed by steam or by a wok, how far oxidation is allowed to run. This atlas walks
        that spectrum, region by region, with how each tea is grown, what is in it, and how to brew it.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#atlas" className="rounded-full bg-[var(--fg)] px-5 py-2 text-sm text-[var(--bg)]">
          Browse the atlas
        </a>
        <Link
          to="/map"
          className="rounded-full border border-[var(--line)] px-5 py-2 text-sm hover:border-[var(--fg-soft)]"
        >
          See where it grows
        </Link>
      </div>
    </section>
  )
}

function FamilyStrip({ onPick, active }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl">The seven families</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const on = active === c.id
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onPick(on ? '' : c.id)}
              className="surface fade-up rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              style={on ? { borderColor: c.color, boxShadow: `0 0 0 1px ${c.color}` } : undefined}
              aria-pressed={on}
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-display)] text-lg" style={{ color: c.color }}>
                  {c.label}
                </span>
                <span className="text-xs muted">{counts[c.id]}</span>
              </div>
              <div className="my-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-2)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    marginLeft: `${c.oxidation[0]}%`,
                    width: `${Math.max(4, c.oxidation[1] - c.oxidation[0])}%`,
                    background: c.color,
                  }}
                />
              </div>
              <p className="text-xs muted">
                {c.oxidation[1] === 0 ? 'no oxidation' : `${c.oxidation[0]}–${c.oxidation[1]}% oxidised`}
              </p>
              <p className="mt-2 text-sm muted line-clamp-4">{c.blurb}</p>
              {on && (
                <p className="mt-2 text-xs font-medium" style={{ color: c.color }}>
                  Filtering to {c.label.toLowerCase()} — click again to clear ✕
                </p>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default function Home() {
  const { filters, setFilter, clearFilters } = useFilters()
  const atlasRef = useRef(null)

  const matched = useMemo(() => filterTeas(teas, filters), [filters])
  const results = useMemo(() => sortTeas(matched, filters.sort), [matched, filters.sort])
  const active = hasActiveFilters(filters)

  // A filtered atlas is a distinct view worth a distinct history entry, so the
  // title names the filter rather than just counting rows.
  const title = filters.q
    ? `“${filters.q}”`
    : filters.category
      ? `${filterLabel('category', filters)} teas`
      : filters.region || filters.country
        ? filterLabel(filters.region ? 'region' : 'country', filters)
        : undefined
  useDocumentTitle(title)

  // Arriving on a pre-filtered link — the region links on /map, a shared
  // /?category=… URL — used to land on the hero with the filtered grid 1000 px
  // below the fold, so nothing looked like it had happened.
  useEffect(() => {
    if (!active) return
    const el = atlasRef.current
    if (!el) return
    // Layout is already committed by the time an effect runs, so the rect is
    // final and no rAF is needed — and rAF is throttled to nothing in a tab that
    // is not visible, which would silently skip this.
    //
    // `behavior: 'instant'`, not the default 'auto': 'auto' defers to CSS, and
    // this app sets `scroll-behavior: smooth`, which would turn landing on the
    // grid into a thousand-pixel glide.
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'instant' })
    // Mount only: re-running as you edit filters would yank the page around.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Which single filter, dropped, would bring results back. */
  const suggestions = useMemo(() => {
    if (results.length || !active) return []
    return ['q', 'category', 'country', 'region', 'caffeine']
      .filter((key) => filters[key])
      .map((key) => ({
        key,
        label: filterLabel(key, filters),
        count: filterTeas(teas, { ...filters, [key]: '' }).length,
        onApply: () => setFilter(key, ''),
      }))
      .filter((s) => s.count > 0)
      .sort((a, b) => b.count - a.count)
  }, [results.length, active, filters, setFilter])

  return (
    <>
      <Hero />
      <FamilyStrip active={filters.category} onPick={(id) => setFilter('category', id)} />

      <div id="atlas" ref={atlasRef} className="scroll-mt-[60px]">
        <FilterBar
          filters={filters}
          setFilter={setFilter}
          clearFilters={clearFilters}
          resultCount={results.length}
        />
        <div className="mt-5">
          <TeaGrid
            teas={results}
            query={filters.q}
            suggestions={suggestions}
            onClearAll={active ? clearFilters : undefined}
          />
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-1 text-2xl">The tea belt</h2>
        <p className="mb-4 max-w-2xl text-sm muted">
          Every pin is a growing region in this atlas. Click one to read about its soil, altitude and
          weather, or to filter the catalogue to it.
        </p>
        <OriginMap />
      </section>
    </>
  )
}
