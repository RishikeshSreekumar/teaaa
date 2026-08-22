import { categoryColor } from '../data/categories.js'

/**
 * Benefits are written as "what the compound is and what it's been studied for",
 * never as a health claim — several entries are deliberately cautions.
 */
export default function BenefitList({ tea }) {
  const color = categoryColor(tea.category)

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-3">
        {tea.benefits.map((b) => (
          <li key={b.title} className="surface rounded-2xl p-4">
            <div className="mb-2 h-1 w-8 rounded-full" style={{ background: color }} />
            <h3 className="text-base font-semibold">{b.title}</h3>
            {b.compound && b.compound !== '—' && (
              <p className="mt-0.5 text-xs tracking-wide uppercase muted">{b.compound}</p>
            )}
            <p className="mt-2 text-sm muted">{b.detail}</p>
          </li>
        ))}
      </ul>

      {tea.compounds?.length > 0 && (
        <p className="mt-4 text-sm muted">
          <span className="font-semibold text-[var(--fg)]">Key compounds: </span>
          {tea.compounds.join(' · ')}
        </p>
      )}

      <p className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg-2)] p-3 text-xs muted">
        General information only, not medical advice. Effects described are what the compounds have been
        studied for — usually in small trials, animal models or cell cultures — not outcomes you should
        expect from a cup of tea. Caffeine, tannins and some herbs interact with medications and with
        pregnancy; ask a clinician if that applies to you.
      </p>
    </>
  )
}
