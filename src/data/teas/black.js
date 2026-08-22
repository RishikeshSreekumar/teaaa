export default [
  {
    slug: 'assam',
    name: 'Assam',
    nativeName: 'অসম চাহ',
    category: 'black',
    summary:
      'The malty, brawny black tea that carries most of the world’s breakfast blends and every cup of masala chai.',
    origin: { country: 'India', region: 'Brahmaputra Valley, Assam', regionId: 'assam' },
    cultivation: {
      elevationM: [45, 120],
      climate: 'Tropical monsoon — 2,500–3,000 mm of rain, 35 °C summers, high humidity',
      soil: 'Alluvial loam laid down by the Brahmaputra, rich and slightly acidic',
      harvest: 'Two flushes: first from March, the prized second flush May–June',
      plucking: 'Two leaves and a bud; mostly machine-assisted on estates, hand-plucked for orthodox grades',
      notable:
        'The only major region working native Camellia sinensis var. assamica, discovered growing wild by Singpho communities and "identified" by Robert Bruce in 1823.',
    },
    processing: ['Wither 12–18 h', 'Roll or CTC cut', 'Oxidise 45–90 min', 'Fire-dry', 'Sort by grade'],
    oxidationPct: 95,
    caffeineMgPer240ml: [60, 90],
    flavor: ['malty', 'brisk', 'honeyed', 'cocoa'],
    aroma: 'Malt loaf, dried date, a whiff of leather',
    liquor: '#8c3b12',
    compounds: ['Theaflavins', 'Thearubigins', 'Caffeine'],
    benefits: [
      {
        title: 'Alertness that lasts',
        compound: 'Caffeine',
        detail:
          'One of the most caffeinated teas by dry weight. Absorbed alongside theanine and polyphenols, it tends to arrive less abruptly than the same dose from coffee.',
      },
      {
        title: 'Theaflavin-rich liquor',
        compound: 'Theaflavins',
        detail:
          'Full oxidation converts catechins into theaflavins and thearubigins — the pigments studied for their antioxidant activity and their role in the tea’s body.',
      },
      {
        title: 'Studied for heart markers',
        compound: 'Black tea flavonoids',
        detail:
          'Reviews of regular black tea drinking report modest associations with lower LDL cholesterol and blood pressure — an association, not a treatment.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 240, gPer100ml: 2.5, resteeps: 1 },
      gongfu: { tempC: 95, timeSec: 20, gPer100ml: 5, resteeps: 5 },
      vessel: 'Porcelain pot or a chai pan',
      note: 'Takes milk without collapsing — the malt survives it. Over-steeping turns the briskness into bite.',
    },
    history:
      'British planters cleared Assam’s jungle for tea from the 1830s to break China’s monopoly, using indentured labour whose descendants still form the estate workforce. The CTC machine, introduced in the 1930s, turned Assam into the engine of mass-market tea.',
    image: { commonsFile: null, query: 'Assam tea garden India' },
  },
  {
    slug: 'darjeeling-second-flush',
    name: 'Darjeeling Second Flush',
    nativeName: 'दार्जिलिङ चिया',
    category: 'black',
    summary:
      'The "champagne of teas" — a light-bodied Himalayan black with the muscat-grape note that no other origin has managed to copy.',
    origin: { country: 'India', region: 'Darjeeling, West Bengal', regionId: 'darjeeling' },
    cultivation: {
      elevationM: [600, 2000],
      climate: 'Cool, cloud-wrapped Himalayan foothills; frost in winter, 3,000 mm monsoon',
      soil: 'Thin, stony, well-drained slope soil over sandstone',
      harvest: 'Second flush, late May to June (first flush March–April is greener and lighter)',
      plucking: 'Strictly hand-plucked, two leaves and a bud, on near-vertical terraces',
      notable:
        'Chinese-varietal bushes struggling at altitude yield very little — roughly a quarter of an Assam bush — which is why it costs what it does. Protected by a GI tag since 2004.',
    },
    processing: ['Long wither 14–18 h', 'Gentle orthodox roll', 'Partial oxidation 60–80%', 'Dry', 'Grade as FTGFOP'],
    oxidationPct: 80,
    caffeineMgPer240ml: [50, 70],
    flavor: ['muscatel', 'floral', 'stone fruit', 'astringent'],
    aroma: 'Muscat grape, apricot skin, alpine flowers',
    liquor: '#c4762b',
    compounds: ['Theaflavins', 'Linalool', 'Caffeine'],
    benefits: [
      {
        title: 'Gentler caffeine load',
        compound: 'Caffeine',
        detail:
          'Lower in caffeine than a plains black tea, so it is often the choice for an afternoon cup that still lifts.',
      },
      {
        title: 'Aromatic terpenes',
        compound: 'Linalool & geraniol',
        detail:
          'The muscatel signature comes partly from terpene alcohols released when jassid leafhoppers nibble the leaf — the same insect-stress chemistry as Oriental Beauty.',
      },
      {
        title: 'Polyphenol mix of a part-oxidised leaf',
        compound: 'Catechins + theaflavins',
        detail:
          'Because oxidation is stopped short of full, it retains more intact catechins than a standard black tea alongside the theaflavins.',
      },
    ],
    brewing: {
      western: { tempC: 90, timeSec: 210, gPer100ml: 2.5, resteeps: 2 },
      gongfu: { tempC: 90, timeSec: 15, gPer100ml: 4.5, resteeps: 5 },
      vessel: 'Glass or thin porcelain — you want to see the copper liquor',
      note: 'Do not add milk, and do not use boiling water; both flatten the muscatel.',
    },
    history:
      'Planted from Chinese seed by Archibald Campbell in the 1840s, Darjeeling became the empire’s luxury tea. Today around 87 gardens are entitled to the name, and far more tea is sold as "Darjeeling" than the district could possibly grow.',
    image: { commonsFile: null, query: 'Darjeeling tea garden' },
  },
  {
    slug: 'ceylon-uva',
    name: 'Ceylon Uva',
    nativeName: 'ඌව තේ',
    category: 'black',
    summary:
      'High-grown Sri Lankan black with a bright, almost menthol edge — the seasonal peak of Ceylon tea.',
    origin: { country: 'Sri Lanka', region: 'Uva Province', regionId: 'uva' },
    cultivation: {
      elevationM: [900, 1500],
      climate: 'Dry south-west monsoon winds July–September stress the bush and concentrate aromatics',
      soil: 'Lateritic red-yellow podzolic hill soil',
      harvest: 'Year-round, but the celebrated "Uva season" is July to September',
      plucking: 'Hand-plucked two-and-a-bud by a largely Tamil estate workforce',
      notable:
        'The wind is the terroir here: the same bushes picked outside the windy months make a good but ordinary tea.',
    },
    processing: ['Wither 10–14 h', 'Orthodox roll', 'Oxidise ~60 min', 'Dry', 'Grade BOP/OP'],
    oxidationPct: 95,
    caffeineMgPer240ml: [50, 75],
    flavor: ['brisk', 'wintergreen', 'citrus', 'crisp'],
    aroma: 'Eucalyptus, lemon zest, dry wood',
    liquor: '#b8541d',
    compounds: ['Theaflavins', 'Methyl salicylate', 'Caffeine'],
    benefits: [
      {
        title: 'Clean, low-tannin lift',
        compound: 'Caffeine',
        detail: 'High-grown leaf is less tannic than low-country Ceylon, so it stays drinkable without milk.',
      },
      {
        title: 'Flavonoid intake',
        compound: 'Theaflavins & thearubigins',
        detail:
          'A single strong cup contributes a meaningful share of daily dietary flavonoids in populations where tea is the main source.',
      },
      {
        title: 'Hydration without sugar',
        compound: '—',
        detail:
          'Unsweetened tea counts toward daily fluid intake; the mild diuretic effect of tea-strength caffeine does not offset the water it delivers.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 210, gPer100ml: 2.5, resteeps: 1 },
      gongfu: { tempC: 95, timeSec: 20, gPer100ml: 5, resteeps: 4 },
      vessel: 'Porcelain pot',
      note: 'Ceylon is the backbone of iced tea — brew double strength and pour straight over ice to keep it clear.',
    },
    history:
      'Sri Lanka’s coffee crop was wiped out by leaf rust in the 1870s; James Taylor’s tea plantings replaced it within a generation, and "Ceylon" kept its name as a tea long after the country changed its own.',
    image: { commonsFile: null, query: 'Ceylon tea Sri Lanka plantation' },
  },
  {
    slug: 'keemun',
    name: 'Keemun',
    nativeName: '祁門紅茶 Qimen hongcha',
    category: 'black',
    summary:
      'China’s most refined black tea: winey, cocoa-dark and unmistakably orchid-scented. The soul of a traditional English Breakfast.',
    origin: { country: 'China', region: 'Qimen County, Anhui', regionId: 'qimen' },
    cultivation: {
      elevationM: [300, 1000],
      climate: 'Humid subtropical with heavy river fog and 1,700 mm annual rain',
      soil: 'Weathered red-yellow soil over slate',
      harvest: 'Spring picking, April to May, for the top grades',
      plucking: 'One bud with one or two small leaves, hand-plucked',
      notable:
        'The Zhuyeh Zhong cultivar plus an unusually long, slow oxidation is what produces the "Keemun aroma" — a sweet, faintly smoky orchid note found nowhere else.',
    },
    processing: [
      'Wither',
      'Roll to break the leaf',
      'Oxidise slowly in a cool room',
      'Charcoal-bake in stages',
      'Hand-sort into fine strands',
    ],
    oxidationPct: 95,
    caffeineMgPer240ml: [45, 65],
    flavor: ['cocoa', 'orchid', 'pine', 'winey'],
    aroma: 'Unsweetened chocolate, dried rose, faint woodsmoke',
    liquor: '#a83f18',
    compounds: ['Theaflavins', 'Geraniol', 'Caffeine'],
    benefits: [
      {
        title: 'Smooth on an empty stomach',
        compound: 'Low tannin extraction',
        detail:
          'The tight strands release slowly, giving a rounder, less astringent cup than a broken-leaf black — easier on the gut for many drinkers.',
      },
      {
        title: 'Antioxidant pigments',
        compound: 'Theaflavins',
        detail:
          'The orange-red theaflavins formed during oxidation are the most-studied antioxidants specific to black tea.',
      },
      {
        title: 'Modest fluoride and manganese',
        compound: 'Minerals',
        detail:
          'Like all Camellia sinensis, the leaf accumulates manganese and fluoride from soil — useful in trace amounts, a reason not to drink it by the litre.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 2.5, resteeps: 2 },
      gongfu: { tempC: 90, timeSec: 15, gPer100ml: 5, resteeps: 6 },
      vessel: 'Gaiwan or porcelain pot',
      note: 'Good Keemun needs no milk. If it tastes only smoky, you have a lower grade or a Lapsang.',
    },
    history:
      'Invented in 1875 by Yu Ganchen, a dismissed civil servant who learned black-tea processing in Fujian and brought it home to a green-tea county. Keemun took a gold medal at the 1915 Panama–Pacific Exposition and never left the export lists.',
    image: { commonsFile: null, query: 'Keemun black tea' },
  },
  {
    slug: 'lapsang-souchong',
    name: 'Lapsang Souchong',
    nativeName: '正山小種 Zhengshan xiaozhong',
    category: 'black',
    summary:
      'The original black tea, and the smoked one: leaves dried over smouldering pine in a wooden loft.',
    origin: { country: 'China', region: 'Tongmu Pass, Wuyi Mountains, Fujian', regionId: 'tongmu' },
    cultivation: {
      elevationM: [700, 1200],
      climate: 'Cool, misty protected valley inside the Wuyi nature reserve',
      soil: 'Weathered volcanic rock and leaf litter',
      harvest: 'Late April to May',
      plucking: 'Larger, more mature leaves — "souchong" means the fourth and fifth leaf down',
      notable:
        'Authentic Tongmu tea (zhengshan, "true mountain") is now often made unsmoked; the heavily smoked style is mostly produced outside the reserve for export.',
    },
    processing: [
      'Wither over pine fire',
      'Roll',
      'Oxidise',
      'Pan-fire to fix',
      'Smoke-dry in a qinglou loft over Masson pine',
    ],
    oxidationPct: 95,
    caffeineMgPer240ml: [40, 60],
    flavor: ['pine smoke', 'dried longan', 'resin', 'savoury'],
    aroma: 'Campfire, smoked paprika, sweet resin',
    liquor: '#7d3312',
    compounds: ['Theaflavins', 'Longifolene', 'Caffeine'],
    benefits: [
      {
        title: 'Lower caffeine than most blacks',
        compound: 'Caffeine',
        detail: 'Made from mature leaves rather than buds, so it carries less caffeine per gram than a tippy black.',
      },
      {
        title: 'Warming, food-friendly cup',
        compound: '—',
        detail:
          'Traditionally drunk with smoked and salted food; the resinous aromatics stand up to strong dishes where a delicate tea would vanish.',
      },
      {
        title: 'A caution worth stating',
        compound: 'Smoke compounds',
        detail:
          'Heavy pine smoking deposits some of the same polycyclic aromatic compounds found in any smoked food. Enjoyable regularly, unremarkable in moderation — not a health tea.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 2.5, resteeps: 2 },
      gongfu: { tempC: 95, timeSec: 15, gPer100ml: 5, resteeps: 6 },
      vessel: 'Sturdy porcelain — the smoke will haunt a clay pot forever',
      note: 'Dedicate a teapot to it, or every tea you brew afterwards will taste of pine.',
    },
    history:
      'Legend says a Qing-era army occupied a Tongmu tea works, delaying processing until the leaf oxidised; the growers dried it fast over pine to save the crop, and Dutch traders came back for more. Whatever the truth, black tea as a category starts in this valley in the 1600s.',
    image: { commonsFile: null, query: 'Lapsang souchong tea' },
  },
  {
    slug: 'dianhong',
    name: 'Dianhong (Yunnan Gold)',
    nativeName: '滇紅',
    category: 'black',
    summary:
      'Golden-tipped Yunnan black from broad-leaf trees — sweet potato, cocoa and pepper, with almost no bitterness.',
    origin: { country: 'China', region: 'Lincang & Fengqing, Yunnan', regionId: 'yunnan' },
    cultivation: {
      elevationM: [1200, 2000],
      climate: 'Subtropical highland, dry winters and a heavy summer monsoon',
      soil: 'Deep red lateritic soil, iron-rich',
      harvest: 'Spring for the golden-bud grades; summer and autumn for standard leaf',
      plucking: 'Bud-heavy plucking; the finest grade is close to all bud, drying to a solid gold colour',
      notable:
        'Made from the same large-leaf assamica trees used for pu-erh — high polyphenol content that reads as sweetness once fully oxidised.',
    },
    processing: ['Wither 12 h', 'Roll', 'Oxidise 3–5 h', 'Dry', 'Separate golden buds from leaf'],
    oxidationPct: 95,
    caffeineMgPer240ml: [55, 80],
    flavor: ['sweet potato', 'cocoa', 'malt', 'black pepper'],
    aroma: 'Baked yam, honey, cacao nib',
    liquor: '#b4571c',
    compounds: ['Theaflavins', 'Thearubigins', 'Caffeine'],
    benefits: [
      {
        title: 'Sweet enough to drop the sugar',
        compound: 'Natural sugars & low tannin',
        detail:
          'Bud-heavy Dianhong brews sweet and thick with very little astringency — an easy swap for a sweetened milk tea.',
      },
      {
        title: 'High polyphenol raw material',
        compound: 'Assamica polyphenols',
        detail:
          'Large-leaf Yunnan material starts with more polyphenols than small-leaf sinensis, which becomes a heavier theaflavin load after oxidation.',
      },
      {
        title: 'Forgiving to brew',
        compound: '—',
        detail:
          'Tolerates boiling water and long steeps without turning harsh, so it rarely ends up an unpleasant cup.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 2.5, resteeps: 2 },
      gongfu: { tempC: 95, timeSec: 12, gPer100ml: 5, resteeps: 8 },
      vessel: 'Gaiwan',
      note: 'Golden-bud grades go silky at slightly cooler water, around 90 °C.',
    },
    history:
      'Created in 1939 at Fengqing, when the Sino-Japanese war cut China off from its eastern tea regions and the government needed an exportable black tea from the southwest.',
    image: { commonsFile: null, query: 'Dianhong Yunnan black tea' },
  },
  {
    slug: 'nilgiri',
    name: 'Nilgiri Frost Tea',
    nativeName: 'நீலகிரி தேநீர்',
    category: 'black',
    summary:
      'Fragrant, gentle south Indian black. The winter "frost tea" picking is its most sought-after expression.',
    origin: { country: 'India', region: 'The Nilgiris, Tamil Nadu', regionId: 'nilgiri' },
    cultivation: {
      elevationM: [1000, 2500],
      climate: 'Two monsoons and near-freezing December–January nights',
      soil: 'Volcanic-origin, humus-rich hill soil',
      harvest: 'Year-round; the frost flush of December–February is the premium picking',
      plucking: 'Two leaves and a bud, largely hand-plucked including smallholder plots',
      notable:
        'Frost pushes the bush to concentrate sugars and aromatics in the leaf, giving an unusually smooth, perfumed cup.',
    },
    processing: ['Wither', 'Orthodox roll', 'Oxidise', 'Dry', 'Grade'],
    oxidationPct: 90,
    caffeineMgPer240ml: [45, 65],
    flavor: ['fragrant', 'brisk', 'lemon', 'soft'],
    aroma: 'Citrus blossom, dry grass',
    liquor: '#c07d2a',
    compounds: ['Theaflavins', 'Caffeine'],
    benefits: [
      {
        title: 'Low astringency',
        compound: 'Lower tannin',
        detail: 'Rarely turns bitter, so it suits people who find Assam or strong Ceylon harsh.',
      },
      {
        title: 'Holds up cold',
        compound: 'Low cream-down',
        detail:
          'Nilgiri famously stays clear when chilled instead of going cloudy, which is why it dominates the iced-tea trade.',
      },
      {
        title: 'Everyday flavonoids',
        compound: 'Black tea flavonoids',
        detail: 'Standard black-tea polyphenol profile, in a cup light enough to drink several times a day.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 2.5, resteeps: 1 },
      gongfu: { tempC: 90, timeSec: 20, gPer100ml: 4.5, resteeps: 4 },
      vessel: 'Any pot; excellent over ice',
      note: 'Brew strong and chill for iced tea — it will not cloud.',
    },
    history:
      'Planted by the British from the 1850s as a hill-station crop, the Nilgiris now run heavily on smallholder farmers selling green leaf to bought-leaf factories rather than on big estates.',
    image: { commonsFile: null, query: 'Nilgiri tea plantation' },
  },
  {
    slug: 'kenyan-ctc',
    name: 'Kenyan Highland CTC',
    nativeName: 'Chai ya Kenya',
    category: 'black',
    summary:
      'Bright coppery granules from the equator — the tea most likely to be in your supermarket teabag, and in Kenyan chai.',
    origin: { country: 'Kenya', region: 'Kericho & Nandi Hills', regionId: 'kericho' },
    cultivation: {
      elevationM: [1500, 2700],
      climate: 'Equatorial highland: 1,200–2,000 mm rain, no dormant season, big day–night swings',
      soil: 'Deep volcanic red soil over the Rift Valley shoulder',
      harvest: 'All 52 weeks, with quality peaks after the long rains',
      plucking: 'Two-and-a-bud, hand-plucked on smallholdings, machine-harvested on big estates',
      notable:
        'Over half of Kenya’s crop comes from roughly 600,000 smallholders who sell through KTDA factories — an unusually farmer-owned supply chain for a commodity tea.',
    },
    processing: ['Short wither', 'CTC: crush, tear, curl', 'Fast oxidation 60–90 min', 'Fluid-bed dry', 'Grade PF1/BP1'],
    oxidationPct: 100,
    caffeineMgPer240ml: [60, 90],
    flavor: ['bold', 'brisk', 'coppery', 'sweet finish'],
    aroma: 'Fresh malt, red fruit',
    liquor: '#a3390f',
    compounds: ['Theaflavins', 'Caffeine'],
    benefits: [
      {
        title: 'High theaflavin yield',
        compound: 'Theaflavins',
        detail:
          'The CTC process ruptures nearly every cell, so oxidation is complete and theaflavin levels are typically higher than in orthodox black tea.',
      },
      {
        title: 'Fast, complete extraction',
        compound: '—',
        detail: 'Granules give up their compounds in two minutes — more polyphenol per cup for less leaf.',
      },
      {
        title: 'Strong enough for milk and spice',
        compound: '—',
        detail:
          'Survives boiling with milk, ginger and cardamom, which is why East African and South Asian chai are built on it.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 150, gPer100ml: 2.5, resteeps: 0 },
      gongfu: null,
      vessel: 'Mug, teabag, or a pan for chai',
      note: 'Use less leaf than you think — CTC extracts hard and fast, and three minutes is already plenty.',
    },
    history:
      'First planted at Limuru in 1903, Kenya went from colonial estates to a smallholder-led industry after independence and is now the world’s largest exporter of black tea.',
    image: { commonsFile: 'File:Tea carpet plantation of Kericho highlands, in Kenya.jpg', query: 'Tea production in Kenya' },
  },
  {
    slug: 'earl-grey',
    name: 'Earl Grey',
    nativeName: '—',
    category: 'black',
    isBlend: true,
    summary:
      'Not an origin but a recipe: black tea scented with oil of bergamot, the sour Calabrian citrus.',
    origin: { country: 'Blend', region: 'Base usually Ceylon, Keemun or Assam', regionId: null },
    cultivation: {
      elevationM: null,
      climate: 'Depends on the base tea; the bergamot comes from the Ionian coast of Calabria, Italy',
      soil: '—',
      harvest: 'Bergamot is pressed November–February, at the base tea’s convenience',
      plucking: '—',
      notable:
        'Around 90% of the world’s bergamot grows on a single coastal strip in Calabria. Cheap Earl Greys use synthetic linalyl acetate instead of cold-pressed peel oil.',
    },
    processing: ['Make the black base', 'Cold-press bergamot peel', 'Spray or tumble the oil onto the leaf', 'Rest to let it settle'],
    oxidationPct: 95,
    caffeineMgPer240ml: [45, 75],
    flavor: ['bergamot', 'citrus', 'floral', 'brisk'],
    aroma: 'Bergamot peel, neroli, black tea malt',
    liquor: '#b45a1c',
    compounds: ['Theaflavins', 'Bergapten', 'Limonene', 'Caffeine'],
    benefits: [
      {
        title: 'Aromatherapy in a cup',
        compound: 'Linalyl acetate & limonene',
        detail:
          'Bergamot’s volatile oils are the most-studied citrus aromatics for mood and relaxation in inhalation research.',
      },
      {
        title: 'Black tea flavonoids',
        compound: 'Theaflavins',
        detail: 'The base tea contributes the usual black-tea polyphenols regardless of the scenting.',
      },
      {
        title: 'One real caution',
        compound: 'Bergapten',
        detail:
          'Bergamot oil contains bergapten, which at extreme intakes has been linked in case reports to muscle cramps and can interact with some medications. Normal drinking is fine; litres a day is not.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 180, gPer100ml: 2.5, resteeps: 1 },
      gongfu: null,
      vessel: 'Porcelain pot',
      note: 'Over-steeping drives off the bergamot and leaves only tannin. Three minutes, then take the leaf out.',
    },
    history:
      'Named for Charles Grey, 2nd Earl Grey and 1830s Prime Minister, on the strength of a story about a gifted Chinese blend that no one has ever verified. Twinings and Jacksons of Piccadilly both claim the original recipe.',
    image: { commonsFile: null, query: 'Earl Grey tea bergamot' },
  },
]
