import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { teas } from '../data/teas/index.js'
import { filterTeas } from '../lib/search.js'
import TeaImage from './TeaImage.jsx'
import { CategoryChip, Highlight } from './ui.jsx'
import { MAX_COMPARE } from '../hooks/useCompare.jsx'

const VISIBLE = 30

/**
 * The way teas get into a comparison. Always visible on the compare page —
 * relying on the "+ compare" button over on the cards left people thinking
 * only one tea could be picked at a time.
 *
 * Wired as a real ARIA combobox: this is the primary entry point, and driving
 * it from the keyboard has to work without a mouse to fall back on.
 */
export default function TeaPicker({ selected, onAdd, autoFocus = false, inputRef }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const blurTimer = useRef(null)
  const listRef = useRef(null)
  const listId = useId()
  const optionId = (i) => `${listId}-option-${i}`

  const results = useMemo(
    () => filterTeas(teas, { q }).filter((t) => !selected.includes(t.slug)).slice(0, VISIBLE),
    [q, selected],
  )

  // A new query means a new list; keeping the old index points at a different tea.
  useEffect(() => setActive(0), [q, selected.length])

  // Keep the highlighted option in view when arrowing past the fold.
  useEffect(() => {
    if (!open) return
    listRef.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open])

  useEffect(() => () => clearTimeout(blurTimer.current), [])

  const full = selected.length >= MAX_COMPARE

  function add(slug) {
    onAdd(slug)
    setQ('')
    setOpen(false)
    setActive(0)
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) {
        setOpen(true)
        return
      }
      if (!results.length) return
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((i) => (i + step + results.length) % results.length)
      return
    }
    if (e.key === 'Home' && open) {
      e.preventDefault()
      setActive(0)
      return
    }
    if (e.key === 'End' && open) {
      e.preventDefault()
      setActive(Math.max(0, results.length - 1))
      return
    }
    if (e.key === 'Enter') {
      const pick = results[open ? active : 0]
      if (pick) {
        e.preventDefault()
        add(pick.slug)
      }
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <label className="relative block">
        <span className="sr-only">Search teas to compare</span>
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-lg opacity-50">
          ＋
        </span>
        <input
          type="text"
          ref={inputRef}
          value={q}
          autoFocus={autoFocus}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? optionId(active) : undefined}
          autoComplete="off"
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            // Let a click on a result land before the list disappears.
            blurTimer.current = setTimeout(() => setOpen(false), 150)
          }}
          onKeyDown={onKeyDown}
          placeholder={`Add a tea to compare — search ${teas.length} teas by name, origin or flavour`}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] py-3 pr-4 pl-10 text-sm outline-none focus:border-[var(--fg-soft)]"
        />
      </label>

      <ul
        id={listId}
        ref={listRef}
        role="listbox"
        aria-label="Matching teas"
        hidden={!open}
        className="surface absolute inset-x-0 top-full z-40 mt-2 max-h-80 overflow-y-auto rounded-xl p-1 shadow-xl shadow-black/20"
      >
        {results.length === 0 && (
          <li className="px-3 py-4 text-sm muted">
            {q ? `Nothing matches “${q}”.` : 'Every tea is already in the comparison.'}
          </li>
        )}
        {results.map((tea, i) => (
          <li
            key={tea.slug}
            id={optionId(i)}
            role="option"
            aria-selected={i === active}
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => setActive(i)}
            onClick={() => add(tea.slug)}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-left transition ${
              i === active ? 'bg-[var(--bg-2)]' : ''
            }`}
          >
            <TeaImage tea={tea} className="h-10 w-10 shrink-0 rounded-lg" sizes="40px" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm">
                <Highlight text={tea.name} query={q} />
              </span>
              <span className="block truncate text-xs muted">
                {tea.origin.region}
                {tea.origin.country !== 'Blend' && `, ${tea.origin.country}`}
              </span>
            </span>
            <CategoryChip id={tea.category} />
          </li>
        ))}
      </ul>

      {/* Announced on change, so a screen reader hears the list shrink as you type. */}
      <p aria-live="polite" className="sr-only">
        {open ? `${results.length} ${results.length === 1 ? 'tea' : 'teas'} available` : ''}
      </p>

      <p className="mt-2 text-xs muted">
        {selected.length} of {MAX_COMPARE} slots used
        {full && ' — adding another replaces the one you picked first'}
      </p>
    </div>
  )
}
