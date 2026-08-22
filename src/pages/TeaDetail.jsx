import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import TeaImage, { ImageCredit } from '../components/TeaImage.jsx'
import SourcingPanel from '../components/SourcingPanel.jsx'
import BenefitList from '../components/BenefitList.jsx'
import BrewingGuide from '../components/BrewingGuide.jsx'
import { CaffeineMeter, CategoryChip, FlavorTags, OxidationMeter, Section } from '../components/ui.jsx'
import { teaBySlug, teasInCategory } from '../data/teas/index.js'
import { categoryColor, categoryLabel } from '../data/categories.js'
import { useCompare } from '../hooks/useCompare.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function Processing({ tea }) {
  const color = categoryColor(tea.category)
  return (
    <ol className="flex flex-wrap items-stretch gap-2">
      {tea.processing.map((step, i) => (
        <li key={step} className="surface flex min-w-[8rem] flex-1 items-start gap-2 rounded-xl p-3">
          <span
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white"
            style={{ background: color }}
          >
            {i + 1}
          </span>
          <span className="text-sm">{step}</span>
        </li>
      ))}
    </ol>
  )
}

export default function TeaDetail() {
  const { slug } = useParams()
  const tea = teaBySlug[slug]
  const { slugs, toggle, isFull } = useCompare()

  useDocumentTitle(tea?.name ?? 'Not found', tea?.summary)

  useEffect(() => {
    // 'instant' because the page-level `scroll-behavior: smooth` would
    // otherwise animate the whole way back up before the new tea appears.
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!tea) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl">No such tea</h1>
        <Link to="/" className="mt-4 inline-block underline underline-offset-4">
          Back to the atlas
        </Link>
      </div>
    )
  }

  const family = teasInCategory(tea.category)
  const idx = family.findIndex((t) => t.slug === tea.slug)
  const prev = family[(idx - 1 + family.length) % family.length]
  const next = family[(idx + 1) % family.length]
  const selected = slugs.includes(tea.slug)
  const color = categoryColor(tea.category)

  return (
    <article className="pb-10">
      <nav className="py-4 text-sm muted">
        <Link to="/" className="hover:underline underline-offset-4">
          Atlas
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/?category=${tea.category}`} className="hover:underline underline-offset-4">
          {categoryLabel(tea.category)}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--fg)]">{tea.name}</span>
      </nav>

      <header className="grid gap-6 lg:grid-cols-2">
        <div>
          <TeaImage tea={tea} eager className="aspect-[4/3] w-full rounded-2xl" />
          <ImageCredit slug={tea.slug} className="mt-2" />
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryChip id={tea.category} />
            {tea.isTisane && (
              <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs muted">
                not Camellia sinensis
              </span>
            )}
            {tea.isBlend && (
              <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs muted">
                flavoured blend
              </span>
            )}
          </div>

          <h1 className="mt-3 text-4xl md:text-5xl">{tea.name}</h1>
          {tea.nativeName && tea.nativeName !== '—' && (
            <p className="mt-1 text-xl muted">{tea.nativeName}</p>
          )}
          <p className="mt-4 text-lg">{tea.summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="flex items-center gap-2">
              <span className="muted">Caffeine</span>
              <CaffeineMeter range={tea.caffeineMgPer240ml} />
            </span>
            <span className="flex items-center gap-2">
              <span className="muted">Cup</span>
              <span
                className="h-5 w-5 rounded-full ring-1 ring-[var(--line)]"
                style={{ background: tea.liquor }}
                title={`Liquor colour: ${tea.liquor}`}
              />
            </span>
            <span className="muted">
              {tea.origin.region}
              {tea.origin.country !== 'Blend' && `, ${tea.origin.country}`}
            </span>
          </div>

          <div className="mt-5 max-w-md">
            <OxidationMeter pct={tea.oxidationPct} color={color} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => toggle(tea.slug)}
              title={
                isFull && !selected
                  ? 'The comparison is full — your first pick will drop off'
                  : 'Compare this tea with others'
              }
              className={`rounded-full px-4 py-2 text-sm transition ${
                selected ? 'bg-[var(--fg)] text-[var(--bg)]' : 'border border-[var(--line)]'
              }`}
            >
              {selected ? '✓ in comparison' : '+ add to compare'}
            </button>
            <Link
              to={`/?category=${tea.category}`}
              className="rounded-full border border-[var(--line)] px-4 py-2 text-sm"
            >
              More {categoryLabel(tea.category).toLowerCase()} teas
            </Link>
          </div>
        </div>
      </header>

      <div className="mt-14 space-y-14">
        <Section kicker="Sourcing" title="Where it grows">
          <SourcingPanel tea={tea} />
        </Section>

        <Section kicker="Craft" title="How it is made">
          <Processing tea={tea} />
        </Section>

        <Section kicker="In the cup" title="What it tastes like">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="surface rounded-2xl p-4">
              <p className="text-xs tracking-wider uppercase muted">Liquor</p>
              <div
                className="mt-2 h-16 w-full rounded-xl ring-1 ring-[var(--line)]"
                style={{ background: tea.liquor }}
              />
            </div>
            <div className="surface rounded-2xl p-4">
              <p className="text-xs tracking-wider uppercase muted">Flavour</p>
              <FlavorTags flavor={tea.flavor} limit={8} className="mt-2" />
            </div>
            <div className="surface rounded-2xl p-4">
              <p className="text-xs tracking-wider uppercase muted">Aroma</p>
              <p className="mt-2 text-sm">{tea.aroma}</p>
            </div>
          </div>
        </Section>

        <Section kicker="Chemistry" title="What it does">
          <BenefitList tea={tea} />
        </Section>

        <Section kicker="Method" title="How to brew it">
          <BrewingGuide tea={tea} />
        </Section>

        <Section kicker="Background" title="Where it comes from">
          <p className="max-w-3xl text-base leading-relaxed">{tea.history}</p>
        </Section>
      </div>

      <nav className="mt-14 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm">
        <Link to={`/tea/${prev.slug}`} className="hover:underline underline-offset-4">
          ← {prev.name}
        </Link>
        <span className="muted">{categoryLabel(tea.category)}</span>
        <Link to={`/tea/${next.slug}`} className="text-right hover:underline underline-offset-4">
          {next.name} →
        </Link>
      </nav>
    </article>
  )
}
