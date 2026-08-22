// The seven families the atlas is organised by. `color` is used for chips,
// placeholders and the oxidation meter; `oxidation` is the typical range in %.
export const categories = [
  {
    id: 'green',
    label: 'Green',
    color: 'var(--cat-green)',
    oxidation: [0, 5],
    blurb:
      'Unoxidised. Leaves are heat-fixed within hours of plucking — steamed in Japan, pan-fired in China — which halts the enzymes and locks in the fresh, vegetal character.',
  },
  {
    id: 'white',
    label: 'White',
    color: 'var(--cat-white)',
    oxidation: [2, 8],
    blurb:
      'The least handled of all teas: young buds and leaves are simply withered and dried. A trace of oxidation creeps in, giving soft hay, melon and honey notes.',
  },
  {
    id: 'yellow',
    label: 'Yellow',
    color: 'var(--cat-yellow)',
    oxidation: [5, 12],
    blurb:
      'Rare Chinese family. Made like a green tea, then given an extra smothering step (men huang) under damp cloth that mellows the grassiness into corn silk and sweet hay.',
  },
  {
    id: 'oolong',
    label: 'Oolong',
    color: 'var(--cat-oolong)',
    oxidation: [15, 80],
    blurb:
      'The craftsman’s category. Leaves are bruised and rested in repeated cycles, stopping anywhere between green and black — floral and creamy at the light end, roasted and stone-fruity at the dark.',
  },
  {
    id: 'black',
    label: 'Black',
    color: 'var(--cat-black)',
    oxidation: [85, 100],
    blurb:
      'Fully oxidised (called "red tea" in China for its copper liquor). Rolling ruptures the leaf cells so polyphenols convert into theaflavins and thearubigins — malt, cocoa, dried fruit.',
  },
  {
    id: 'puerh',
    label: 'Pu-erh & dark',
    color: 'var(--cat-puerh)',
    oxidation: [60, 100],
    blurb:
      'Post-fermented: microbes, not just oxygen, do the work. Raw (sheng) ages for decades; ripe (shu) is wet-piled for weeks to fast-forward the same journey.',
  },
  {
    id: 'herbal',
    label: 'Herbal / tisane',
    color: 'var(--cat-herbal)',
    oxidation: [0, 0],
    blurb:
      'Not Camellia sinensis at all — leaves, flowers, roots and bark brewed the same way. Naturally caffeine-free, and included here because they share the pot.',
  },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]))

/**
 * The accent for a family, as a CSS variable so it can flip with the theme
 * (see the --cat-* tokens in index.css). Use `mix()` from components/ui.jsx
 * to get a translucent version — you cannot append an alpha suffix to a var().
 */
export function categoryColor(id) {
  return `var(--cat-${categoryById[id] ? id : 'green'})`
}

export function categoryLabel(id) {
  return categoryById[id]?.label ?? id
}
