import { useState } from 'react'
import { Link } from 'react-router-dom'
import TeaImage from './TeaImage.jsx'
import {
  CaffeineMeter,
  CategoryChip,
  FlavorTags,
  formatElevation,
  formatTime,
  mix,
} from './ui.jsx'
import { categoryColor, categoryLabel } from '../data/categories.js'
import { MAX_COMPARE } from '../hooks/useCompare.jsx'

/**
 * Rows are grouped the way the detail page is, so the comparison reads as the
 * same story told side by side. `key` reduces a tea to a string so we can tell
 * which rows actually differ and let people filter down to just those.
 */
const SECTIONS = [
  {
    title: 'Where it comes from',
    rows: [
      { label: 'Family', key: (t) => categoryLabel(t.category), render: (t) => <CategoryChip id={t.category} /> },
      {
        label: 'Origin',
        key: (t) => `${t.origin.region}|${t.origin.country}`,
        render: (t) => (
          <>
            <div>{t.origin.region}</div>
            <div className="text-xs muted">{t.origin.country}</div>
          </>
        ),
      },
      {
        label: 'Elevation',
        key: (t) => String(t.cultivation.elevationM),
        render: (t) => formatElevation(t.cultivation.elevationM) ?? '—',
      },
      { label: 'Harvest', key: (t) => t.cultivation.harvest, render: (t) => t.cultivation.harvest },
      { label: 'Plucking', key: (t) => t.cultivation.plucking, render: (t) => t.cultivation.plucking },
    ],
  },
  {
    title: 'In the cup',
    rows: [
      {
        label: 'Oxidation',
        key: (t) => String(t.oxidationPct),
        render: (t) => (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--bg-2)] ring-1 ring-[var(--line)]">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.max(3, t.oxidationPct)}%`, background: categoryColor(t.category) }}
              />
            </div>
            <span className="text-xs">{t.oxidationPct}%</span>
          </div>
        ),
      },
      {
        label: 'Caffeine',
        key: (t) => t.caffeineMgPer240ml.join('-'),
        render: (t) => <CaffeineMeter range={t.caffeineMgPer240ml} />,
      },
      {
        label: 'Liquor',
        key: (t) => t.liquor,
        render: (t) => (
          <span className="flex items-center gap-2">
            <span
              className="h-5 w-8 rounded ring-1 ring-[var(--line)]"
              style={{ background: t.liquor }}
            />
          </span>
        ),
      },
      { label: 'Flavour', key: (t) => t.flavor.join(','), render: (t) => <FlavorTags flavor={t.flavor} limit={5} /> },
      { label: 'Aroma', key: (t) => t.aroma, render: (t) => t.aroma },
    ],
  },
  {
    title: 'What it does',
    rows: [
      {
        label: 'Key compounds',
        key: (t) => t.compounds.join(','),
        render: (t) => t.compounds.join(' · '),
      },
      {
        label: 'Studied for',
        key: (t) => t.benefits.map((b) => b.title).join(','),
        render: (t) => (
          <ul className="space-y-1">
            {t.benefits.map((b) => (
              <li key={b.title}>{b.title}</li>
            ))}
          </ul>
        ),
      },
    ],
  },
  {
    title: 'How to brew it',
    rows: [
      { label: 'Water', key: (t) => String(t.brewing.western.tempC), render: (t) => `${t.brewing.western.tempC} °C` },
      { label: 'Steep', key: (t) => String(t.brewing.western.timeSec), render: (t) => formatTime(t.brewing.western.timeSec) },
      {
        label: 'Leaf',
        key: (t) => String(t.brewing.western.gPer100ml),
        render: (t) => `${t.brewing.western.gPer100ml} g / 100 ml`,
      },
      {
        label: 'Re-steeps',
        key: (t) => String(t.brewing.western.resteeps),
        render: (t) => (t.brewing.western.resteeps === 0 ? '—' : `${t.brewing.western.resteeps}×`),
      },
      { label: 'Vessel', key: (t) => t.brewing.vessel, render: (t) => t.brewing.vessel },
      { label: 'Watch out for', key: (t) => t.brewing.note, render: (t) => t.brewing.note },
    ],
  },
]

function ColumnHead({ tea, onRemove }) {
  return (
    <th className="p-3 align-top font-normal">
      <div className="flex flex-col gap-2">
        <Link to={`/tea/${tea.slug}`} className="block">
          <TeaImage tea={tea} className="aspect-[4/3] w-full rounded-xl" />
        </Link>
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/tea/${tea.slug}`}
            className="font-[family-name:var(--font-display)] text-base leading-tight hover:underline underline-offset-4"
          >
            {tea.name}
          </Link>
          <button
            type="button"
            onClick={() => onRemove(tea.slug)}
            aria-label={`Remove ${tea.name} from the comparison`}
            title={`Remove ${tea.name}`}
            className="shrink-0 rounded-full border border-[var(--line)] px-1.5 text-xs muted transition hover:border-[var(--fg-soft)] hover:text-[var(--fg)]"
          >
            ✕
          </button>
        </div>
      </div>
    </th>
  )
}

function EmptySlot({ onFocusPicker }) {
  return (
    <th className="p-3 align-top font-normal">
      <button
        type="button"
        onClick={onFocusPicker}
        className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[var(--line)] text-sm muted transition hover:border-[var(--fg-soft)] hover:text-[var(--fg)]"
      >
        <span className="text-2xl leading-none">＋</span>
        Add a tea
      </button>
    </th>
  )
}

export default function CompareTable({ teas, onRemove, onFocusPicker }) {
  const [diffsOnly, setDiffsOnly] = useState(false)
  const slots = Math.min(MAX_COMPARE, Math.max(teas.length + 1, 2))
  const emptySlots = Math.max(0, slots - teas.length)
  const colWidth = `${82 / slots}%`

  const sections = SECTIONS.map((section) => ({
    ...section,
    rows: section.rows
      .map((row) => ({ ...row, differs: new Set(teas.map(row.key)).size > 1 }))
      .filter((row) => !diffsOnly || row.differs),
  })).filter((section) => section.rows.length > 0)

  const differingCount = SECTIONS.flatMap((s) => s.rows).filter(
    (r) => new Set(teas.map(r.key)).size > 1,
  ).length

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={diffsOnly}
            onChange={(e) => setDiffsOnly(e.target.checked)}
            className="h-4 w-4 accent-[var(--cat-green)]"
          />
          Show only rows that differ
        </label>
        <span className="text-xs muted">
          {teas.length < 2
            ? 'Add a second tea to see differences'
            : `${differingCount} of ${SECTIONS.flatMap((s) => s.rows).length} rows differ`}
        </span>
      </div>

      <div className="surface overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[680px] table-fixed border-collapse text-left">
          <colgroup>
            <col style={{ width: '9rem' }} />
            {Array.from({ length: slots }, (_, i) => (
              <col key={i} style={{ width: colWidth }} />
            ))}
          </colgroup>

          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-[var(--card)] p-3" />
              {teas.map((tea) => (
                <ColumnHead key={tea.slug} tea={tea} onRemove={onRemove} />
              ))}
              {Array.from({ length: emptySlots }, (_, i) => (
                <EmptySlot key={`slot-${i}`} onFocusPicker={onFocusPicker} />
              ))}
            </tr>
          </thead>

          {sections.map((section) => (
            <tbody key={section.title}>
              <tr>
                <th
                  colSpan={slots + 1}
                  scope="colgroup"
                  className="border-t border-[var(--line)] bg-[var(--bg-2)] px-3 py-2 text-left text-xs font-semibold tracking-[0.16em] uppercase muted"
                >
                  {section.title}
                </th>
              </tr>
              {section.rows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-t border-[var(--line)] bg-[var(--card)] p-3 align-top text-xs font-semibold tracking-wider uppercase muted"
                    style={
                      row.differs
                        ? { boxShadow: `inset 3px 0 0 0 ${mix('var(--cat-green)', 70)}` }
                        : undefined
                    }
                  >
                    {row.label}
                  </th>
                  {teas.map((tea) => (
                    <td
                      key={tea.slug}
                      className="border-t border-[var(--line)] p-3 align-top text-sm"
                      style={row.differs ? { background: mix('var(--cat-green)', 7) } : undefined}
                    >
                      {row.render(tea)}
                    </td>
                  ))}
                  {Array.from({ length: emptySlots }, (_, i) => (
                    <td key={`empty-${i}`} className="border-t border-[var(--line)] p-3" />
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <p className="mt-2 text-xs muted">
        Shaded rows are where these teas differ. Brewing figures are the western-pot method; each tea’s
        page also carries a gongfu schedule.
      </p>
    </div>
  )
}
