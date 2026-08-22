import { Link } from 'react-router-dom'
import { regionById } from '../data/regions.js'
import { Field, formatElevation } from './ui.jsx'

/** "Where it grows" — the cultivation half of a tea's story. */
export default function SourcingPanel({ tea }) {
  const c = tea.cultivation
  const region = tea.origin.regionId ? regionById[tea.origin.regionId] : null

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <dl>
          <Field
            label="Region"
            value={
              region ? (
                <Link to={`/map`} className="underline underline-offset-2">
                  {tea.origin.region}
                </Link>
              ) : (
                tea.origin.region
              )
            }
          />
          <Field label="Country" value={tea.origin.country} />
          <Field label="Elevation" value={formatElevation(c.elevationM)} />
          <Field label="Climate" value={c.climate} />
          <Field label="Soil" value={c.soil} />
        </dl>
      </div>
      <div>
        <dl>
          <Field label="Harvest" value={c.harvest} />
          <Field label="Plucking standard" value={c.plucking} />
        </dl>
        {region && (
          <p className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg-2)] p-3 text-sm muted">
            <span className="font-semibold text-[var(--fg)]">{region.name}. </span>
            {region.blurb}
          </p>
        )}
      </div>

      {c.notable && (
        <p className="md:col-span-2 rounded-xl border-l-4 p-4 text-sm" style={{ borderColor: 'var(--cat-green)', background: 'var(--bg-2)' }}>
          <span className="font-semibold">What makes it different: </span>
          {c.notable}
        </p>
      )}
    </div>
  )
}
