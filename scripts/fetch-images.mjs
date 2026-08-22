#!/usr/bin/env node
/**
 * Downloads a freely-licensed photo for every tea from Wikimedia Commons.
 *
 *   node scripts/fetch-images.mjs            # fill in what's missing
 *   node scripts/fetch-images.mjs --force    # re-fetch everything
 *   node scripts/fetch-images.mjs matcha     # only these slugs
 *
 * Writes assets-src/images/<slug>.jpg (the untouched original), then hands off
 * to scripts/optimize-images.mjs, which writes the downscaled JPEG/WebP variants
 * the app actually serves into public/images/. Also writes public/images/CREDITS.md
 * and src/data/imageCredits.json (imported by the app to render attribution).
 *
 * Only PD / CC0 / CC BY / CC BY-SA files are accepted — NC and ND are rejected,
 * because they would restrict what can be done with this app.
 */
import { mkdir, writeFile, readFile, access } from 'node:fs/promises'
import { createWriteStream } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { teas } from '../src/data/teas/index.js'
import { optimize } from './optimize-images.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// Full-size downloads live outside public/: nothing references them at runtime,
// and shipping ~21 MB of originals would bloat every build. Serving variants are
// written to public/images by scripts/optimize-images.mjs, which runs at the end.
const SRC_DIR = path.join(ROOT, 'assets-src', 'images')
const IMG_DIR = path.join(ROOT, 'public', 'images')
const CREDITS_JSON = path.join(ROOT, 'src', 'data', 'imageCredits.json')
const CREDITS_MD = path.join(IMG_DIR, 'CREDITS.md')
const API = 'https://commons.wikimedia.org/w/api.php'
// Wikimedia's API etiquette asks for a descriptive User-Agent with a contact
// route; requests without one get throttled far more aggressively.
const UA = 'TeaAtlas/1.0 (https://example.invalid/tea-atlas; educational tea reference) node-fetch'

const args = process.argv.slice(2)
const FORCE = args.includes('--force')
const only = args.filter((a) => !a.startsWith('--'))

const ALLOWED = /^(cc0|cc[ -]by([ -]sa)?([ -][\d.]+)?|public domain|pd(-|$)|no restrictions|gfdl|attribution\b|free art)/i
const FORBIDDEN = /(non-?commercial|-nc|noderiv|-nd|fair use|copyright)/i

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/**
 * Commons rate-limits anonymous clients hard and answers 429 with a plain-text
 * body, so every request goes through here: back off, honour Retry-After, retry.
 */
async function request(url, tries = 8) {
  let wait = 2000
  for (let attempt = 1; ; attempt++) {
    let res
    try {
      res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) })
    } catch (err) {
      if (attempt >= tries) throw err
      console.log(`    (${err.name}, retrying in ${Math.round(wait / 1000)}s)`)
      await sleep(wait)
      wait = Math.min(wait * 2, 60000)
      continue
    }
    if (res.ok) return res
    const retryable = res.status === 429 || res.status >= 500
    if (!retryable || attempt >= tries) throw new Error(`HTTP ${res.status}`)
    const after = Number(res.headers.get('retry-after'))
    const delay = Math.min(Number.isFinite(after) && after > 0 ? after * 1000 : wait, 60000)
    console.log(`    (${res.status}, waiting ${Math.round(delay / 1000)}s)`)
    await sleep(delay)
    wait = Math.min(wait * 2, 60000)
  }
}

async function api(params) {
  const url = new URL(API)
  url.search = new URLSearchParams({ format: 'json', formatversion: '2', ...params }).toString()
  const res = await request(url)
  return res.json()
}

function stripHtml(s = '') {
  return s
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function describe(page) {
  const info = page?.imageinfo?.[0]
  if (!info) return null
  const meta = info.extmetadata ?? {}
  return {
    title: page.title,
    url: info.thumburl ?? info.url,
    width: info.thumbwidth ?? info.width,
    artist: stripHtml(meta.Artist?.value) || 'Unknown',
    license: stripHtml(meta.LicenseShortName?.value) || 'Unknown',
    licenseUrl: stripHtml(meta.LicenseUrl?.value) || '',
    sourcePage: info.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
  }
}

/** Wikipedia hands back "Matcha_Scoop.jpg", Commons "File:Matcha Scoop.jpg". */
function normTitle(title) {
  return title.replace(/_/g, ' ').trim()
}

function licenseOk(license) {
  return ALLOWED.test(license) && !FORBIDDEN.test(license)
}

/** Resolve a pinned File: title. */
async function byTitle(title) {
  const data = await api({
    action: 'query',
    titles: title.startsWith('File:') ? title : `File:${title}`,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1400',
  })
  const page = data.query?.pages?.[0]
  if (!page || page.missing) return null
  return describe(page)
}

/**
 * Preferred fallback: ask English Wikipedia which image illustrates the article
 * about this tea, then look that file up on Commons for its licence.
 * Wikipedia's article-lead image is usually a far better match than a Commons
 * keyword search, and it is a different host — Commons throttles its search
 * endpoint aggressively for anonymous clients.
 */
async function viaWikipedia(query, used = new Set()) {
  const url = new URL('https://en.wikipedia.org/w/api.php')
  url.search = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    generator: 'search',
    gsrsearch: query,
    gsrlimit: '3',
    prop: 'pageimages',
    piprop: 'name',
  }).toString()

  const data = await (await request(url)).json()
  const pages = (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
  for (const page of pages) {
    const name = page.pageimage
    if (!name || !/\.(jpe?g|png)$/i.test(name)) continue
    if (used.has(normTitle(`File:${name}`))) continue // already illustrating another tea
    const info = await byTitle(`File:${name}`)
    if (info && licenseOk(info.license)) return info
  }
  return null
}

/** Last resort: search the Commons File: namespace directly. */
async function bySearch(query, used = new Set()) {
  const data = await api({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: query,
    gsrlimit: '12',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1400',
  })
  const pages = data.query?.pages ?? []
  // Keep search order, not the arbitrary page order the API returns.
  pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
  for (const page of pages) {
    if (!/\.(jpe?g|png)$/i.test(page.title)) continue
    if (used.has(normTitle(page.title))) continue
    const info = describe(page)
    if (info && licenseOk(info.license)) return info
  }
  return null
}

async function download(url, dest) {
  const res = await request(url)
  await pipeline(Readable.fromWeb(res.body), createWriteStream(dest))
}

const exists = (p) =>
  access(p).then(
    () => true,
    () => false,
  )

/**
 * The origin map's backdrop. This specific file is CC0 and drawn on a
 * 360 × 180 viewBox in plate carrée, so `x = lng + 180, y = 90 - lat`
 * lands a pin exactly where it belongs — see src/lib/projection.js.
 * Do not swap it for another map without checking the projection.
 */
async function fetchWorldMap() {
  const dest = path.join(IMG_DIR, 'world-equirect.svg')
  if (!FORCE && (await exists(dest))) return
  const info = await byTitle('File:BlankMap-Equirectangular.svg')
  if (!info) {
    console.warn('✗ world map: File:BlankMap-Equirectangular.svg not found')
    return
  }
  const res = await request(info.sourcePage.replace(/\/wiki\/File:/, '/wiki/Special:FilePath/'))
  // The source file paints every country mid-grey. Recolour it once here so the
  // map can be dropped in as a plain <img> and still look like the rest of the
  // atlas — no 1.4 MB inline SVG in the bundle, no CSS filter hacks.
  const svg = (await res.text()).replace(
    /\.country\s*\{[^}]*\}/,
    '.country { fill:#ddd0b6; fill-opacity:1; stroke:#c3b291; stroke-width:0.12; }',
  )
  await writeFile(dest, svg)
  console.log(`✓ world map               ${info.license.padEnd(14)} ${info.title}`)
}

async function main() {
  await mkdir(IMG_DIR, { recursive: true })
  await mkdir(SRC_DIR, { recursive: true })

  let credits = {}
  if (await exists(CREDITS_JSON)) {
    credits = JSON.parse(await readFile(CREDITS_JSON, 'utf8'))
  }

  const targets = only.length ? teas.filter((t) => only.includes(t.slug)) : teas
  // Wikipedia often illustrates related articles with the same photo; without
  // this, Matcha and Kabusecha end up sharing one picture.
  const used = new Set(
    Object.entries(credits)
      .filter(([slug]) => !targets.some((t) => t.slug === slug))
      .map(([, c]) => normTitle(c.title)),
  )
  const failures = []
  let fetched = 0
  let skipped = 0

  for (const tea of targets) {
    const dest = path.join(SRC_DIR, `${tea.slug}.jpg`)
    if (!FORCE && credits[tea.slug] && (await exists(dest))) {
      skipped++
      continue
    }

    try {
      let info = tea.image?.commonsFile ? await byTitle(tea.image.commonsFile) : null
      if (info && !licenseOk(info.license)) {
        console.warn(`  ! ${tea.slug}: pinned file license "${info.license}" rejected, searching instead`)
        info = null
      }
      const query = tea.image?.query ?? `${tea.name} tea`
      if (!info) info = await viaWikipedia(query, used)
      if (!info) info = await bySearch(query, used)

      if (!info) {
        failures.push(`${tea.slug} — nothing acceptable found`)
        console.warn(`✗ ${tea.slug}: no usable image`)
        continue
      }

      await download(info.url, dest)
      used.add(normTitle(info.title))
      credits[tea.slug] = {
        file: `images/${tea.slug}.jpg`,
        title: info.title,
        artist: info.artist,
        license: info.license,
        licenseUrl: info.licenseUrl,
        sourcePage: info.sourcePage,
      }
      // Persist after every success: a run that is interrupted mid-way (or
      // throttled into giving up) keeps everything it has already fetched.
      await writeFile(CREDITS_JSON, JSON.stringify(credits, null, 2) + '\n')
      fetched++
      console.log(`✓ ${tea.slug.padEnd(24)} ${info.license.padEnd(14)} ${info.title}`)
    } catch (err) {
      failures.push(`${tea.slug} — ${err.message}`)
      console.warn(`✗ ${tea.slug}: ${err.message}`)
    }

    await sleep(1500) // be polite to the API
  }

  await fetchWorldMap()

  await writeFile(CREDITS_JSON, JSON.stringify(credits, null, 2) + '\n')

  // Downscale whatever is new; this also stamps `widths`/`webp` onto the credits
  // entries, which is what TeaImage builds its srcset from.
  if (fetched > 0 || FORCE) {
    console.log('\nOptimising…')
    await optimize({ slugs: only, force: FORCE, quiet: true })
  }

  const md = [
    '# Image credits',
    '',
    'Every photo below comes from Wikimedia Commons under a public-domain or',
    'Creative Commons licence permitting reuse. Attribution is also rendered in the app.',
    '',
    '| Tea | Photographer | Licence | Source |',
    '| --- | --- | --- | --- |',
    ...Object.entries(credits)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(
        ([slug, c]) =>
          `| ${slug} | ${c.artist.replace(/\|/g, '/')} | ${c.license} | [${c.title}](${c.sourcePage}) |`,
      ),
    '',
  ].join('\n')
  await writeFile(CREDITS_MD, md)

  console.log(`\n${fetched} fetched, ${skipped} already present, ${failures.length} failed`)
  if (failures.length) {
    console.log('Failures:')
    for (const f of failures) console.log(`  - ${f}`)
    console.log('\nPin a better Commons file on the tea\'s `image.commonsFile` and re-run.')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
