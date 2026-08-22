import { categoryColor, categoryLabel } from '../data/categories.js'
import { splitOnTerms } from '../lib/search.js'

/**
 * Marks the query inside a result so it is obvious why the tea matched — with
 * 45 teas and a haystack that reaches into history and benefits, a hit is often
 * nowhere near the name.
 */
export function Highlight({ text, query }) {
  if (!query?.trim() || !text) return text ?? null
  return splitOnTerms(text, query).map((part, i) =>
    part.hit ? (
      <mark
        key={i}
        className="rounded bg-[color-mix(in_srgb,var(--cat-yellow)_28%,transparent)] px-0.5 text-[var(--fg)]"
      >
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  )
}

/**
 * Translucent version of a colour. Category accents are CSS variables, so the
 * usual `${hex}55` alpha suffix is not available — color-mix is.
 */
export function mix(color, pct) {
  return `color-mix(in srgb, ${color} ${pct}%, transparent)`
}

export function CategoryChip({ id, className = '' }) {
  const color = categoryColor(id)
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
      style={{ background: mix(color, 14), color, border: `1px solid ${mix(color, 40)}` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {categoryLabel(id)}
    </span>
  )
}

export function FlavorTags({ flavor, limit = 4, className = '', query = '' }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {flavor.slice(0, limit).map((f) => (
        <li
          key={f}
          className="rounded-full border border-[var(--line)] bg-[var(--bg-2)] px-2 py-0.5 text-xs muted"
        >
          <Highlight text={f} query={query} />
        </li>
      ))}
    </ul>
  )
}

/** Five dots, filled in proportion to caffeine per 240 ml cup. */
export function CaffeineMeter({ range, showLabel = true }) {
  const [lo, hi] = range
  const avg = (lo + hi) / 2
  const filled = avg === 0 ? 0 : Math.max(1, Math.min(5, Math.round(avg / 20)))
  return (
    <span className="inline-flex items-center gap-2" title={`${lo}–${hi} mg caffeine per 240 ml cup`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${i < filled ? 'bg-[var(--fg)]' : 'bg-[var(--line)]'}`}
          />
        ))}
      </span>
      {showLabel && (
        <span className="text-xs muted">{avg === 0 ? 'caffeine-free' : `${lo}–${hi} mg`}</span>
      )}
    </span>
  )
}

export function OxidationMeter({ pct, color }) {
  return (
    <div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-2)] ring-1 ring-[var(--line)]">
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${Math.max(2, pct)}%`, background: color }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs muted">
        <span>unoxidised</span>
        <span className="font-medium text-[var(--fg)]">{pct}% oxidised</span>
        <span>fully oxidised</span>
      </div>
    </div>
  )
}

export function Section({ title, kicker, children, className = '' }) {
  return (
    <section className={`fade-up ${className}`}>
      <header className="mb-4">
        {kicker && <p className="text-xs font-semibold tracking-[0.18em] uppercase muted">{kicker}</p>}
        <h2 className="text-2xl">{title}</h2>
      </header>
      {children}
    </section>
  )
}

export function Field({ label, value }) {
  if (value === null || value === undefined || value === '' || value === '—') return null
  return (
    <div className="border-t border-[var(--line)] py-3">
      <dt className="text-xs font-semibold tracking-wider uppercase muted">{label}</dt>
      <dd className="mt-1 text-sm">{value}</dd>
    </div>
  )
}

export function formatElevation(range) {
  if (!range) return null
  const [lo, hi] = range
  return `${lo.toLocaleString()}–${hi.toLocaleString()} m`
}

export function formatTime(sec) {
  if (sec === 0) return 'whisked, not steeped'
  if (sec < 60) return `${sec} s`
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return s ? `${m} min ${s} s` : `${m} min`
}

export const cToF = (c) => Math.round((c * 9) / 5 + 32)
