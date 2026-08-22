import { Link } from 'react-router-dom'
import credits from '../data/imageCredits.json'
import { teas } from '../data/teas/index.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function CreditsPage() {
  useDocumentTitle(
    'Credits & sources',
    'Photographer, licence and source for every image in the Tea Atlas.',
  )

  const entries = teas.filter((t) => credits[t.slug])
  const missing = teas.filter((t) => !credits[t.slug])

  return (
    <div className="py-8">
      <h1 className="text-4xl">Credits & sources</h1>
      <p className="mt-3 max-w-2xl muted">
        Every photograph is downloaded from Wikimedia Commons under a public-domain or Creative Commons
        licence that permits reuse; nothing under a non-commercial or no-derivatives licence is accepted.
        Run <code className="rounded bg-[var(--bg-2)] px-1">npm run images</code> to refresh them — the
        script also writes <code className="rounded bg-[var(--bg-2)] px-1">public/images/CREDITS.md</code>.
      </p>

      <table className="mt-8 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--line)]">
            <th className="py-2 font-semibold">Tea</th>
            <th className="py-2 font-semibold">Photographer</th>
            <th className="py-2 font-semibold">Licence</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((tea) => {
            const c = credits[tea.slug]
            return (
              <tr key={tea.slug} className="border-b border-[var(--line)]">
                <td className="py-2 pr-4">
                  <Link to={`/tea/${tea.slug}`} className="hover:underline underline-offset-4">
                    {tea.name}
                  </Link>
                </td>
                <td className="py-2 pr-4 muted">
                  <a href={c.sourcePage} target="_blank" rel="noreferrer" className="hover:underline">
                    {c.artist.length > 80 ? `${c.artist.slice(0, 80)}…` : c.artist}
                  </a>
                </td>
                <td className="py-2 muted">
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="hover:underline">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {missing.length > 0 && (
        <p className="mt-6 text-sm muted">
          Awaiting a photo ({missing.length}): {missing.map((t) => t.name).join(', ')}. These show a
          tinted placeholder until <code className="rounded bg-[var(--bg-2)] px-1">npm run images</code>{' '}
          finds one.
        </p>
      )}

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl">About the content</h2>
        <p className="mt-3 text-sm muted">
          Cultivation, processing and brewing details are compiled from standard tea references and
          producer practice; ranges are typical rather than absolute, and any given garden will differ.
          Caffeine figures are per 240 ml cup brewed as described, and vary widely with leaf quantity,
          water temperature and steep time. Compound and health notes describe what a substance has been
          studied for — they are general information, not medical advice.
        </p>
      </section>
    </div>
  )
}
