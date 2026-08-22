export default [
  {
    slug: 'junshan-yinzhen',
    name: 'Junshan Yinzhen',
    nativeName: '君山銀針',
    category: 'yellow',
    summary:
      'China’s rarest famous tea: island-grown buds smothered under damp paper until the green mellows into gold.',
    origin: { country: 'China', region: 'Junshan Island, Lake Dongting, Hunan', regionId: 'junshan' },
    cultivation: {
      elevationM: [50, 100],
      climate: 'Lake island, permanently humid, wrapped in morning fog',
      soil: 'Sandy lake-island soil',
      harvest: 'A few days around late March; only the spring bud picking qualifies',
      plucking: 'Single unopened buds of uniform size — anything purple, hollow, damaged or wind-blown is rejected',
      notable:
        'The island is under 1 km². Genuine annual output is measured in hundreds of kilograms, which is why almost everything sold as Junshan Yinzhen is not.',
    },
    processing: [
      'Pan-fire to kill green',
      'Men huang: wrap in damp paper 40–48 h',
      'Bake',
      'Wrap and smother a second time',
      'Final slow bake',
    ],
    oxidationPct: 10,
    caffeineMgPer240ml: [25, 45],
    flavor: ['sweet corn', 'chestnut', 'mellow', 'clean'],
    aroma: 'Sweet corn silk, warm hay, light honey',
    liquor: '#d8c862',
    compounds: ['Catechins', 'L-theanine', 'Amino acids'],
    benefits: [
      {
        title: 'Smothering removes the grassy edge',
        compound: 'Non-enzymatic conversion',
        detail:
          'The men huang step converts chlorophyll and softens catechins without oxidising the leaf — you get green tea’s compounds with none of its bite.',
      },
      {
        title: 'Bud-only amino acids',
        compound: 'L-theanine',
        detail: 'Pure bud material carries the plant’s highest theanine concentration, giving sweetness and a calm lift.',
      },
      {
        title: 'Kind to the stomach',
        compound: 'Reduced astringency',
        detail: 'Traditionally recommended over green tea for people who find greens harsh.',
      },
    ],
    brewing: {
      western: { tempC: 80, timeSec: 180, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 80, timeSec: 30, gPer100ml: 4, resteeps: 5 },
      vessel: 'Tall glass — the buds famously rise and sink three times',
      note: 'Brewed in a glass, the buds stand vertically on the bottom before floating. This is the entire point of drinking it in glass.',
    },
    history:
      'A tribute tea since the Tang dynasty and reputedly the tea of the Emperor Qianlong’s court. Production collapsed in the 20th century and remains tiny under strict protection.',
    image: { commonsFile: null, query: 'Junshan Yinzhen yellow tea' },
  },
  {
    slug: 'mengding-huangya',
    name: 'Meng Ding Huang Ya',
    nativeName: '蒙頂黃芽',
    category: 'yellow',
    summary:
      'Yellow buds from the mountain where Chinese tea cultivation is said to have started, 2,000 years ago.',
    origin: { country: 'China', region: 'Mengding Mountain, Ya’an, Sichuan', regionId: 'mengding' },
    cultivation: {
      elevationM: [1000, 1450],
      climate: 'Persistent Sichuan basin cloud — the mountain is famously fogged over 200 days a year',
      soil: 'Acidic, humus-rich mountain soil',
      harvest: 'Late March to early April',
      plucking: 'Single buds or bud with one tiny leaf, hand-picked at dawn',
      notable:
        'Wu Lizhen is credited with planting seven tea bushes here around 53 BCE, making this by tradition the first cultivated tea garden in China.',
    },
    processing: ['Pan-fire', 'Wrap in paper to smother (men huang), repeated 2–3 times', 'Low-heat bake between wraps', 'Final firing'],
    oxidationPct: 10,
    caffeineMgPer240ml: [25, 45],
    flavor: ['sweet hay', 'apricot', 'mellow', 'nutty'],
    aroma: 'Warm hay, toasted grain, dried apricot',
    liquor: '#d9c76d',
    compounds: ['Catechins', 'L-theanine'],
    benefits: [
      {
        title: 'Green tea compounds, softer cup',
        compound: 'Catechins',
        detail: 'Yellow processing keeps green tea’s catechin profile largely intact while removing the astringency.',
      },
      {
        title: 'High-altitude bud material',
        compound: 'L-theanine',
        detail: 'Cloud cover and altitude both push amino acids up, the same mechanism as Japanese shading.',
      },
      {
        title: 'A category worth keeping alive',
        compound: '—',
        detail:
          'Yellow tea is labour-intensive and barely profitable; buying it is most of what sustains the last workshops that still make it.',
      },
    ],
    brewing: {
      western: { tempC: 80, timeSec: 150, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 82, timeSec: 25, gPer100ml: 4, resteeps: 5 },
      vessel: 'Glass or gaiwan',
      note: 'Treat it like a fine green with 5 °C more heat and a little more patience.',
    },
    history:
      'Tribute tea to the imperial court for over a thousand years, from the Tang dynasty until the end of the Qing. Production nearly ceased in the late 20th century and has been revived by a handful of Ya’an workshops.',
    image: { commonsFile: null, query: 'Mengding Huangya yellow tea' },
  },
]
