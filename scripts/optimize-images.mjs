#!/usr/bin/env node
/**
 * Turns the full-size Commons downloads in assets-src/images/ into the small
 * variants the app actually serves, in public/images/.
 *
 *   node scripts/optimize-images.mjs           # only what is missing or stale
 *   node scripts/optimize-images.mjs --force   # redo everything
 *   node scripts/optimize-images.mjs matcha    # only these slugs
 *
 * Commons hands back ~1900 px originals of up to 1.2 MB each; a card renders
 * one at about 300 CSS px. Serving the original meant ~21 MB to scroll the
 * atlas. Each original becomes 600 px and 1200 px in both JPEG and WebP, and
 * the widths are recorded in src/data/imageCredits.json so TeaImage can build
 * a srcset — the browser then picks a file that fits the slot and the DPR.
 *
 * The originals stay out of public/ on purpose: nothing references them at
 * runtime, so shipping them would put 21 MB of dead weight in every deploy.
 *
 * Resizing uses `sharp` when it is installed and macOS's built-in `sips`
 * otherwise; WebP needs `cwebp` (brew install webp) and is skipped, with a
 * warning, when it is missing — JPEG alone still works everywhere.
 */
import { mkdir, readFile, writeFile, readdir, stat } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const run = promisify(execFile)

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const SRC_DIR = path.join(ROOT, 'assets-src', 'images')
export const OUT_DIR = path.join(ROOT, 'public', 'images')
const CREDITS_JSON = path.join(ROOT, 'src', 'data', 'imageCredits.json')

/** Card slots top out near 300 CSS px, the detail hero near 640; ×2 for DPR. */
export const WIDTHS = [600, 1200]
// WebP carries the real srcset. The JPEG tier exists only for browsers without
// WebP support, which is now a rounding error, so it gets one width instead of
// two — a second JPEG tier was 8 MB of build output nobody would ever fetch.
const JPEG_FALLBACK_WIDTHS = [600]
// The JPEG tier only exists for browsers without WebP, which is now a rounding
// error — keep it honest but cheap.
const JPEG_QUALITY = 55
const WEBP_QUALITY = 76

const args = process.argv.slice(2)
const FORCE = args.includes('--force')
const only = args.filter((a) => !a.startsWith('--'))

async function has(cmd) {
  try {
    await run('which', [cmd])
    return true
  } catch {
    return false
  }
}

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0)

/** Pick a resizer once, so we are not probing for binaries 180 times. */
async function makeResizer() {
  let sharp = null
  try {
    ;({ default: sharp } = await import('sharp'))
  } catch {
    /* optional — sips covers macOS without a dependency */
  }
  if (sharp) {
    return {
      name: 'sharp',
      jpeg: (src, dest, width) =>
        sharp(src).resize({ width, withoutEnlargement: true }).jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toFile(dest),
      webp: (src, dest, width) =>
        sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: WEBP_QUALITY }).toFile(dest),
    }
  }

  const sips = await has('sips')
  const cwebp = await has('cwebp')
  if (!sips) return null
  return {
    name: cwebp ? 'sips + cwebp' : 'sips',
    jpeg: async (src, dest, width) => {
      // -Z fits the image inside a square of this size, preserving aspect, and
      // never enlarges — which is what we want for the odd portrait original.
      await run('sips', ['-Z', String(width), '-s', 'format', 'jpeg', '-s', 'formatOptions', String(JPEG_QUALITY), src, '--out', dest])
    },
    webp: cwebp
      ? (src, dest, width) => run('cwebp', ['-quiet', '-q', String(WEBP_QUALITY), '-resize', String(width), '0', src, '-o', dest])
      : null,
  }
}

const fmtMB = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

export async function optimize({ slugs = [], force = false, quiet = false } = {}) {
  const resizer = await makeResizer()
  if (!resizer) {
    console.error(
      '✗ No resizer available. Install one of:\n' +
        '    npm i -D sharp        (any platform)\n' +
        '    (macOS ships `sips`, which needs no install)\n' +
        '  Skipping image optimisation — public/images keeps whatever is already there.',
    )
    return { skipped: true }
  }
  if (!resizer.webp && !quiet) {
    console.warn('! cwebp not found (brew install webp) — writing JPEG variants only.')
  }

  await mkdir(OUT_DIR, { recursive: true })
  await mkdir(SRC_DIR, { recursive: true })

  const originals = (await readdir(SRC_DIR).catch(() => []))
    .filter((f) => /\.jpe?g$/i.test(f))
    .filter((f) => !slugs.length || slugs.includes(path.basename(f, path.extname(f))))
    .sort()

  if (!originals.length) {
    if (!quiet) console.log('No originals in assets-src/images — run `npm run images` first.')
    return { written: 0 }
  }

  let credits = {}
  try {
    credits = JSON.parse(await readFile(CREDITS_JSON, 'utf8'))
  } catch {
    /* the app tolerates a missing credits file; so do we */
  }

  let written = 0
  let srcBytes = 0
  let outBytes = 0

  for (const file of originals) {
    const slug = path.basename(file, path.extname(file))
    const src = path.join(SRC_DIR, file)
    const srcTime = await mtime(src)
    srcBytes += (await stat(src)).size

    // Without WebP the JPEG tier has to carry the srcset on its own.
    const jpegWidths = resizer.webp ? JPEG_FALLBACK_WIDTHS : WIDTHS
    const webpWidths = resizer.webp ? WIDTHS : []

    const targets = [
      ...jpegWidths.map((width) => ({ width, dest: path.join(OUT_DIR, `${slug}-${width}.jpg`), make: resizer.jpeg })),
      ...webpWidths.map((width) => ({ width, dest: path.join(OUT_DIR, `${slug}-${width}.webp`), make: resizer.webp })),
    ]

    for (const { width, dest, make } of targets) {
      // Rebuild only when the original is newer than what we produced from it.
      if (!force && (await mtime(dest)) > srcTime) {
        outBytes += (await stat(dest)).size
        continue
      }
      await make(src, dest, width)
      outBytes += (await stat(dest)).size
      written++
    }

    if (credits[slug]) {
      credits[slug].jpg = jpegWidths
      credits[slug].webp = webpWidths.length ? webpWidths : null
      delete credits[slug].widths // shape used by an earlier revision
    }
    if (!quiet) {
      console.log(`✓ ${slug.padEnd(26)} jpg ${jpegWidths.join(',')} · webp ${webpWidths.join(',') || '—'}`)
    }
  }

  await writeFile(CREDITS_JSON, JSON.stringify(credits, null, 2) + '\n')

  if (!quiet) {
    console.log(
      `\n${resizer.name}: ${written} file(s) written. ` +
        `Originals ${fmtMB(srcBytes)} → shipped ${fmtMB(outBytes)}.`,
    )
  }
  return { written, srcBytes, outBytes }
}

// Only run when invoked directly, so fetch-images.mjs can import optimize().
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  optimize({ slugs: only, force: FORCE }).catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
