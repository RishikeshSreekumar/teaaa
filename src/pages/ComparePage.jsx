import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CompareTable from '../components/CompareTable.jsx'
import TeaPicker from '../components/TeaPicker.jsx'
import TeaImage from '../components/TeaImage.jsx'
import { teaBySlug, teas } from '../data/teas/index.js'
import { MAX_COMPARE, useCompare } from '../hooks/useCompare.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

/** Ready-made comparisons — the fastest way to show what this page is for. */
const PRESETS = [
  {
    title: 'Shaded vs unshaded',
    blurb: 'What three weeks under a screen does to a Japanese green.',
    slugs: ['gyokuro', 'sencha'],
  },
  {
    title: 'Raw vs ripe pu-erh',
    blurb: 'Decades of slow ageing against sixty days of wet piling.',
    slugs: ['sheng-puerh', 'shu-puerh'],
  },
  {
    title: 'The oxidation spectrum',
    blurb: 'One plant, four stopping points, four completely different cups.',
    slugs: ['bai-hao-yinzhen', 'longjing', 'tieguanyin', 'assam'],
  },
  {
    title: 'Two Indias',
    blurb: 'Himalayan muscatel against Brahmaputra malt.',
    slugs: ['darjeeling-second-flush', 'assam'],
  },
]

export default function ComparePage() {
  const [params, setParams] = useSearchParams()
  const { slugs, replace, toggle, remove, clear } = useCompare()
  const hydrated = useRef(false)
  const pickerRef = useRef(null)

  // A shared /compare?ids=… link wins over the local tray, but only on arrival:
  // after that the tray is the source of truth and writes back to the URL.
  useEffect(() => {
    if (hydrated.current) return
    hydrated.current = true
    const fromUrl = (params.get('ids') ?? '').split(',').filter((s) => teaBySlug[s])
    if (fromUrl.length && fromUrl.join(',') !== slugs.join(',')) replace(fromUrl)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the URL in step so the view stays shareable as you add and remove.
  useEffect(() => {
    if (!hydrated.current) return
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (slugs.join(',') === (next.get('ids') ?? '')) return next
        if (slugs.length) next.set('ids', slugs.join(','))
        else next.delete('ids')
        return next
      },
      { replace: true },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slugs])

  const selected = slugs.map((s) => teaBySlug[s]).filter(Boolean)
  useDocumentTitle(
    selected.length ? `Compare: ${selected.map((t) => t.name).join(' vs ')}` : 'Compare teas',
  )

  const focusPicker = () => pickerRef.current?.focus()

  return (
    <div className="py-8">
      <header className="max-w-2xl">
        <h1 className="text-4xl">Compare teas</h1>
        <p className="mt-2 muted">
          Put up to {MAX_COMPARE} teas side by side — where they grow, how oxidised they are, what is in
          them and how to brew them. Add as many as you like from the search box; the rows where they
          disagree are highlighted.
        </p>
      </header>

      <div className="mt-6 max-w-2xl">
        <TeaPicker selected={slugs} onAdd={toggle} inputRef={pickerRef} autoFocus={selected.length === 0} />
      </div>

      {selected.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={clear}
            className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs transition hover:border-[var(--fg-soft)]"
          >
            Clear all
          </button>
          <Link to="/" className="text-xs underline underline-offset-4 muted">
            browse the atlas instead
          </Link>
        </div>
      )}

      {selected.length === 0 ? (
        <section className="mt-8">
          <h2 className="text-sm font-semibold tracking-[0.16em] uppercase muted">Or start with one of these</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => replace(preset.slugs)}
                className="surface group rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex -space-x-3">
                  {preset.slugs.map((slug) => {
                    const tea = teaBySlug[slug]
                    return tea ? (
                      <TeaImage
                        key={slug}
                        tea={tea}
                        className="h-12 w-12 rounded-full ring-2 ring-[var(--card)]"
                      />
                    ) : null
                  })}
                </div>
                <h3 className="mt-3 text-lg">{preset.title}</h3>
                <p className="mt-1 text-sm muted">{preset.blurb}</p>
                <p className="mt-2 text-xs muted">
                  {preset.slugs.map((s) => teaBySlug[s]?.name).filter(Boolean).join(' · ')}
                </p>
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm muted">
            Every card in the{' '}
            <Link to="/" className="underline underline-offset-4">
              atlas
            </Link>{' '}
            also has a “＋ compare” button, and it holds up to {MAX_COMPARE} teas at once — all {teas.length}{' '}
            are searchable above.
          </p>
        </section>
      ) : (
        <div className="mt-8">
          <CompareTable teas={selected} onRemove={remove} onFocusPicker={focusPicker} />
        </div>
      )}
    </div>
  )
}
