import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { regions } from '../data/regions.js'
import { teas } from '../data/teas/index.js'
import { categories, categoryColor, categoryLabel } from '../data/categories.js'
import { MAP, makeView } from '../lib/projection.js'
import { CategoryChip, mix } from './ui.jsx'
import TeaImage from './TeaImage.jsx'

const SEA = '#e4ecec'
const BELT = 32 // degrees either side of the equator that grow essentially all tea

/**
 * Two thirds of these regions sit inside one crowded corner of Asia, so the
 * world view alone can't show them. Each view is just a bounding box; the
 * projection does the rest.
 */
const VIEWS = [
  { id: 'world', label: 'World', bounds: MAP },
  { id: 'east-asia', label: 'China, Japan & Taiwan', bounds: { north: 42, south: 18, west: 98, east: 146 } },
  { id: 'south-asia', label: 'India, Sri Lanka & Nepal', bounds: { north: 32, south: 4, west: 68, east: 96 } },
]

/** Regions that actually grow something in the catalogue, with their teas. */
function useRegions() {
  return useMemo(() => {
    const byRegion = new Map()
    for (const tea of teas) {
      const id = tea.origin.regionId
      if (!id) continue
      if (!byRegion.has(id)) byRegion.set(id, [])
      byRegion.get(id).push(tea)
    }

    return regions
      .filter((r) => byRegion.has(r.id))
      .map((r) => {
        const list = byRegion.get(r.id)
        // Colour the pin by whichever family dominates the region.
        const tally = {}
        for (const t of list) tally[t.category] = (tally[t.category] ?? 0) + 1
        const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0]
        return { ...r, teas: list, category: top, color: categoryColor(top) }
      })
  }, [])
}

/**
 * Project regions into a view and nudge apart anything that collides at this
 * zoom — Tongmu sits inside the Wuyi range, Alishan is 20 km from Dong Ding.
 * Zooming in separates them for real, so the nudge shrinks as you zoom.
 */
function placePins(list, view) {
  const pins = list
    .filter((r) => view.contains(r.lat, r.lng))
    .map((r) => ({ ...r, ...view.project(r.lat, r.lng) }))

  const MIN = 1.6 // % of the map box
  for (let i = 1; i < pins.length; i++) {
    for (let guard = 0; guard < 12; guard++) {
      const clash = pins
        .slice(0, i)
        .find((p) => Math.hypot(p.x - pins[i].x, (p.y - pins[i].y) / view.aspect) < MIN)
      if (!clash) break
      const angle = (guard * 2 * Math.PI) / 6
      pins[i].x = clash.x + Math.cos(angle) * MIN * 1.05
      pins[i].y = clash.y + Math.sin(angle) * MIN * view.aspect * 1.05
    }
  }
  return pins
}

function Legend({ pins }) {
  const present = categories.filter((c) => pins.some((p) => p.category === c.id))
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {present.map((c) => (
        <li key={c.id} className="flex items-center gap-1.5 text-xs muted">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
          mostly {c.label.toLowerCase()}
        </li>
      ))}
    </ul>
  )
}

export default function OriginMap() {
  const allRegions = useRegions()
  const [viewId, setViewId] = useState('world')
  const [activeId, setActiveId] = useState(null)
  const [hoverId, setHoverId] = useState(null)
  const [mapMissing, setMapMissing] = useState(false)

  const viewDef = VIEWS.find((v) => v.id === viewId) ?? VIEWS[0]
  const view = useMemo(() => makeView(viewDef.bounds), [viewDef])
  const pins = useMemo(() => placePins(allRegions, view), [allRegions, view])

  const active = pins.find((p) => p.id === activeId) ?? null
  const hovered = pins.find((p) => p.id === hoverId) ?? null
  const tip = hovered ?? active

  const beltTop = Math.max(0, view.project(BELT, 0).y)
  const beltBottom = Math.min(100, view.project(-BELT, 0).y)
  const showBelt = beltBottom > 0 && beltTop < 100

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <figure className="min-w-0">
        <div className="mb-3 inline-flex flex-wrap gap-1 rounded-full border border-[var(--line)] p-1">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setViewId(v.id)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                v.id === viewId ? 'bg-[var(--fg)] text-[var(--bg)]' : 'hover:bg-[var(--bg-2)]'
              }`}
              aria-pressed={v.id === viewId}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div
          className="relative overflow-hidden rounded-2xl ring-1 ring-[var(--line)]"
          style={{ aspectRatio: view.aspect, background: SEA }}
        >
          {!mapMissing && (
            <img
              src={`${import.meta.env.BASE_URL}images/world-equirect.svg`}
              alt=""
              aria-hidden="true"
              onError={() => setMapMissing(true)}
              style={view.imageStyle}
              className="pointer-events-none select-none"
            />
          )}

          {/* The growing band. Everything in this atlas sits inside it. */}
          {showBelt && (
            <div
              className="pointer-events-none absolute inset-x-0 border-y border-dashed"
              style={{
                top: `${beltTop}%`,
                height: `${beltBottom - beltTop}%`,
                background: mix('var(--cat-green)', 10),
                borderColor: mix('var(--cat-green)', 45),
              }}
            >
              {viewId === 'world' && (
                <span
                  className="absolute top-1 left-2 text-[10px] font-semibold tracking-[0.18em] uppercase"
                  style={{ color: 'var(--cat-green)' }}
                >
                  The tea belt · {BELT}°N – {BELT}°S
                </span>
              )}
            </div>
          )}

          {pins.map((pin) => {
            const on = pin.id === activeId
            const lit = on || pin.id === hoverId
            const size = Math.min(28, 13 + pin.teas.length * 2.5)
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActiveId(on ? null : pin.id)}
                onMouseEnter={() => setHoverId(pin.id)}
                onMouseLeave={() => setHoverId((id) => (id === pin.id ? null : id))}
                onFocus={() => setHoverId(pin.id)}
                onBlur={() => setHoverId((id) => (id === pin.id ? null : id))}
                aria-label={`${pin.name}, ${pin.country}: ${pin.teas.length} teas`}
                className="absolute grid place-items-center rounded-full text-[10px] font-bold text-white transition-[transform,box-shadow] duration-150 hover:z-20 focus:z-20 focus:outline-none"
                style={{
                  left: `${pin.x}%`,
                  top: `${pin.y}%`,
                  width: size,
                  height: size,
                  background: pin.color,
                  border: '2px solid #fff',
                  boxShadow: lit
                    ? `0 0 0 5px ${mix(pin.color, 30)}, 0 4px 10px rgba(0,0,0,.28)`
                    : '0 1px 4px rgba(0,0,0,.3)',
                  transform: `translate(-50%,-50%) scale(${lit ? 1.2 : 1})`,
                  zIndex: lit ? 20 : 10,
                }}
              >
                {pin.teas.length}
              </button>
            )
          })}

          {tip && (
            <div
              className="pointer-events-none absolute z-30 w-max max-w-[14rem] rounded-lg px-2.5 py-1.5 text-left shadow-lg"
              style={{
                left: `${Math.min(Math.max(tip.x, 12), 88)}%`,
                top: `${tip.y}%`,
                transform: 'translate(-50%, -145%)',
                background: 'var(--card)',
                border: '1px solid var(--line)',
              }}
            >
              <p className="text-xs font-semibold">{tip.name}</p>
              <p className="text-[11px] muted">
                {tip.country} · {tip.teas.length} {tip.teas.length === 1 ? 'tea' : 'teas'}
              </p>
            </div>
          )}

          {mapMissing && (
            <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm muted">
              World outline missing — run <code className="mx-1">npm run images</code> to fetch it. Pins are
              still positioned correctly.
            </p>
          )}
        </div>

        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <Legend pins={pins} />
          <span className="text-xs muted">
            {pins.length} of {allRegions.length} regions in view · click a pin for its story
          </span>
        </figcaption>
      </figure>

      <aside className="lg:w-[21rem]">
        {active ? (
          <div className="surface fade-up rounded-2xl p-4" key={active.id}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase muted">{active.country}</p>
                <h3 className="text-xl leading-tight">{active.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close region details"
                className="rounded-full border border-[var(--line)] px-1.5 text-xs muted hover:border-[var(--fg-soft)]"
              >
                ✕
              </button>
            </div>

            <p className="mt-2 text-sm muted">{active.blurb}</p>
            <p className="mt-3 text-xs muted">
              {Math.abs(active.lat).toFixed(2)}°{active.lat >= 0 ? 'N' : 'S'},{' '}
              {Math.abs(active.lng).toFixed(2)}°{active.lng >= 0 ? 'E' : 'W'} · mostly{' '}
              {categoryLabel(active.category).toLowerCase()}
            </p>

            <ul className="mt-4 space-y-2">
              {active.teas.map((t) => (
                <li key={t.slug}>
                  <Link
                    to={`/tea/${t.slug}`}
                    className="group flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-[var(--bg-2)]"
                  >
                    <TeaImage tea={t} className="h-10 w-10 shrink-0 rounded-lg" />
                    <span className="min-w-0 flex-1 truncate text-sm group-hover:underline underline-offset-4">
                      {t.name}
                    </span>
                    <CategoryChip id={t.category} />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to={`/?region=${active.id}`}
              className="mt-4 inline-block rounded-full bg-[var(--fg)] px-3 py-1.5 text-xs text-[var(--bg)]"
            >
              Filter the atlas to {active.name}
            </Link>
          </div>
        ) : (
          <div className="surface rounded-2xl p-4">
            <h3 className="text-xl">Where tea comes from</h3>
            <p className="mt-2 text-sm muted">
              Tea needs acidic, well-drained soil, more than a metre of rain and no hard frost — which
              pins almost the entire crop into the shaded band above. Inside it, altitude does the rest:
              the higher and colder the garden, the slower the leaf grows and the more concentrated it
              tastes.
            </p>
            <p className="mt-3 text-sm muted">
              Bigger pins mean more teas from that region. Hover for the name, click for its soil,
              weather and teas.
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[var(--line)] pt-4 text-center">
              <div>
                <dt className="text-xs muted">Regions</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl">{pins.length}</dd>
              </div>
              <div>
                <dt className="text-xs muted">Countries</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl">
                  {new Set(pins.map((p) => p.country)).size}
                </dd>
              </div>
              <div>
                <dt className="text-xs muted">Teas</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl">{teas.length}</dd>
              </div>
            </dl>
          </div>
        )}
      </aside>
    </div>
  )
}
