#!/usr/bin/env node
/**
 * Builds every favicon in public/ from the single mark in
 * assets-src/favicon/mark.svg.
 *
 *   node scripts/make-favicons.mjs
 *
 * The outputs are committed, so this only runs when the mark changes — the
 * build itself needs no image tooling. Rasterising does: `rsvg-convert`
 * (brew install librsvg). Without it the SVG favicon and the manifest are
 * still written and the PNG/ICO steps are skipped with a warning, which
 * degrades to a tab icon everywhere except very old browsers.
 *
 * Three shapes come out of one drawing:
 *   - tab icons keep the mark edge to edge on a paper ground, because 16 px
 *     leaves no room to spend on margin;
 *   - the Apple touch icon and the maskable PWA icons inset it, since iOS
 *     rounds the corners and Android may crop to a circle — anything inside
 *     the safe zone (80% of the width) survives that crop.
 */
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const run = promisify(execFile)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'assets-src', 'favicon', 'mark.svg')
const outDir = path.join(root, 'public')
const tmpDir = path.join(root, 'assets-src', 'favicon', '.tmp')

const PAPER = '#f7f3ea'

/** The mark's own drawing, lifted out of its <svg> wrapper. */
async function readMark() {
  const svg = await readFile(src, 'utf8')
  const body = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)
  if (!body) throw new Error(`no <svg> element in ${src}`)
  return body[1].trim()
}

/**
 * @param {string} mark
 * @param {object} [opts]
 * @param {number} [opts.inset]  fraction of the width kept clear on each side
 * @param {number} [opts.radius] corner radius in viewBox units, 32 = circle
 */
function compose(mark, { inset = 0, radius = 14 } = {}) {
  const scale = 1 - inset * 2
  const shift = 64 * inset
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="${radius}" fill="${PAPER}" />
  <g transform="translate(${shift.toFixed(2)} ${shift.toFixed(2)}) scale(${scale.toFixed(4)})">
${mark}
  </g>
</svg>
`
}

async function haveRsvg() {
  try {
    await run('rsvg-convert', ['--version'])
    return true
  } catch {
    return false
  }
}

async function png(svgPath, size, dest) {
  await run('rsvg-convert', ['-w', String(size), '-h', String(size), '-o', dest, svgPath])
}

/**
 * ICO is a directory of images; the entries may be PNG rather than BMP, which
 * every browser since IE11 reads and which saves writing a BMP encoder.
 */
function ico(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)

  const dir = Buffer.alloc(16 * images.length)
  let offset = header.length + dir.length
  images.forEach(({ size, data }, i) => {
    const at = i * 16
    dir.writeUInt8(size >= 256 ? 0 : size, at)
    dir.writeUInt8(size >= 256 ? 0 : size, at + 1)
    dir.writeUInt8(0, at + 2) // palette size: not paletted
    dir.writeUInt8(0, at + 3)
    dir.writeUInt16LE(1, at + 4) // colour planes
    dir.writeUInt16LE(32, at + 6) // bits per pixel
    dir.writeUInt32LE(data.length, at + 8)
    dir.writeUInt32LE(offset, at + 12)
    offset += data.length
  })

  return Buffer.concat([header, dir, ...images.map((i) => i.data)])
}

const manifest = {
  name: 'Tea Atlas — teas of the world',
  short_name: 'Tea Atlas',
  description:
    "An atlas of the world's teas: where they grow, how they're made, what they do, how to brew them.",
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: PAPER,
  theme_color: PAPER,
  icons: [
    { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}

const mark = await readMark()
await mkdir(tmpDir, { recursive: true })

const tab = compose(mark)
const inset = compose(mark, { inset: 0.1 })
// iOS applies its own rounding and paints whatever is transparent black, so
// the touch icon gets the same inset drawing on a square, edge-to-edge ground.
const apple = compose(mark, { inset: 0.1, radius: 0 })
const maskable = compose(mark, { inset: 0.14, radius: 0 })

await writeFile(path.join(outDir, 'favicon.svg'), tab)
await writeFile(path.join(outDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n')
console.log('favicon.svg, site.webmanifest')

if (!(await haveRsvg())) {
  console.warn('rsvg-convert not found (brew install librsvg) — skipped PNG and ICO')
  await rm(tmpDir, { recursive: true, force: true })
  process.exit(0)
}

const tabSvg = path.join(tmpDir, 'tab.svg')
const insetSvg = path.join(tmpDir, 'inset.svg')
const maskableSvg = path.join(tmpDir, 'maskable.svg')
const appleSvg = path.join(tmpDir, 'apple.svg')
await writeFile(tabSvg, tab)
await writeFile(insetSvg, inset)
await writeFile(appleSvg, apple)
await writeFile(maskableSvg, maskable)

const rasters = [
  [tabSvg, 96, 'favicon-96x96.png'],
  [appleSvg, 180, 'apple-touch-icon.png'],
  [insetSvg, 192, 'icon-192.png'],
  [insetSvg, 512, 'icon-512.png'],
  [maskableSvg, 192, 'icon-maskable-192.png'],
  [maskableSvg, 512, 'icon-maskable-512.png'],
]
for (const [from, size, name] of rasters) {
  await png(from, size, path.join(outDir, name))
  console.log(name)
}

const sizes = [16, 32, 48]
const frames = []
for (const size of sizes) {
  const file = path.join(tmpDir, `ico-${size}.png`)
  await png(tabSvg, size, file)
  frames.push({ size, data: await readFile(file) })
}
await writeFile(path.join(outDir, 'favicon.ico'), ico(frames))
console.log(`favicon.ico (${sizes.join(', ')})`)

await rm(tmpDir, { recursive: true, force: true })
