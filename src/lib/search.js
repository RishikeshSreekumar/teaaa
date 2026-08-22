import { caffeineBandOf, caffeineAvg } from '../data/teas/index.js'
import { regionById } from '../data/regions.js'

/** Everything a text query is allowed to match on. */
function haystack(tea) {
  const region = tea.origin.regionId ? regionById[tea.origin.regionId] : null
  return [
    tea.name,
    tea.nativeName,
    tea.summary,
    tea.category,
    tea.origin.country,
    tea.origin.region,
    tea.aroma,
    tea.history,
    region?.name,
    ...tea.flavor,
    ...tea.compounds,
    ...tea.processing,
    ...tea.benefits.map((b) => `${b.title} ${b.detail}`),
    tea.cultivation.notable,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

/** The few fields that carry more weight than the body text when ranking. */
function fields(tea) {
  const region = tea.origin.regionId ? regionById[tea.origin.regionId] : null
  return {
    name: tea.name.toLowerCase(),
    native: (tea.nativeName ?? '').toLowerCase(),
    place: [tea.origin.region, tea.origin.country, region?.name].filter(Boolean).join(' ').toLowerCase(),
    flavor: tea.flavor.join(' ').toLowerCase(),
    compounds: tea.compounds.join(' ').toLowerCase(),
  }
}

const cache = new WeakMap()
function indexOf(tea) {
  let entry = cache.get(tea)
  if (!entry) {
    entry = { haystack: haystack(tea), fields: fields(tea) }
    cache.set(tea, entry)
  }
  return entry
}

/**
 * "smoky" should find "pine smoke", "leaves" should find "leaf" — cheap
 * stemming beats making people guess the exact word in the text.
 */
function variantsOf(term) {
  return [term, term.replace(/y$/, 'e'), term.replace(/(es|s)$/, ''), `${term}s`].filter(
    (v, i, a) => v && a.indexOf(v) === i,
  )
}

export function parseQuery(q) {
  return q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => ({ term: t, variants: variantsOf(t) }))
}

/**
 * How well one tea answers one term. Higher is better, 0 means no match.
 * The gaps are wide on purpose: a name hit should outrank any number of
 * body-text hits, so searching "assam" puts Assam first even though a dozen
 * other teas mention it in their history.
 */
function scoreTerm(entry, { variants }) {
  const { name, native, place, flavor, compounds } = entry.fields
  for (const v of variants) {
    if (name === v) return 1000
    if (name.startsWith(v)) return 600
    if (name.includes(v)) return 350
  }
  for (const v of variants) if (native.includes(v)) return 250
  for (const v of variants) if (place.includes(v)) return 150
  for (const v of variants) if (flavor.includes(v)) return 90
  for (const v of variants) if (compounds.includes(v)) return 80
  for (const v of variants) if (entry.haystack.includes(v)) return 10
  return 0
}

/**
 * @param {object[]} teas
 * @param {{q?:string, category?:string, country?:string, caffeine?:string, region?:string}} filters
 */
export function filterTeas(teas, filters = {}) {
  const { q = '', category = '', country = '', caffeine = '', region = '' } = filters
  const terms = parseQuery(q)

  const matched = []
  for (const tea of teas) {
    if (category && tea.category !== category) continue
    if (country && tea.origin.country !== country) continue
    if (region && tea.origin.regionId !== region) continue
    if (caffeine && caffeineBandOf(tea) !== caffeine) continue

    if (!terms.length) {
      matched.push({ tea, score: 0 })
      continue
    }
    // Every term has to land somewhere, but the strongest field each one hits
    // is what decides the ordering.
    const entry = indexOf(tea)
    let score = 0
    let all = true
    for (const term of terms) {
      const s = scoreTerm(entry, term)
      if (!s) {
        all = false
        break
      }
      score += s
    }
    if (all) matched.push({ tea, score })
  }

  // Relevance order only applies to a text query; without one the catalogue
  // order (least oxidised to most) is the meaningful sequence.
  if (terms.length) matched.sort((a, b) => b.score - a.score)
  return matched.map((m) => m.tea)
}

/** Are any filters actually narrowing the list? */
export function hasActiveFilters(filters) {
  return Boolean(filters.q || filters.category || filters.country || filters.caffeine || filters.region)
}

const elevationOf = (tea) => {
  const range = tea.cultivation?.elevationM
  return range ? (range[0] + range[1]) / 2 : -1
}

/**
 * Sort options for the atlas. `relevance` is the default: with a query it means
 * best match first, without one it falls through to the catalogue order the
 * data is already in.
 */
export const sortOptions = [
  { id: '', label: 'Best match', compare: null },
  { id: 'name', label: 'Name A–Z', compare: (a, b) => a.name.localeCompare(b.name) },
  { id: 'caffeine-asc', label: 'Caffeine, low first', compare: (a, b) => caffeineAvg(a) - caffeineAvg(b) },
  { id: 'caffeine-desc', label: 'Caffeine, high first', compare: (a, b) => caffeineAvg(b) - caffeineAvg(a) },
  { id: 'oxidation-asc', label: 'Oxidation, least first', compare: (a, b) => a.oxidationPct - b.oxidationPct },
  { id: 'oxidation-desc', label: 'Oxidation, most first', compare: (a, b) => b.oxidationPct - a.oxidationPct },
  { id: 'elevation-desc', label: 'Grown highest first', compare: (a, b) => elevationOf(b) - elevationOf(a) },
]

const sortById = Object.fromEntries(sortOptions.map((o) => [o.id, o]))

export function sortTeas(teas, sort) {
  const compare = sortById[sort]?.compare
  if (!compare) return teas
  // Stable within ties, so equal-caffeine teas stay in catalogue order.
  return [...teas].sort((a, b) => compare(a, b) || a.name.localeCompare(b.name))
}

/**
 * Split `text` into matched / unmatched runs so a result can show *why* it
 * matched. Only the literal terms are highlighted, not the stemmed variants —
 * highlighting "leav" inside "leaves" reads as a rendering bug.
 */
export function splitOnTerms(text, q) {
  const terms = parseQuery(q).map((t) => t.term).filter((t) => t.length > 1)
  if (!terms.length) return [{ text, hit: false }]

  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'ig')
  return text
    .split(re)
    .filter(Boolean)
    .map((part) => ({ text: part, hit: terms.includes(part.toLowerCase()) }))
}
