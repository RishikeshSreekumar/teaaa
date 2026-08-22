import { useState } from 'react'
import { cToF, formatTime, mix } from './ui.jsx'
import { categoryColor } from '../data/categories.js'

function Stat({ label, value, sub }) {
  return (
    <div className="surface rounded-2xl px-4 py-3 text-center">
      <p className="text-xs tracking-wider uppercase muted">{label}</p>
      <p className="mt-1 text-2xl leading-none font-[family-name:var(--font-display)]">{value}</p>
      {sub && <p className="mt-1 text-xs muted">{sub}</p>}
    </div>
  )
}

export default function BrewingGuide({ tea }) {
  const { western, gongfu, vessel, note } = tea.brewing
  const [style, setStyle] = useState('western')
  const [unit, setUnit] = useState('C')
  const b = style === 'gongfu' && gongfu ? gongfu : western
  const color = categoryColor(tea.category)

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-full border border-[var(--line)] p-0.5">
          {['western', 'gongfu'].map((s) => (
            <button
              key={s}
              type="button"
              disabled={s === 'gongfu' && !gongfu}
              onClick={() => setStyle(s)}
              className="rounded-full px-3 py-1 text-xs capitalize transition disabled:cursor-not-allowed disabled:opacity-35"
              style={style === s ? { background: color, color: '#fff' } : undefined}
            >
              {s === 'western' ? 'Western pot' : 'Gongfu'}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setUnit((u) => (u === 'C' ? 'F' : 'C'))}
          className="rounded-full border border-[var(--line)] px-3 py-1 text-xs"
        >
          °{unit}
        </button>
        {!gongfu && <span className="text-xs muted">No gongfu method for this one.</span>}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat
          label="Water"
          value={unit === 'C' ? `${b.tempC}°C` : `${cToF(b.tempC)}°F`}
          sub={b.tempC >= 99 ? 'full boil' : 'below boiling'}
        />
        <Stat label="Steep" value={formatTime(b.timeSec)} sub={style === 'gongfu' ? 'first infusion' : null} />
        <Stat
          label="Leaf"
          value={`${b.gPer100ml} g`}
          sub={`per 100 ml · ${(b.gPer100ml * 2.4).toFixed(1)} g per mug`}
        />
        <Stat
          label="Re-steeps"
          value={b.resteeps === 0 ? '—' : `${b.resteeps}×`}
          sub={b.resteeps === 0 ? 'one and done' : 'add time each round'}
        />
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="surface rounded-2xl p-4">
          <dt className="text-xs tracking-wider uppercase muted">Vessel</dt>
          <dd className="mt-1 text-sm">{vessel}</dd>
        </div>
        <div className="rounded-2xl p-4" style={{ background: mix(color, 10), border: `1px solid ${mix(color, 30)}` }}>
          <dt className="text-xs tracking-wider uppercase muted">Get it right</dt>
          <dd className="mt-1 text-sm">{note}</dd>
        </div>
      </dl>
    </div>
  )
}
