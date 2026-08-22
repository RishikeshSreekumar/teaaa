export default [
  {
    slug: 'sheng-puerh',
    name: 'Sheng Pu-erh (Raw)',
    nativeName: '生普洱',
    category: 'puerh',
    summary:
      'Sun-dried Yunnan leaf pressed into cakes and left to age for decades — bitter and bracing young, deep and camphorous old.',
    origin: { country: 'China', region: 'Xishuangbanna, Lincang & Pu’er, Yunnan', regionId: 'yunnan' },
    cultivation: {
      elevationM: [1200, 2200],
      climate: 'Subtropical highland with a monsoon summer and dry winter',
      soil: 'Deep red lateritic forest soil',
      harvest: 'Spring (best), summer and autumn',
      plucking: 'Hand-plucked from tall assamica trees — gushu ("old tree") material comes from bushes over 100 years old',
      notable:
        'Unlike hedged plantation tea, much of the good material comes from forest gardens where trees grow to 3–10 m and are climbed to pick. Terroir here is discussed village by village: Bingdao, Laobanzhang, Yiwu.',
    },
    processing: [
      'Wither',
      'Pan-fire lightly (sha qing) — deliberately incomplete so enzymes survive',
      'Roll',
      'Sun-dry into maocha',
      'Steam and stone-press into 357 g cakes',
      'Age for years to decades',
    ],
    oxidationPct: 20,
    caffeineMgPer240ml: [40, 70],
    flavor: ['bitter', 'apricot', 'smoke', 'huigan sweetness'],
    aroma: 'Hay, stone fruit, camphor with age',
    liquor: '#d1b344',
    compounds: ['Catechins', 'Gallic acid', 'Caffeine', 'Microbial metabolites'],
    benefits: [
      {
        title: 'Changes chemistry as it ages',
        compound: 'Slow enzymatic and microbial conversion',
        detail:
          'Because the kill-green is deliberately incomplete, enzymes and microbes keep working for decades — catechins drop, gallic acid and theabrownins rise. The tea you buy is not the tea you will drink in twenty years.',
      },
      {
        title: 'Traditional digestive',
        compound: '—',
        detail:
          'Drunk across southern China after fatty food. Some human trials on pu-erh report modest improvements in blood lipids; the studies are small and mostly on ripe pu-erh.',
      },
      {
        title: 'Strong young — treat with respect',
        compound: 'Catechins + caffeine',
        detail:
          'Young sheng is highly stimulating and can leave you shaky on an empty stomach ("cha zui", tea drunkenness). Eat first.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 90, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 95, timeSec: 10, gPer100ml: 7, resteeps: 15 },
      vessel: 'Gaiwan for young, thin porcelain or clay for aged',
      note: 'Rinse once, quickly. Young sheng wants fast pours; aged cakes tolerate boiling water and longer steeps.',
    },
    history:
      'Compressed Yunnan tea travelled the Tea Horse Road to Tibet for a thousand years, fermenting slowly on the journey — the ageing happened by accident before it became the point. Speculative cake-trading boomed and crashed in 2007, and again since.',
    image: { commonsFile: 'File:Raw Pu erh.jpg', query: 'raw sheng pu-erh maocha loose' },
  },
  {
    slug: 'shu-puerh',
    name: 'Shu Pu-erh (Ripe)',
    nativeName: '熟普洱',
    category: 'puerh',
    summary:
      'Pu-erh fast-forwarded: wet-piled for 45–60 days under controlled microbial fermentation. Earthy, thick, smooth and near-black.',
    origin: { country: 'China', region: 'Menghai, Kunming & Xiaguan, Yunnan', regionId: 'yunnan' },
    cultivation: {
      elevationM: [1000, 2000],
      climate: 'Subtropical highland',
      soil: 'Red lateritic',
      harvest: 'Mostly summer and autumn plantation material — the wo dui process levels out leaf quality anyway',
      plucking: 'Machine and hand plucking of standard grades',
      notable:
        'The wo dui ("wet piling") process — heaping damp maocha a metre deep and turning it while Aspergillus and other microbes work — was formalised at Kunming and Menghai factories in 1973.',
    },
    processing: ['Make maocha as for sheng', 'Wet-pile 45–60 days, turning regularly', 'Dry', 'Steam and press into cakes or tuo', 'Rest months to years'],
    oxidationPct: 80,
    caffeineMgPer240ml: [30, 60],
    flavor: ['earthy', 'wet wood', 'date', 'creamy'],
    aroma: 'Forest floor, dark chocolate, dried date',
    liquor: '#4d2413',
    compounds: ['Theabrownins', 'Statin-like metabolites', 'Gallic acid'],
    benefits: [
      {
        title: 'The most-studied tea for blood lipids',
        compound: 'Theabrownins',
        detail:
          'Several human trials associate daily ripe pu-erh with modest reductions in total and LDL cholesterol. Effects are small and the studies are mostly short and Chinese-based.',
      },
      {
        title: 'Gentle on the stomach',
        compound: 'Fermented polyphenols',
        detail:
          'Fermentation consumes most of the astringent catechins, so ripe pu-erh is one of the few teas comfortable to drink on an empty stomach.',
      },
      {
        title: 'Low caffeine relative to strength',
        compound: 'Caffeine',
        detail: 'It brews black and heavy, but the fermentation degrades some caffeine — it is less stimulating than it looks.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 120, gPer100ml: 3.5, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 10, gPer100ml: 8, resteeps: 12 },
      vessel: 'Yixing clay — the one tea where a dedicated clay pot genuinely improves the cup',
      note: 'Rinse twice and discard; the first pours carry pile dust. Boiling water throughout.',
    },
    history:
      'Invented to satisfy Hong Kong drinkers who wanted the taste of decades-old sheng without waiting decades. Menghai Tea Factory’s 7572 recipe, first pressed in 1975, remains the reference standard.',
    image: { commonsFile: null, query: 'ripe puerh tea' },
  },
  {
    slug: 'liu-bao',
    name: 'Liu Bao',
    nativeName: '六堡茶',
    category: 'puerh',
    summary:
      'Guangxi’s basket-aged dark tea — betel-nut aroma, smooth and mellow, matured in bamboo and shipped down the river.',
    origin: { country: 'China', region: 'Wuzhou, Guangxi', regionId: 'wuzhou' },
    cultivation: {
      elevationM: [200, 800],
      climate: 'Humid subtropical southern China',
      soil: 'Red-yellow hill soil',
      harvest: 'Spring through autumn',
      plucking: 'Mature leaf with stem, machine or hand',
      notable:
        'Traditionally packed into woven bamboo baskets of 30–50 kg and left in humid cellars, where the basket itself contributes aroma to the ageing tea.',
    },
    processing: ['Kill-green', 'Roll', 'Pile-ferment', 'Steam and basket-press', 'Cellar-age for years'],
    oxidationPct: 75,
    caffeineMgPer240ml: [25, 50],
    flavor: ['betel nut', 'wood', 'sweet', 'smooth'],
    aroma: 'Areca nut, damp wood, dried longan',
    liquor: '#5c2f16',
    compounds: ['Theabrownins', 'Microbial metabolites'],
    benefits: [
      {
        title: 'A working miners’ tea',
        compound: '—',
        detail:
          'Shipped to Malayan tin miners in the 19th century, who drank it against heat and humidity. That reputation as a damp-clearing tea persists in Chinese medicine framing.',
      },
      {
        title: 'Post-fermented and stomach-friendly',
        compound: 'Fermented polyphenols',
        detail: 'Like ripe pu-erh, fermentation removes the sharp edges — mild enough for daily large-volume drinking.',
      },
      {
        title: 'Very stable in storage',
        compound: '—',
        detail: 'Designed to age in humid conditions; it will not spoil in a normal kitchen cupboard.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 150, gPer100ml: 3.5, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 15, gPer100ml: 7, resteeps: 10 },
      vessel: 'Clay pot or a simmering kettle',
      note: 'Excellent boiled: simmer 5 g per litre for ten minutes for a thermos of soft, sweet tea.',
    },
    history:
      'Named for Liubao township and traded down the Xi River from the Qing dynasty. It was one of China’s largest tea exports to Southeast Asia before pu-erh took the spotlight.',
    image: { commonsFile: null, query: 'Liubao tea' },
  },
  {
    slug: 'fu-zhuan',
    name: 'Fu Zhuan (Golden Flower Brick)',
    nativeName: '茯磚茶',
    category: 'puerh',
    summary:
      'A pressed Hunan brick deliberately colonised by a golden fungus — the only tea whose quality is judged by how much mould is in it.',
    origin: { country: 'China', region: 'Anhua, Hunan', regionId: 'anhua' },
    cultivation: {
      elevationM: [300, 1000],
      climate: 'Humid subtropical hills along the Zi river',
      soil: 'Weathered slate and sandstone',
      harvest: 'Summer and autumn — coarse mature leaf and stem is the correct raw material',
      plucking: 'Deliberately coarse: leaf, stem and all',
      notable:
        'The "golden flowers" are Eurotium cristatum, encouraged in a controlled humid room ("fa hua"). A good brick is speckled gold throughout; an unflowered one is considered a failure.',
    },
    processing: ['Kill-green and roll coarse leaf', 'Pile-ferment', 'Steam and press into bricks', 'Fa hua: flowering room 10–14 days', 'Slow dry over weeks'],
    oxidationPct: 70,
    caffeineMgPer240ml: [20, 45],
    flavor: ['mushroom', 'sweet grain', 'wood', 'mellow'],
    aroma: 'Dried mushroom, malt, hay',
    liquor: '#8a4f1e',
    compounds: ['Eurotium metabolites', 'Theabrownins', 'Polysaccharides'],
    benefits: [
      {
        title: 'The frontier fibre tea',
        compound: '—',
        detail:
          'Traded to Tibet, Mongolia and Xinjiang for centuries, where diets were meat- and dairy-heavy and vegetables scarce. It was a genuine dietary staple, not a luxury.',
      },
      {
        title: 'Fungal fermentation products',
        compound: 'Eurotium cristatum metabolites',
        detail:
          'Chinese research on Fu brick tea reports effects on lipid metabolism and gut microbiota in animal models. Promising, early, and mostly not yet replicated in humans.',
      },
      {
        title: 'Extremely mellow',
        compound: 'Degraded catechins',
        detail: 'Almost no astringency or bitterness; children and elderly drinkers in Anhua drink it all day.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 180, gPer100ml: 3.5, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 20, gPer100ml: 6, resteeps: 8 },
      vessel: 'Kettle — traditionally boiled, often with milk and salt on the frontier',
      note: 'Break a chunk off the brick, rinse it, then simmer. Yes, the gold specks are supposed to be there.',
    },
    history:
      'Made in Shaanxi from Hunan leaf from the Ming dynasty, and moved back to Anhua in the 1950s once the flowering process could be reproduced there. Its trade financed the northwestern tea-horse routes.',
    image: { commonsFile: null, query: 'Fu brick tea' },
  },
]
