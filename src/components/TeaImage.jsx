import { useState } from 'react'
import credits from '../data/imageCredits.json'
import { categoryColor } from '../data/categories.js'
import { mix } from './ui.jsx'

const BASE = import.meta.env.BASE_URL

export function creditFor(slug) {
  return credits[slug] ?? null
}

/**
 * Commons originals are ~1900 px wide and up to 1.2 MB; a card renders them at
 * about 300 CSS px. `npm run images` writes downscaled siblings next to each
 * original (see scripts/optimize-images.mjs) and records their widths here, so
 * the browser can pick one that fits instead of the full-size file.
 */
function sources(credit) {
  const stem = credit.file.replace(/\.[a-z]+$/i, '')
  const jpg = Array.isArray(credit.jpg) ? credit.jpg : []
  const webp = Array.isArray(credit.webp) ? credit.webp : []
  if (!jpg.length) return { src: `${BASE}${credit.file}`, jpeg: null, webp: null }

  const setFor = (widths, ext) => widths.map((w) => `${BASE}${stem}-${w}.${ext} ${w}w`).join(', ')
  return {
    src: `${BASE}${stem}-${jpg[jpg.length - 1]}.jpg`,
    // One JPEG width needs no srcset — `src` already says which file it is.
    jpeg: jpg.length > 1 ? setFor(jpg, 'jpg') : null,
    webp: webp.length ? setFor(webp, 'webp') : null,
  }
}

/**
 * Photo for a tea, with a category-tinted gradient behind it so the layout
 * never collapses — and never shows a broken image — when a photo is missing.
 */
export default function TeaImage({
  tea,
  className = '',
  imgClassName = '',
  eager = false,
  sizes = '100vw',
}) {
  const credit = creditFor(tea.slug)
  const [failed, setFailed] = useState(false)
  const color = categoryColor(tea.category)
  const show = credit && !failed
  const src = show ? sources(credit) : null

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(140deg, ${mix(color, 25)}, ${mix(color, 70)})` }}
    >
      {!show && (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute inset-0 m-auto h-1/2 w-1/2 opacity-40"
          style={{ color }}
        >
          <path
            fill="currentColor"
            d="M78 14C46 14 22 30 22 58c0 10 4 19 11 25 2-24 14-40 33-50-15 12-24 28-27 52 4 2 9 3 14 3 26 0 33-26 33-48 0-10-3-19-8-26Z"
          />
        </svg>
      )}
      {show && (
        <picture>
          {src.webp && <source type="image/webp" srcSet={src.webp} sizes={sizes} />}
          {src.jpeg && <source type="image/jpeg" srcSet={src.jpeg} sizes={sizes} />}
          <img
            src={src.src}
            alt={`${tea.name} — ${tea.summary}`}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        </picture>
      )}
    </div>
  )
}

/** Attribution line. Required by the CC licences the photos are used under. */
export function ImageCredit({ slug, className = '' }) {
  const credit = creditFor(slug)
  if (!credit) return null
  return (
    <p className={`text-xs muted ${className}`}>
      Photo:{' '}
      <a className="underline underline-offset-2 hover:no-underline" href={credit.sourcePage} target="_blank" rel="noreferrer">
        {credit.artist}
      </a>{' '}
      / Wikimedia Commons ·{' '}
      {credit.licenseUrl ? (
        <a className="underline underline-offset-2 hover:no-underline" href={credit.licenseUrl} target="_blank" rel="noreferrer">
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
    </p>
  )
}
