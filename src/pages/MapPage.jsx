import OriginMap from '../components/OriginMap.jsx'
import { regions } from '../data/regions.js'
import { teas } from '../data/teas/index.js'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function MapPage() {
  useDocumentTitle(
    'Origins',
    'Every growing region in the atlas, pinned on a world map — altitude, soil and climate, region by region.',
  )

  const byCountry = regions.reduce((acc, r) => {
    const list = teas.filter((t) => t.origin.regionId === r.id)
    if (!list.length) return acc
    ;(acc[r.country] ??= []).push({ region: r, teas: list })
    return acc
  }, {})

  return (
    <div className="py-8">
      <h1 className="text-4xl">Origins</h1>
      <p className="mt-3 max-w-2xl text-lg muted">
        Tea needs acidic soil, over a metre of rain and no hard frost — which puts almost all of it in a
        band from about 32°N to 32°S. Within that band, altitude, fog and soil do the work that makes one
        region taste unlike the next.
      </p>

      <div className="mt-8">
        <OriginMap />
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(byCountry)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([country, entries]) => (
            <section key={country}>
              <h2 className="border-b border-[var(--line)] pb-2 text-xl">{country}</h2>
              <ul className="mt-3 space-y-4">
                {entries.map(({ region, teas: list }) => (
                  <li key={region.id}>
                    <Link
                      to={`/?region=${region.id}`}
                      className="font-semibold hover:underline underline-offset-4"
                    >
                      {region.name}
                    </Link>
                    <p className="mt-1 text-sm muted">{region.blurb}</p>
                    <p className="mt-1 text-xs muted">
                      {list.map((t, i) => (
                        <span key={t.slug}>
                          {i > 0 && ' · '}
                          <Link to={`/tea/${t.slug}`} className="hover:underline underline-offset-2">
                            {t.name}
                          </Link>
                        </span>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </div>
  )
}
