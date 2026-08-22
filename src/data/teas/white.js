export default [
  {
    slug: 'bai-hao-yinzhen',
    name: 'Bai Hao Yinzhen (Silver Needle)',
    nativeName: '白毫銀針',
    category: 'white',
    summary:
      'Nothing but unopened buds, silver with down, withered in the sun and dried. The most delicate tea there is.',
    origin: { country: 'China', region: 'Fuding & Zhenghe, Fujian', regionId: 'fuding' },
    cultivation: {
      elevationM: [300, 900],
      climate: 'Coastal subtropical Fujian, warm with a reliable spring dry spell for outdoor withering',
      soil: 'Weathered granite, sandy and mineral',
      harvest: 'A two-week window in late March and early April',
      plucking: 'Only the unopened terminal bud, hand-picked; roughly 30,000 buds per kilogram',
      notable:
        'Made from the Da Bai ("big white") cultivars bred for oversized, heavily downy buds. Pickers reject any bud that is open, purple, damaged or frost-touched.',
    },
    processing: ['Sun-wither 1–3 days on bamboo trays', 'Indoor wither in still air', 'Gentle bake to 5% moisture'],
    oxidationPct: 5,
    caffeineMgPer240ml: [30, 55],
    flavor: ['melon', 'honey', 'hay', 'cucumber'],
    aroma: 'Honeydew, wildflower honey, warm hay',
    liquor: '#e2dda4',
    compounds: ['Catechins', 'L-theanine', 'Flavonols'],
    benefits: [
      {
        title: 'Minimally processed',
        compound: 'Catechins',
        detail:
          'No rolling, no firing beyond a light bake — white tea keeps a catechin profile close to the fresh leaf, and typically tests among the highest in total antioxidant capacity.',
      },
      {
        title: 'Buds are theanine-rich',
        compound: 'L-theanine',
        detail: 'Amino acids concentrate in the unopened bud, which is why a tea this light still tastes sweet and thick.',
      },
      {
        title: 'Skin-research favourite',
        compound: 'White tea polyphenols',
        detail:
          'In-vitro work reports white tea extract inhibiting collagen- and elastin-degrading enzymes. That is a lab result on extract, not evidence that drinking it changes your skin.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 240, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 90, timeSec: 30, gPer100ml: 4, resteeps: 6 },
      vessel: 'Tall glass or a gaiwan',
      note: 'Needs more leaf and more time than it looks like it should. Under-leafing is the usual mistake.',
    },
    history:
      'Produced commercially in Fuding since about 1857 with the discovery of the Da Bai cultivar. Long an export tea; the domestic Chinese boom in aged white tea only arrived in the 2010s.',
    image: { commonsFile: null, query: 'Silver Needle white tea Baihao Yinzhen' },
  },
  {
    slug: 'bai-mudan',
    name: 'Bai Mudan (White Peony)',
    nativeName: '白牡丹',
    category: 'white',
    summary:
      'Bud plus the first two leaves — fuller and more forgiving than Silver Needle, with a floral, faintly savoury depth.',
    origin: { country: 'China', region: 'Fuding & Zhenghe, Fujian', regionId: 'fuding' },
    cultivation: {
      elevationM: [300, 900],
      climate: 'Coastal subtropical, spring picking in dry weather',
      soil: 'Sandy weathered granite',
      harvest: 'April, just after the Silver Needle picking',
      plucking: 'One bud and two leaves, hand-plucked',
      notable:
        'The name comes from the finished tea’s look: dark leaves curled around a silver bud like a peony bloom.',
    },
    processing: ['Sun and shade wither 2–3 days', 'Air-dry naturally', 'Light bake to finish'],
    oxidationPct: 8,
    caffeineMgPer240ml: [25, 45],
    flavor: ['floral', 'hay', 'stone fruit', 'faintly savoury'],
    aroma: 'Peony, dried apricot, warm straw',
    liquor: '#d9cf82',
    compounds: ['Catechins', 'Flavonols', 'L-theanine'],
    benefits: [
      {
        title: 'Ages into something else',
        compound: 'Slow polyphenol conversion',
        detail:
          'Pressed into cakes and kept dry, Bai Mudan slowly turns date-sweet and medicinal over years. Chinese tradition calls it "one year tea, three year medicine, seven year treasure".',
      },
      {
        title: 'Broad antioxidant profile',
        compound: 'Flavonols',
        detail: 'Leaves as well as buds means a wider flavonol spread than Silver Needle at a fraction of the cost.',
      },
      {
        title: 'Moderate caffeine',
        compound: 'Caffeine',
        detail: 'Less bud material and cooler brewing keep it comfortably below a black tea.',
      },
    ],
    brewing: {
      western: { tempC: 90, timeSec: 180, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 92, timeSec: 20, gPer100ml: 4.5, resteeps: 7 },
      vessel: 'Gaiwan',
      note: 'Handles near-boiling water better than Silver Needle. Aged cakes want boiling water outright.',
    },
    history:
      'Developed in Jianyang around 1922 and now the volume backbone of the white tea category, both as loose leaf and as pressed cakes for ageing.',
    image: { commonsFile: null, query: 'Bai Mudan white peony tea' },
  },
  {
    slug: 'shou-mei',
    name: 'Shou Mei',
    nativeName: '壽眉',
    category: 'white',
    summary:
      'Late-harvest white from bigger, darker leaves — bolder, fruitier and the classic candidate for pressing and ageing.',
    origin: { country: 'China', region: 'Fuding, Zhenghe & Songxi, Fujian', regionId: 'fuding' },
    cultivation: {
      elevationM: [200, 800],
      climate: 'Subtropical Fujian; picked in warmer, later weather',
      soil: 'Sandy granite hill soil',
      harvest: 'Late spring into autumn — the last white tea picking of the year',
      plucking: 'Larger leaves with few buds, machine or hand',
      notable:
        'Mature leaves carry more polysaccharides and flavonols, which is exactly what ageing feeds on. Almost all aged white tea cakes are Shou Mei or Gong Mei.',
    },
    processing: ['Wither in sun and shade', 'Air dry', 'Bake', 'Often steam-press into 350 g cakes'],
    oxidationPct: 8,
    caffeineMgPer240ml: [20, 40],
    flavor: ['dried fruit', 'honey', 'wood', 'date'],
    aroma: 'Dried jujube, autumn leaves, honey',
    liquor: '#c99b46',
    compounds: ['Flavonols', 'Polysaccharides', 'Catechins'],
    benefits: [
      {
        title: 'Flavonol-rich mature leaf',
        compound: 'Flavonols',
        detail:
          'Older leaves test higher in flavonol glycosides than buds, so the cheapest white tea is not the least useful one.',
      },
      {
        title: 'Traditional cooling tea',
        compound: '—',
        detail:
          'In Fujian, aged Shou Mei is boiled and drunk for sore throats and summer heat — a long folk tradition rather than a clinical finding.',
      },
      {
        title: 'Gets better and cheaper to keep',
        compound: 'Ageing',
        detail: 'Stable when kept dry and odour-free; no refrigeration and no rush to drink it.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 3.5, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 20, gPer100ml: 5, resteeps: 8 },
      vessel: 'Gaiwan, or a kettle if you are boiling an aged cake',
      note: 'Aged Shou Mei is one of the few teas genuinely improved by simmering rather than steeping.',
    },
    history:
      'Historically the leftover grade sold cheap to Hong Kong and Southeast Asia. The 2010s ageing boom turned decades-old Shou Mei cakes into collectors’ items.',
    image: { commonsFile: null, query: 'Shou Mei white tea' },
  },
  {
    slug: 'gong-mei',
    name: 'Gong Mei',
    nativeName: '貢眉',
    category: 'white',
    summary:
      '"Tribute eyebrow" — a small-leaf white made from the Cai Cha varietal, sitting between White Peony and Shou Mei.',
    origin: { country: 'China', region: 'Jianyang & Zhenghe, Fujian', regionId: 'fuding' },
    cultivation: {
      elevationM: [300, 800],
      climate: 'Inland Fujian hills, cooler than coastal Fuding',
      soil: 'Red-yellow hill soil over granite',
      harvest: 'Spring, after the Bai Mudan picking',
      plucking: 'Bud and leaf from the small-leaf Cai Cha (seed-grown, non-Da Bai) bushes',
      notable:
        'Strictly defined, Gong Mei must come from Cai Cha varietals rather than the Da Bai cultivars — a distinction most Western sellers blur into Shou Mei.',
    },
    processing: ['Sun wither', 'Indoor wither', 'Bake dry'],
    oxidationPct: 8,
    caffeineMgPer240ml: [20, 40],
    flavor: ['honey', 'hay', 'apricot', 'mineral'],
    aroma: 'Dried flowers, honey, straw',
    liquor: '#d3bd6c',
    compounds: ['Flavonols', 'Catechins'],
    benefits: [
      {
        title: 'Seed-grown genetic diversity',
        compound: '—',
        detail:
          'Cai Cha bushes are grown from seed rather than cuttings, so a garden is genetically varied — the tea reflects a mix of plants rather than one clone.',
      },
      {
        title: 'Same low-processing profile',
        compound: 'Catechins',
        detail: 'Withering and drying only, so the polyphenols stay close to those of the fresh leaf.',
      },
      {
        title: 'Ages well',
        compound: 'Flavonols',
        detail: 'Like Shou Mei, it deepens into dried-fruit and camphor notes with a few years in a dry room.',
      },
    ],
    brewing: {
      western: { tempC: 92, timeSec: 180, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 95, timeSec: 20, gPer100ml: 5, resteeps: 7 },
      vessel: 'Gaiwan',
      note: 'Very close to Bai Mudan in the pot — start there and adjust.',
    },
    history:
      'The name recalls tribute shipments to the imperial court. Modern Gong Mei is a niche grade, prized by drinkers who want the older Fujian varietal character.',
    image: { commonsFile: null, query: 'Bai Mudan white tea leaves' },
  },
  {
    slug: 'darjeeling-white',
    name: 'Darjeeling White',
    nativeName: '—',
    category: 'white',
    summary:
      'Himalayan white tea — long silvery needles with the muscatel ghost of Darjeeling behind the honey.',
    origin: { country: 'India', region: 'Darjeeling, West Bengal', regionId: 'darjeeling' },
    cultivation: {
      elevationM: [1200, 2000],
      climate: 'Cold nights, mist, low oxygen — the bush grows slowly and concentrates flavour',
      soil: 'Thin stony slope soil',
      harvest: 'First flush, March–April',
      plucking: 'Hand-plucked buds only, on gardens like Makaibari and Jungpana',
      notable:
        'Yields are tiny — a garden may make a few dozen kilograms a season — because Chinese-varietal bushes at altitude produce so few usable buds.',
    },
    processing: ['Wither on bamboo in open air 24–48 h', 'Sun or shade dry', 'Hand-sort the needles'],
    oxidationPct: 6,
    caffeineMgPer240ml: [20, 40],
    flavor: ['honey', 'muscatel', 'floral', 'sweet hay'],
    aroma: 'Wild honey, jasmine, alpine herb',
    liquor: '#e6d99b',
    compounds: ['Catechins', 'Linalool', 'L-theanine'],
    benefits: [
      {
        title: 'Very light caffeine',
        compound: 'Caffeine',
        detail: 'Cool water and a short steep make this one of the gentlest caffeinated cups in the atlas.',
      },
      {
        title: 'High-altitude aromatics',
        compound: 'Terpenes',
        detail: 'The same terpene alcohols behind Darjeeling’s muscatel note carry into the white style.',
      },
      {
        title: 'Minimal handling',
        compound: 'Catechins',
        detail: 'No rolling or firing, so the antioxidant profile stays close to the living leaf.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 240, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 88, timeSec: 30, gPer100ml: 4, resteeps: 5 },
      vessel: 'Glass, so you can see the needles',
      note: 'Very fluffy — measure by volume and expect to use a big pinch.',
    },
    history:
      'A late-20th-century diversification by Darjeeling gardens facing collapsing prices for their classic black grades. Makaibari’s Silver Tips Imperial is the best known.',
    image: { commonsFile: 'File:Happy Valley Tea Estate, Darjeeling, India.jpg', query: 'silver tips white tea needles Darjeeling' },
  },
]
