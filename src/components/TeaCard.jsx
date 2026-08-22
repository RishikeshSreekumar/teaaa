import { Link } from 'react-router-dom'
import TeaImage from './TeaImage.jsx'
import { CaffeineMeter, CategoryChip, FlavorTags, Highlight } from './ui.jsx'
import { categoryColor } from '../data/categories.js'
import { useCompare } from '../hooks/useCompare.jsx'

export default function TeaCard({ tea, eager = false, query = '' }) {
  const { slugs, toggle, isFull } = useCompare()
  const selected = slugs.includes(tea.slug)
  const color = categoryColor(tea.category)
  const title = selected
    ? `Remove ${tea.name} from the comparison`
    : isFull
      ? `Add ${tea.name} — the comparison is full, so your first pick drops off`
      : `Add ${tea.name} to the comparison (${slugs.length} selected)`

  return (
    <article
      className="group surface fade-up relative flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"
      // A single small button flipping to "✓ comparing" is invisible while you
      // scroll a grid of 45 cards; ringing the whole card is not.
      style={selected ? { boxShadow: `0 0 0 2px ${color}`, borderColor: color } : undefined}
    >
      <Link to={`/tea/${tea.slug}`} className="block">
        <TeaImage
          tea={tea}
          eager={eager}
          className="aspect-[4/3] w-full"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
        />
      </Link>

      {selected && (
        <span
          className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase"
          style={{ background: color, color: 'var(--bg)' }}
        >
          comparing
        </span>
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg leading-tight">
              <Link to={`/tea/${tea.slug}`} className="hover:underline underline-offset-4">
                <Highlight text={tea.name} query={query} />
              </Link>
            </h3>
            {tea.nativeName && tea.nativeName !== '—' && (
              <p className="text-sm muted">{tea.nativeName}</p>
            )}
          </div>
          <CategoryChip id={tea.category} />
        </div>

        <p className="text-sm muted line-clamp-3">
          <Highlight text={tea.summary} query={query} />
        </p>

        <p className="text-xs muted">
          <span aria-hidden="true">📍 </span>
          <Highlight
            text={`${tea.origin.region}${tea.origin.country !== 'Blend' ? `, ${tea.origin.country}` : ''}`}
            query={query}
          />
        </p>

        <FlavorTags flavor={tea.flavor} limit={3} query={query} />

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <CaffeineMeter range={tea.caffeineMgPer240ml} />
          <button
            type="button"
            onClick={() => toggle(tea.slug)}
            title={title}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition ${
              selected
                ? 'border-transparent bg-[var(--fg)] text-[var(--bg)]'
                : 'border-[var(--line)] hover:border-[var(--fg-soft)] hover:bg-[var(--bg-2)]'
            }`}
            aria-pressed={selected}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16M5 8h14M5 8 2.5 14h5L5 8Zm14 0-2.5 6h5L19 8Z"
              />
            </svg>
            {selected ? 'comparing' : 'compare'}
          </button>
        </div>
      </div>
    </article>
  )
}
