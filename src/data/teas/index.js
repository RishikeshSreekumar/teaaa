import black from './black.js'
import green from './green.js'
import white from './white.js'
import oolong from './oolong.js'
import dark from './dark.js'
import yellow from './yellow.js'
import herbal from './herbal.js'
import { categories } from '../categories.js'

// Ordered the way the atlas reads: least oxidised to most, tisanes last.
const order = ['green', 'white', 'yellow', 'oolong', 'black', 'puerh', 'herbal']

export const teas = [...green, ...white, ...yellow, ...oolong, ...black, ...dark, ...herbal].sort(
  (a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.name.localeCompare(b.name),
)

export const teaBySlug = Object.fromEntries(teas.map((t) => [t.slug, t]))

// "Blend" is Earl Grey's origin field, not a place — keep it out of the filter.
export const countries = [...new Set(teas.map((t) => t.origin.country))]
  .filter((c) => c !== 'Blend')
  .sort()

export function teasInCategory(id) {
  return teas.filter((t) => t.category === id)
}

export function categoryCounts() {
  return Object.fromEntries(categories.map((c) => [c.id, teasInCategory(c.id).length]))
}

/** Average of the caffeine range, in mg per 240 ml cup. */
export function caffeineAvg(tea) {
  const [lo, hi] = tea.caffeineMgPer240ml
  return (lo + hi) / 2
}

export const caffeineBands = [
  { id: 'none', label: 'None', test: (t) => caffeineAvg(t) === 0 },
  { id: 'low', label: 'Low (< 30 mg)', test: (t) => caffeineAvg(t) > 0 && caffeineAvg(t) < 30 },
  { id: 'medium', label: 'Medium (30–55 mg)', test: (t) => caffeineAvg(t) >= 30 && caffeineAvg(t) <= 55 },
  { id: 'high', label: 'High (> 55 mg)', test: (t) => caffeineAvg(t) > 55 },
]

export function caffeineBandOf(tea) {
  return caffeineBands.find((b) => b.test(tea))?.id ?? 'medium'
}

export default teas
