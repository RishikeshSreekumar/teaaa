export default [
  {
    slug: 'tieguanyin',
    name: 'Tieguanyin (Iron Goddess)',
    nativeName: '鐵觀音',
    category: 'oolong',
    summary:
      'Jade-green balls of leaf that open into a lilac-and-cream infusion. The most famous oolong in the world.',
    origin: { country: 'China', region: 'Anxi County, Fujian', regionId: 'anxi' },
    cultivation: {
      elevationM: [600, 1000],
      climate: 'Subtropical hills, frequent cloud, 1,800 mm rain',
      soil: 'Red loam over weathered granite',
      harvest: 'Four to five pickings a year; spring and autumn are best — autumn for aroma, spring for body',
      plucking: 'Three to four mature leaves, picked open rather than as buds',
      notable:
        'Modern Anxi tea splits into two camps: the light, unroasted "qing xiang" green style that took over in the 1990s, and the traditional charcoal-roasted "nong xiang" that is now coming back.',
    },
    processing: [
      'Sun-wither',
      'Shake and rest in cycles (yao qing) to bruise the leaf edges',
      'Pan-fire to fix',
      'Cloth-wrap and roll into balls, repeated 20–40 times',
      'Dry; roast over charcoal for traditional grades',
    ],
    oxidationPct: 25,
    caffeineMgPer240ml: [35, 60],
    flavor: ['lilac', 'cream', 'orchid', 'buttery'],
    aroma: 'Lilac, gardenia, fresh butter',
    liquor: '#cfd071',
    compounds: ['Catechins', 'Theanine', 'Volatile terpenes', 'Caffeine'],
    benefits: [
      {
        title: 'The most-studied oolong for metabolism',
        compound: 'Oolong polyphenols + caffeine',
        detail:
          'Small Japanese and Chinese trials report modest increases in fat oxidation and energy expenditure after oolong. The effect is real but small — a few dozen calories, not a weight-loss plan.',
      },
      {
        title: 'Partial oxidation, mixed profile',
        compound: 'Catechins + theaflavins',
        detail:
          'Semi-oxidised leaf carries both intact catechins and some of the polymerised compounds of black tea, plus oolong-specific theasinensins.',
      },
      {
        title: 'Many infusions from one dose',
        compound: '—',
        detail:
          'Rolled balls release slowly over seven or more steeps, so a few grams of leaf give you a whole afternoon of tea.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 95, timeSec: 20, gPer100ml: 6, resteeps: 8 },
      vessel: 'Gaiwan or a small porcelain pot',
      note: 'Rinse the balls first with a quick hot pour to wake them; the second and third infusions are the peak.',
    },
    history:
      'Two Anxi legends — a devout farmer shown the bush by Guanyin in a dream, and a scholar who gave a bush to the Qianlong Emperor. Both date the tea to the early 1700s.',
    image: { commonsFile: null, query: 'Tieguanyin oolong tea' },
  },
  {
    slug: 'da-hong-pao',
    name: 'Da Hong Pao (Big Red Robe)',
    nativeName: '大紅袍',
    category: 'oolong',
    summary:
      'The king of Wuyi rock teas: heavily roasted, mineral, cocoa-dark, with the stony "yan yun" finish that only cliff-grown bushes produce.',
    origin: { country: 'China', region: 'Wuyi Mountains, Fujian', regionId: 'wuyi' },
    cultivation: {
      elevationM: [300, 800],
      climate: 'Damp ravines and cliff ledges with limited direct sun',
      soil: 'Weathered volcanic rock and gravel — the source of the mineral character',
      harvest: 'Early May, once a year',
      plucking: 'Three to four open leaves (kai mian cai), no buds',
      notable:
        'The six original mother bushes on the Jiulongke cliff have not been picked since 2006. Everything sold today is either their cuttings or a blend of Wuyi cultivars in that style.',
    },
    processing: [
      'Sun-wither',
      'Shake and rest cycles to oxidise the leaf rim',
      'Pan-fire',
      'Roll into twisted strips',
      'Charcoal roast in baskets over weeks, resting between roasts',
    ],
    oxidationPct: 60,
    caffeineMgPer240ml: [40, 65],
    flavor: ['mineral', 'cocoa', 'roasted', 'dark fruit'],
    aroma: 'Warm rock, cacao, dried longan, charcoal',
    liquor: '#a55c1f',
    compounds: ['Theasinensins', 'Catechins', 'Minerals', 'Caffeine'],
    benefits: [
      {
        title: 'Roasting softens the tannins',
        compound: 'Degraded catechins',
        detail:
          'Long charcoal roasting reduces astringent catechins, giving a heavy tea that is unusually easy on the stomach.',
      },
      {
        title: 'Mineral uptake from rock',
        compound: 'Potassium, manganese',
        detail: 'Bushes rooted in weathered volcanic scree take up more minerals — measurable, and you can taste it.',
      },
      {
        title: 'Warming after food',
        compound: '—',
        detail:
          'The classic Chinese digestif tea after a rich meal; heavily roasted oolongs are traditionally considered warming rather than cooling.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 150, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 15, gPer100ml: 7, resteeps: 10 },
      vessel: 'Yixing clay or a thick gaiwan',
      note: 'Boiling water, lots of leaf, very short steeps. A fresh roast benefits from a few months’ rest before drinking.',
    },
    history:
      'A Ming-dynasty legend has a scholar cured by the tea returning to drape his red imperial robe over the bushes. In 2005, 20 g of mother-bush tea sold at auction for ¥208,000.',
    image: { commonsFile: null, query: 'Da Hong Pao Wuyi rock tea' },
  },
  {
    slug: 'rou-gui',
    name: 'Rou Gui',
    nativeName: '肉桂',
    category: 'oolong',
    summary:
      'The cinnamon-bark Wuyi rock tea — spicy, sweet and sharper than Da Hong Pao, with the same cliff minerality.',
    origin: { country: 'China', region: 'Wuyi Mountains, Fujian', regionId: 'wuyi' },
    cultivation: {
      elevationM: [300, 800],
      climate: 'Wuyi ravines; the celebrated plots are Niulankeng, Mawei and Huiyuankeng',
      soil: 'Weathered volcanic rock',
      harvest: 'Early May',
      plucking: 'Three to four mature open leaves',
      notable:
        'Rou Gui means "cassia" — the cultivar naturally produces cinnamaldehyde-like aromatics, which the roast then amplifies.',
    },
    processing: ['Sun-wither', 'Shake and rest', 'Pan-fire', 'Roll to strips', 'Multiple charcoal roasts'],
    oxidationPct: 55,
    caffeineMgPer240ml: [40, 65],
    flavor: ['cinnamon', 'peach', 'mineral', 'roasted'],
    aroma: 'Cassia bark, tinned peach, hot stone',
    liquor: '#b3641f',
    compounds: ['Theasinensins', 'Cinnamic aldehydes', 'Caffeine'],
    benefits: [
      {
        title: 'Aromatic without additives',
        compound: 'Cultivar terpenes',
        detail:
          'The spice note is entirely from the plant and the roast — nothing is added, unlike flavoured cinnamon teas.',
      },
      {
        title: 'Lower astringency than green oolong',
        compound: 'Roast-modified polyphenols',
        detail: 'Roasting converts harsher catechins, so a strong brew stays smooth.',
      },
      {
        title: 'Long session, small dose',
        compound: '—',
        detail: 'Ten short gongfu infusions spread the caffeine over an hour rather than delivering it in one hit.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 150, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 100, timeSec: 12, gPer100ml: 7, resteeps: 10 },
      vessel: 'Yixing or gaiwan',
      note: 'Push the water off the leaf fast in early steeps or the spice turns to bite.',
    },
    history:
      'Documented in Wuyi records since the Qing dynasty, Rou Gui was a minor cultivar until the 1980s and is now, with Shui Xian, the most planted rock tea in the mountains.',
    image: { commonsFile: null, query: 'Rougui tea' },
  },
  {
    slug: 'dong-ding',
    name: 'Dong Ding',
    nativeName: '凍頂烏龍',
    category: 'oolong',
    summary:
      'Taiwan’s benchmark oolong: rolled, medium-roasted, buttery and toasty at once.',
    origin: { country: 'Taiwan', region: 'Lugu, Nantou County', regionId: 'dongding' },
    cultivation: {
      elevationM: [600, 1200],
      climate: 'Misty central-mountain slopes; the name means "frozen summit"',
      soil: 'Deep, fertile mountain loam',
      harvest: 'Spring and winter pickings are the most prized',
      plucking: 'Hand-plucked, three leaves with a bud',
      notable:
        'Roast level is the whole argument in Lugu — competition teas range from barely-roasted green styles to dark traditional bakes, all sold as Dong Ding.',
    },
    processing: ['Sun-wither', 'Indoor shake-and-rest', 'Pan-fire', 'Cloth-roll into balls', 'Roast to the desired level'],
    oxidationPct: 30,
    caffeineMgPer240ml: [35, 60],
    flavor: ['butter', 'toast', 'orchid', 'caramel'],
    aroma: 'Baked pastry, orchid, brown sugar',
    liquor: '#d0a83f',
    compounds: ['Catechins', 'Theanine', 'Caffeine'],
    benefits: [
      {
        title: 'Middle-ground polyphenols',
        compound: 'Catechins + oxidation products',
        detail:
          'Around 30% oxidation keeps a substantial share of green-tea catechins while adding some black-tea chemistry.',
      },
      {
        title: 'Comfortable caffeine',
        compound: 'Caffeine',
        detail: 'Moderate per cup and spread across many infusions — an all-afternoon tea.',
      },
      {
        title: 'Roast character without bitterness',
        compound: 'Maillard compounds',
        detail: 'The bake adds caramel aromatics rather than the harshness a long steep would.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 95, timeSec: 20, gPer100ml: 6, resteeps: 8 },
      vessel: 'Gaiwan or a small clay pot',
      note: 'Give the balls a rinse to open; expect the aroma to peak on infusion three.',
    },
    history:
      'Grown from cuttings a Lugu scholar reputedly carried back from Fujian’s Wuyi in 1855. Taiwan’s competition-tea culture, judged and graded in public, was built around Dong Ding.',
    image: { commonsFile: null, query: 'Dong Ding oolong Taiwan' },
  },
  {
    slug: 'oriental-beauty',
    name: 'Oriental Beauty (Bai Hao)',
    nativeName: '東方美人 · 白毫烏龍',
    category: 'oolong',
    summary:
      'Heavily oxidised, bug-bitten Taiwanese oolong tasting of honey, ripe peach and muscat — a tea that only exists because of an insect.',
    origin: { country: 'Taiwan', region: 'Hsinchu & Miaoli counties', regionId: 'hsinchu' },
    cultivation: {
      elevationM: [300, 800],
      climate: 'Warm, humid low hills — perfect leafhopper weather',
      soil: 'Hill loam',
      harvest: 'Midsummer, June–July, when the insects are most active',
      plucking: 'One bud and one or two leaves, hand-plucked and small — chewed leaves grow stunted',
      notable:
        'Jacobiasca formosana leafhoppers pierce the leaf; the plant responds with defensive volatiles including hotrienol and 2,6-dimethyl-3,7-octadiene-2,6-diol, which taste like honey and muscat. No pesticide can be used at all, or there are no insects and no tea.',
    },
    processing: ['Let leafhoppers feed for weeks', 'Sun-wither', 'Long shake-and-rest', 'Heavy oxidation 60–80%', 'Pan-fire', 'Roll and dry'],
    oxidationPct: 70,
    caffeineMgPer240ml: [30, 55],
    flavor: ['honey', 'ripe peach', 'muscat', 'spice'],
    aroma: 'Honeycomb, muscat grape, cinnamon',
    liquor: '#c9762a',
    compounds: ['Hotrienol', 'Theaflavins', 'Catechins'],
    benefits: [
      {
        title: 'Pesticide-free by necessity',
        compound: '—',
        detail:
          'The whole style depends on a thriving insect population, so these gardens cannot spray. It is one of the few teas where organic practice is structural rather than optional.',
      },
      {
        title: 'Insect-induced aromatics',
        compound: 'Terpene volatiles',
        detail:
          'The honey note is a documented plant stress response — the same defensive chemistry that gives Darjeeling its muscatel.',
      },
      {
        title: 'Gentle despite the oxidation',
        compound: '—',
        detail: 'Heavily oxidised but never roasted hard, so it is sweet and round rather than brisk.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 180, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 85, timeSec: 25, gPer100ml: 5, resteeps: 6 },
      vessel: 'Glass or porcelain',
      note: 'Cooler water than most oolongs — boiling water burns off the honey aromatics you paid for.',
    },
    history:
      'Local lore says a Hsinchu farmer sold his insect-damaged crop rather than dump it, got an extraordinary price, and was disbelieved by his neighbours — hence the alternative name Pengfeng ("braggart") tea.',
    image: { commonsFile: null, query: 'Oriental Beauty oolong tea' },
  },
  {
    slug: 'jin-xuan',
    name: 'Jin Xuan (Milk Oolong)',
    nativeName: '金萱',
    category: 'oolong',
    summary:
      'A 1980s Taiwanese cultivar with a naturally creamy, milky aroma — no milk, no flavouring, just cultivar TTES #12.',
    origin: { country: 'Taiwan', region: 'Nantou, Chiayi & Alishan', regionId: 'alishan' },
    cultivation: {
      elevationM: [500, 1600],
      climate: 'High-mountain cloud belt; cold nights slow the leaf and thicken it',
      soil: 'Volcanic mountain soil',
      harvest: 'Spring and winter',
      plucking: 'Hand-plucked, three leaves and a bud',
      notable:
        'Jin Xuan is cultivar TTES No. 12, released by Taiwan’s Tea Research Station in 1981. The milk note is genetic. Cheap "milk oolong" sprayed with milk flavouring is a different product entirely — real Jin Xuan is subtle.',
    },
    processing: ['Sun-wither', 'Shake and rest', 'Pan-fire', 'Cloth-roll into tight balls', 'Light or no roast'],
    oxidationPct: 20,
    caffeineMgPer240ml: [30, 55],
    flavor: ['cream', 'gardenia', 'sweet grass', 'silky'],
    aroma: 'Warm milk, gardenia, buttered corn',
    liquor: '#d5dc86',
    compounds: ['Catechins', 'Theanine', 'Lactones'],
    benefits: [
      {
        title: 'Rich mouthfeel, no dairy',
        compound: 'Cultivar lactones',
        detail: 'A creamy cup with nothing added — useful if you want the comfort of milk tea without the milk.',
      },
      {
        title: 'High-mountain amino acids',
        compound: 'L-theanine',
        detail: 'Cold nights above 1,000 m slow growth and raise amino-acid content, giving sweetness and body.',
      },
      {
        title: 'Lightly processed oolong',
        compound: 'Catechins',
        detail: 'Minimal roasting keeps the catechin profile closer to a green tea than to a Wuyi rock oolong.',
      },
    ],
    brewing: {
      western: { tempC: 90, timeSec: 180, gPer100ml: 3, resteeps: 4 },
      gongfu: { tempC: 92, timeSec: 25, gPer100ml: 6, resteeps: 7 },
      vessel: 'Porcelain gaiwan — clay absorbs the delicate aroma',
      note: 'If it smells like a milkshake through the bag, it has been flavoured.',
    },
    history:
      'Bred by Wu Zhenduo and named for his grandmother, Jin Xuan is now one of Taiwan’s most planted cultivars and has been exported to Thailand and Vietnam as well.',
    image: { commonsFile: null, query: 'Jin Xuan milk oolong tea' },
  },
  {
    slug: 'phoenix-dancong',
    name: 'Phoenix Dan Cong',
    nativeName: '鳳凰單樅',
    category: 'oolong',
    summary:
      'Single-tree oolongs from Guangdong, each bush processed separately and named for the fruit or flower it happens to smell like.',
    origin: { country: 'China', region: 'Phoenix Mountain, Chaozhou, Guangdong', regionId: 'fenghuang' },
    cultivation: {
      elevationM: [600, 1400],
      climate: 'Steep coastal mountains with heavy sea fog',
      soil: 'Weathered granite and yellow earth',
      harvest: 'April to May',
      plucking: 'Mature leaves, hand-plucked from individual trees rather than hedged rows',
      notable:
        '"Dan cong" means single bush. Old trees — some documented past 200 years — are harvested and processed alone, and graded into aroma types: Mi Lan Xiang (honey orchid), Ya Shi Xiang (duck shit), Xing Ren Xiang (almond) and a dozen more.',
    },
    processing: ['Sun-wither', 'Shake and rest overnight', 'Pan-fire', 'Roll into long twists', 'Slow charcoal bake'],
    oxidationPct: 45,
    caffeineMgPer240ml: [40, 70],
    flavor: ['honey orchid', 'stone fruit', 'floral', 'astringent'],
    aroma: 'Orchid, lychee, honey, dried apricot',
    liquor: '#c98a2e',
    compounds: ['Volatile terpenes', 'Catechins', 'Caffeine'],
    benefits: [
      {
        title: 'Extraordinary aromatic density',
        compound: 'Terpene volatiles',
        detail:
          'Dan Cong carries some of the highest measured volatile-compound counts in tea — the reason a single cup can smell like fruit that is nowhere near it.',
      },
      {
        title: 'Old-tree root systems',
        compound: 'Minerals',
        detail: 'Deep-rooted ancient bushes draw on more mineral-rich subsoil than young hedged plantings.',
      },
      {
        title: 'Brew it right or pay for it',
        compound: 'Catechins',
        detail:
          'High polyphenol content makes it deeply satisfying gongfu and unpleasantly bitter if over-steeped — the least forgiving tea here.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 120, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 100, timeSec: 8, gPer100ml: 7, resteeps: 12 },
      vessel: 'Small gaiwan, Chaozhou style',
      note: 'Five-second infusions at the start. This is the tea that punishes a wandering mind.',
    },
    history:
      'Traced to Song-dynasty refugees and the "Song Zhong" mother trees on Wudong mountain. Chaozhou’s gongfu brewing culture — tiny pots, three cups, endless rounds — developed around these teas.',
    image: { commonsFile: 'File:Duck shit aroma tea 1.jpg', query: 'Dancong tea Fenghuang' },
  },
]
