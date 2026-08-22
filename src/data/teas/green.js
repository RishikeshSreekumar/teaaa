export default [
  {
    slug: 'longjing',
    name: 'Longjing (Dragon Well)',
    nativeName: '西湖龍井',
    category: 'green',
    summary:
      'China’s most famous green tea: flat, sword-shaped leaves pressed by hand against a hot wok, tasting of chestnut and sweet peas.',
    origin: { country: 'China', region: 'West Lake, Hangzhou, Zhejiang', regionId: 'xihu' },
    cultivation: {
      elevationM: [100, 500],
      climate: 'Mild, humid Yangtze delta hills with heavy spring mist',
      soil: 'Sandy, quartz-bearing yellow soil that drains fast',
      harvest: 'Pre-Qingming (before 5 April) for the top grade, then Pre-Guyu to late April',
      plucking: 'One bud and one leaf, hand-plucked; a skilled picker manages ~600 g of finished tea a day',
      notable:
        'Only 168 km² around the West Lake may use the "Xihu Longjing" name; the Shi Feng, Long Jing and Meijiawu villages are the historic core.',
    },
    processing: [
      'Wither 6–12 h',
      'Qing guo: pan-fire at 200 °C to kill the enzymes',
      'Hand-press flat against the wok',
      'Rest in lime-cooled jars',
      'Hui guo: second, lower pan-firing',
    ],
    oxidationPct: 2,
    caffeineMgPer240ml: [25, 45],
    flavor: ['chestnut', 'sweet pea', 'toasted rice', 'buttery'],
    aroma: 'Roasted chestnut, fresh soybean, orchid at the top grades',
    liquor: '#c8cf7a',
    compounds: ['EGCG', 'L-theanine', 'Catechins'],
    benefits: [
      {
        title: 'Catechin-dense',
        compound: 'EGCG',
        detail:
          'Pan-firing halts oxidation while the catechins are still intact, so unoxidised greens carry the highest EGCG of any tea style.',
      },
      {
        title: 'Attention without the edge',
        compound: 'L-theanine + caffeine',
        detail:
          'Trials of the theanine–caffeine pair report improved sustained attention and reduced task-switching cost compared with caffeine alone.',
      },
      {
        title: 'Low in caffeine per cup',
        compound: 'Caffeine',
        detail:
          'Brewed at 80 °C for a short time, a cup lands around a third of a coffee — enough to drink through an afternoon.',
      },
    ],
    brewing: {
      western: { tempC: 80, timeSec: 120, gPer100ml: 2, resteeps: 2 },
      gongfu: { tempC: 80, timeSec: 25, gPer100ml: 3.5, resteeps: 4 },
      vessel: 'Tall glass — watch the leaves stand up and sink',
      note: 'The classic method is to drop leaves into a glass and top up water as you drink. Boiling water stews it.',
    },
    history:
      'Recorded since the Tang dynasty and made imperial by the Qianlong Emperor, who is said to have designated eighteen bushes in front of Hu Gong Temple as tribute trees. Those bushes are still there and still picked.',
    image: { commonsFile: null, query: 'Longjing tea leaves Dragon Well' },
  },
  {
    slug: 'biluochun',
    name: 'Bi Luo Chun',
    nativeName: '碧螺春',
    category: 'green',
    summary:
      'Tiny downy spirals — "green snail spring" — grown among fruit trees whose blossom perfume ends up in the leaf.',
    origin: { country: 'China', region: 'Dongting Mountain, Lake Tai, Jiangsu', regionId: 'dongting' },
    cultivation: {
      elevationM: [50, 300],
      climate: 'Lake-moderated, humid, mild winters',
      soil: 'Loose, fertile lakeside soil',
      harvest: 'Very early spring, mid-March onward — one of the first Chinese greens each year',
      plucking: 'One bud and one just-opening leaf; roughly 60,000 buds go into 500 g of tea',
      notable:
        'Bushes are interplanted with peach, apricot, plum and loquat. The tea absorbs the orchard’s floral volatiles as it grows and again as it dries.',
    },
    processing: ['Sort by hand', 'Pan-fire at high heat', 'Roll into spirals in the wok', 'Rub to raise the down', 'Low-heat dry'],
    oxidationPct: 2,
    caffeineMgPer240ml: [25, 40],
    flavor: ['fruit blossom', 'sweet', 'delicate', 'nutty'],
    aroma: 'Apricot flower, honeysuckle, light nuts',
    liquor: '#cbd68b',
    compounds: ['EGCG', 'L-theanine', 'Amino acids'],
    benefits: [
      {
        title: 'High amino-acid ratio',
        compound: 'L-theanine',
        detail:
          'Very early spring buds carry the season’s highest amino-acid content, which is why the cup tastes sweet rather than bitter.',
      },
      {
        title: 'Antioxidant load',
        compound: 'Catechins',
        detail: 'Downy buds are catechin-rich; the fine hairs visible in the cup are part of the leaf, not a defect.',
      },
      {
        title: 'Very gentle on the stomach',
        compound: 'Low extraction temperature',
        detail: 'Brewed at 75–80 °C it releases little tannin, so it sits lightly even without food.',
      },
    ],
    brewing: {
      western: { tempC: 78, timeSec: 90, gPer100ml: 2, resteeps: 2 },
      gongfu: { tempC: 78, timeSec: 20, gPer100ml: 3, resteeps: 4 },
      vessel: 'Glass, filled with water first',
      note: 'Pour the water in, then add the leaf — "shang tou fa" — because the buds are too fragile for a direct hit.',
    },
    history:
      'Known locally by a much earthier name until the Kangxi Emperor visited in 1699, found it unbecoming, and renamed it Bi Luo Chun. The polite name stuck.',
    image: { commonsFile: null, query: 'Biluochun green tea' },
  },
  {
    slug: 'huangshan-maofeng',
    name: 'Huangshan Mao Feng',
    nativeName: '黃山毛峰',
    category: 'green',
    summary:
      'Downy "fur peak" buds from the Yellow Mountains — clean, orchid-scented and famously easy to drink.',
    origin: { country: 'China', region: 'Huangshan, Anhui', regionId: 'huangshan' },
    cultivation: {
      elevationM: [700, 1200],
      climate: 'Cloud-covered peaks; the sun reaches the gardens only in short windows',
      soil: 'Mineral-rich weathered granite',
      harvest: 'Early April, before the Qingming festival',
      plucking: 'One bud with one leaf, picked in the morning while dew is still on it',
      notable:
        'Persistent mountain cloud filters the light, slowing photosynthesis and keeping the leaf tender and low in bitterness.',
    },
    processing: ['Wither briefly', 'Pan-fire to kill green', 'Light hand-roll', 'Slow charcoal bake to shape the "peaks"'],
    oxidationPct: 2,
    caffeineMgPer240ml: [25, 40],
    flavor: ['orchid', 'apricot', 'sweet corn', 'clean'],
    aroma: 'White orchid, fresh apricot',
    liquor: '#cdd682',
    compounds: ['EGCG', 'L-theanine', 'Catechins'],
    benefits: [
      {
        title: 'Cloud-grown amino acids',
        compound: 'L-theanine',
        detail:
          'Shade from constant cloud does naturally what shade cloth does in Japan — keeps theanine high and catechin bitterness low.',
      },
      {
        title: 'Polyphenol antioxidants',
        compound: 'EGCG',
        detail: 'A standard high-grade green tea catechin profile, dominated by EGCG.',
      },
      {
        title: 'Everyday drinkability',
        compound: '—',
        detail: 'Forgiving of slightly hot water, which makes it a good first loose-leaf green.',
      },
    ],
    brewing: {
      western: { tempC: 80, timeSec: 120, gPer100ml: 2, resteeps: 3 },
      gongfu: { tempC: 80, timeSec: 20, gPer100ml: 3.5, resteeps: 4 },
      vessel: 'Glass or gaiwan',
      note: 'Three infusions is normal; the second is usually the best.',
    },
    history:
      'Created around 1875 by the Xie Yu Da tea house, which took mountain leaf and gave it a lighter bake than the region’s existing teas. It has been on China’s "famous teas" list ever since.',
    image: { commonsFile: null, query: 'Huangshan Maofeng tea' },
  },
  {
    slug: 'gunpowder',
    name: 'Gunpowder',
    nativeName: '珠茶 Zhucha',
    category: 'green',
    summary:
      'Each leaf rolled into a tight pellet that unfurls in the pot. Sturdy, smoky-sweet, and the backbone of Maghrebi mint tea.',
    origin: { country: 'China', region: 'Zhejiang province', regionId: 'xihu' },
    cultivation: {
      elevationM: [200, 800],
      climate: 'Subtropical Zhejiang hills',
      soil: 'Red-yellow hill soil',
      harvest: 'Spring through summer; later pickings make the everyday grades',
      plucking: 'Two to three leaves, machine or hand',
      notable:
        'Pelletising was originally a shipping solution — tight balls travel and keep far better than open leaf, which is why this was the green tea that reached North Africa.',
    },
    processing: ['Wither', 'Steam or pan-fire', 'Roll into pellets', 'Dry hot enough to catch a faint smoke'],
    oxidationPct: 3,
    caffeineMgPer240ml: [35, 50],
    flavor: ['smoky', 'robust', 'mineral', 'sweet finish'],
    aroma: 'Toasted grain, faint smoke',
    liquor: '#b6c05c',
    compounds: ['EGCG', 'Catechins', 'Caffeine'],
    benefits: [
      {
        title: 'Keeps its antioxidants longer',
        compound: 'Catechins',
        detail:
          'The tight pellet exposes very little surface to air, so gunpowder stales far more slowly than open-leaf green tea.',
      },
      {
        title: 'More caffeine than delicate greens',
        compound: 'Caffeine',
        detail: 'Brewed hot and strong as it is in Morocco, it delivers a firmer lift than a Longjing.',
      },
      {
        title: 'Cheap route to green tea polyphenols',
        compound: 'EGCG',
        detail: 'By far the least expensive way to drink real green tea daily, which matters if the point is regular intake.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 150, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 85, timeSec: 25, gPer100ml: 4, resteeps: 5 },
      vessel: 'Anything — this is a robust tea',
      note: 'Give the pellets room; they expand several times over.',
    },
    history:
      'Exported from Zhejiang since the Tang dynasty and named by British traders for its resemblance to lead shot. Nineteenth-century trade routes made it the everyday tea of Morocco, Algeria and Mali.',
    image: { commonsFile: null, query: 'gunpowder green tea pellets' },
  },
  {
    slug: 'liuan-guapian',
    name: 'Liu An Gua Pian',
    nativeName: '六安瓜片',
    category: 'green',
    summary:
      'The only Chinese green made from a single leaf — no bud, no stem — pan-fired and then fanned over charcoal into "melon seeds".',
    origin: { country: 'China', region: 'Lu’an, Anhui', regionId: 'liuan' },
    cultivation: {
      elevationM: [400, 800],
      climate: 'Dabie Mountains: cool, wet, wide day–night temperature swing',
      soil: 'Sandy weathered rock',
      harvest: 'Around Guyu, late April — later than most famous greens',
      plucking: 'The second leaf only; buds and stems are stripped off by hand and discarded',
      notable:
        'Removing the bud is the whole point — the mature leaf has less amino acid and more polyphenol, giving a thicker, more bracing cup than a bud tea.',
    },
    processing: [
      'Strip buds and stems',
      'Pan-fire in two woks (sheng guo, shu guo)',
      'Basket-bake three times over charcoal',
      'Fan continuously between bakes',
    ],
    oxidationPct: 3,
    caffeineMgPer240ml: [30, 45],
    flavor: ['thick', 'toasted', 'vegetal', 'mineral'],
    aroma: 'Baked greens, chestnut shell, charcoal',
    liquor: '#bcc86a',
    compounds: ['EGCG', 'Catechins', 'Polyphenols'],
    benefits: [
      {
        title: 'Higher polyphenol, lower theanine',
        compound: 'Catechins',
        detail:
          'Mature leaf without buds shifts the balance toward polyphenols — a more bracing cup, and a bigger catechin dose per gram.',
      },
      {
        title: 'Traditional digestive use',
        compound: '—',
        detail:
          'Drunk after heavy meals in Anhui; the charcoal-baked character is culturally associated with settling the stomach, though evidence is anecdotal.',
      },
      {
        title: 'Robust to brewing mistakes',
        compound: '—',
        detail: 'The bake protects it — hotter water brings out toast rather than bitterness.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 150, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 85, timeSec: 20, gPer100ml: 4, resteeps: 5 },
      vessel: 'Glass or gaiwan',
      note: 'Leaves are large and flat — use a wide vessel so they can open.',
    },
    history:
      'A tribute tea by the Ming dynasty, and the tea the Chinese delegation sent to Henry Kissinger in 1971. Production nearly died out in the 20th century and was revived from the 1980s.',
    image: { commonsFile: null, query: 'Liu An Gua Pian tea' },
  },
  {
    slug: 'sencha',
    name: 'Sencha',
    nativeName: '煎茶',
    category: 'green',
    summary:
      'Japan’s everyday tea and about 60% of its crop — steamed, not pan-fired, so it tastes green, marine and bright.',
    origin: { country: 'Japan', region: 'Shizuoka, Kagoshima, Mie', regionId: 'shizuoka' },
    cultivation: {
      elevationM: [50, 800],
      climate: 'Temperate maritime with a wet early summer',
      soil: 'Volcanic ash and alluvial slope soil',
      harvest: 'Ichibancha (first flush) late April–May; nibancha in June',
      plucking: 'Machine-harvested on most estates; hand-picked for competition grades',
      notable:
        'Fukamushi ("deep-steamed") sencha is steamed 60–120 seconds instead of 30, breaking the leaf smaller for a cloudier, sweeter, faster-brewing cup.',
    },
    processing: ['Steam 30–60 s', 'Cool and roll', 'Roll again with heat', 'Shape into needles', 'Final dry (hiire)'],
    oxidationPct: 0,
    caffeineMgPer240ml: [30, 50],
    flavor: ['grassy', 'marine', 'citrus', 'astringent'],
    aroma: 'Cut grass, nori, lime leaf',
    liquor: '#a9c34e',
    compounds: ['EGCG', 'L-theanine', 'Vitamin C'],
    benefits: [
      {
        title: 'Steaming preserves more catechin',
        compound: 'EGCG',
        detail:
          'Japanese steam-fixing deactivates the oxidative enzymes faster than pan-firing, which is why sencha typically tests higher in EGCG than Chinese pan-fired greens.',
      },
      {
        title: 'Vitamin C survives',
        compound: 'Ascorbic acid',
        detail: 'Green tea retains appreciable vitamin C, which oxidation destroys in black tea. Brew below 80 °C to keep it.',
      },
      {
        title: 'Part of a much-studied diet',
        compound: 'Green tea polyphenols',
        detail:
          'Large Japanese cohort studies associate several cups of green tea a day with lower cardiovascular mortality — observational, not causal.',
      },
    ],
    brewing: {
      western: { tempC: 75, timeSec: 60, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 70, timeSec: 30, gPer100ml: 4, resteeps: 4 },
      vessel: 'Kyusu with a fine mesh',
      note: 'Second infusion: hotter water, ten seconds only. Squeeze out every last drop — the final drips are the sweetest.',
    },
    history:
      'Invented in 1738 by Nagatani Soen, who worked out how to steam and roll leaf into needles instead of making the pan-fried or powdered teas that came before. Sencha displaced almost everything else within a century.',
    image: { commonsFile: null, query: 'sencha Japanese green tea' },
  },
  {
    slug: 'gyokuro',
    name: 'Gyokuro',
    nativeName: '玉露',
    category: 'green',
    summary:
      '"Jade dew" — shaded for three weeks before picking, giving a thick, sweet, almost broth-like green with no bite at all.',
    origin: { country: 'Japan', region: 'Uji (Kyoto), Yame, Asahina', regionId: 'uji' },
    cultivation: {
      elevationM: [50, 300],
      climate: 'Humid river valleys where fog acts as natural shade',
      soil: 'Alluvial loam, heavily fertilised to feed the shaded bush',
      harvest: 'First flush only, late April to May',
      plucking: 'One bud and two leaves, hand-plucked on the best plots',
      notable:
        'Shaded 20+ days under reed screens or black netting cutting 70–90% of light. The plant compensates by keeping theanine instead of converting it into catechins — sweetness up, bitterness down, chlorophyll way up.',
    },
    processing: ['Shade 20+ days', 'Steam 15–30 s', 'Roll and dry in stages', 'Shape into fine dark needles'],
    oxidationPct: 0,
    caffeineMgPer240ml: [50, 90],
    flavor: ['umami', 'sweet', 'marine', 'buttery'],
    aroma: 'Steamed spinach, nori, cream',
    liquor: '#8fbf3a',
    compounds: ['L-theanine', 'EGCG', 'Chlorophyll', 'Caffeine'],
    benefits: [
      {
        title: 'The highest theanine of any tea',
        compound: 'L-theanine',
        detail:
          'Shading can double amino-acid content versus unshaded sencha. Theanine is the compound behind tea’s characteristic calm-alert state.',
      },
      {
        title: 'Caffeine that behaves',
        compound: 'Caffeine + theanine',
        detail:
          'Gyokuro is high in caffeine yet rarely feels jittery, because it arrives with an unusually large theanine load alongside it.',
      },
      {
        title: 'Chlorophyll and carotenoids',
        compound: 'Chlorophyll',
        detail: 'The deep jade colour is a real pigment increase from shading, not a processing trick.',
      },
    ],
    brewing: {
      western: { tempC: 60, timeSec: 150, gPer100ml: 3, resteeps: 3 },
      gongfu: { tempC: 55, timeSec: 45, gPer100ml: 6, resteeps: 4 },
      vessel: 'Small kyusu or shiboridashi',
      note: 'Water above 70 °C ruins it — you are extracting amino acids, not tannins. Serve in tiny 30 ml portions.',
    },
    history:
      'Developed in Uji around 1835 by Yamamoto Kahei, who applied matcha’s shading tradition to leaf tea. It remains the most expensive category of Japanese leaf tea.',
    image: { commonsFile: null, query: 'gyokuro tea' },
  },
  {
    slug: 'matcha',
    name: 'Matcha',
    nativeName: '抹茶',
    category: 'green',
    summary:
      'Shade-grown leaf, de-veined and stone-ground into powder. You drink the whole leaf, whisked into suspension.',
    origin: { country: 'Japan', region: 'Uji, Nishio, Yame', regionId: 'uji' },
    cultivation: {
      elevationM: [30, 400],
      climate: 'Temperate, with shading structures built over the fields each spring',
      soil: 'Alluvial and volcanic soils, heavily amended',
      harvest: 'First flush only for ceremonial grade, May',
      plucking: 'Hand-plucked top buds for ceremonial grade; later flushes and machine picking for culinary',
      notable:
        'Shaded 20–30 days, then steamed and dried without rolling to make tencha. Veins and stems are blown out, and the remaining leaf flesh is ground on granite mills at ~30 g per hour.',
    },
    processing: ['Shade 20–30 days', 'Steam', 'Dry flat as tencha (no rolling)', 'Remove stem and vein', 'Stone-grind to 5–10 µm'],
    oxidationPct: 0,
    caffeineMgPer240ml: [60, 130],
    flavor: ['umami', 'creamy', 'grassy', 'bittersweet'],
    aroma: 'Sweet hay, spinach, cocoa butter',
    liquor: '#77b02b',
    compounds: ['L-theanine', 'EGCG', 'Chlorophyll', 'Caffeine'],
    benefits: [
      {
        title: 'You ingest the whole leaf',
        compound: 'EGCG',
        detail:
          'Infused tea leaves most of its solids in the pot. With matcha the leaf itself is consumed, so a serving delivers several times the catechins and fibre of a steeped cup.',
      },
      {
        title: 'Sustained, even energy',
        compound: 'L-theanine + caffeine',
        detail:
          'The shaded leaf’s theanine load is why matcha is the classic monastic tea for long meditation — alert without agitation.',
      },
      {
        title: 'Worth knowing',
        compound: 'Whole-leaf intake',
        detail:
          'Consuming whole leaf also means consuming whatever the leaf accumulated. Buy tested, reputable matcha, and treat several servings a day as a real caffeine dose.',
      },
    ],
    brewing: {
      western: { tempC: 75, timeSec: 0, gPer100ml: 2, resteeps: 0 },
      gongfu: null,
      vessel: 'Chawan bowl and a bamboo chasen whisk',
      note: 'Sift 2 g, add 60 ml of 75 °C water, whisk in a fast W motion until foamed. Usucha (thin) is 2 g / 70 ml; koicha (thick) is 4 g / 30 ml.',
    },
    history:
      'Powdered tea came from Song China with the monk Eisai in 1191 and died out in China while Japan built a 400-year ceremonial tradition around it, codified by Sen no Rikyū in the 16th century.',
    image: { commonsFile: null, query: 'matcha bowl whisk' },
  },
  {
    slug: 'kabusecha',
    name: 'Kabusecha',
    nativeName: 'かぶせ茶',
    category: 'green',
    summary:
      'The middle path between sencha and gyokuro — shaded for about a week, so it keeps sencha’s freshness and borrows gyokuro’s sweetness.',
    origin: { country: 'Japan', region: 'Mie & Kyoto prefectures', regionId: 'uji' },
    cultivation: {
      elevationM: [50, 400],
      climate: 'Temperate maritime',
      soil: 'Volcanic and alluvial',
      harvest: 'First flush, May',
      plucking: 'Machine or hand, two leaves and a bud',
      notable:
        'Shade cloth laid directly on the bushes ("kabuse" = covered) for 7–10 days — a third of gyokuro’s shading, at a fraction of the labour and price.',
    },
    processing: ['Shade 7–10 days', 'Steam', 'Roll', 'Dry', 'Final firing'],
    oxidationPct: 0,
    caffeineMgPer240ml: [40, 65],
    flavor: ['umami', 'sweet grass', 'mild', 'smooth'],
    aroma: 'Sweet grass, edamame',
    liquor: '#93bd39',
    compounds: ['L-theanine', 'EGCG', 'Chlorophyll'],
    benefits: [
      {
        title: 'Shading benefits, everyday price',
        compound: 'L-theanine',
        detail: 'A week of shade meaningfully raises theanine without gyokuro’s cost or its fussy brewing.',
      },
      {
        title: 'Balanced catechin profile',
        compound: 'EGCG',
        detail: 'Less shading means catechins are less suppressed than in gyokuro — more antioxidant, still low bitterness.',
      },
      {
        title: 'Wide brewing window',
        compound: '—',
        detail: 'Happy anywhere from 60 to 80 °C, unlike gyokuro which punishes hot water.',
      },
    ],
    brewing: {
      western: { tempC: 70, timeSec: 90, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 65, timeSec: 40, gPer100ml: 4.5, resteeps: 4 },
      vessel: 'Kyusu',
      note: 'Treat it as a forgiving gyokuro: cooler and slower than sencha, but it will not sulk if you miss.',
    },
    history:
      'A 20th-century Japanese answer to a market that wanted gyokuro’s character at sencha’s price. Mie prefecture is now its main producer.',
    image: { commonsFile: 'File:Green tea kabuse-cha.jpg', query: 'kabusecha shaded tea leaves' },
  },
  {
    slug: 'genmaicha',
    name: 'Genmaicha',
    nativeName: '玄米茶',
    category: 'green',
    summary:
      'Green tea blended with roasted and popped brown rice — nutty, savoury and famously comforting.',
    origin: { country: 'Japan', region: 'Nationwide; base tea usually Shizuoka bancha or sencha', regionId: 'shizuoka' },
    cultivation: {
      elevationM: [50, 600],
      climate: 'Temperate maritime',
      soil: 'Volcanic and alluvial',
      harvest: 'Later flushes — this is a tea built from everyday leaf',
      plucking: 'Machine-harvested',
      notable:
        'The rice is soaked, steamed, dried and roasted until some grains pop like tiny popcorn, then blended roughly 1:1 with the leaf.',
    },
    processing: ['Make bancha or sencha', 'Soak, steam and roast brown rice', 'Blend ~50:50', 'Sometimes add matcha powder'],
    oxidationPct: 0,
    caffeineMgPer240ml: [15, 30],
    flavor: ['toasted rice', 'nutty', 'savoury', 'mild'],
    aroma: 'Popcorn, toasted grain, green tea underneath',
    liquor: '#c9b95c',
    compounds: ['EGCG', 'Caffeine', 'Starch-derived aromatics'],
    benefits: [
      {
        title: 'Half the caffeine by dilution',
        compound: 'Caffeine',
        detail:
          'Half the volume is rice, so a cup carries roughly half the caffeine of straight sencha. A common evening choice.',
      },
      {
        title: 'Easy on an empty stomach',
        compound: '—',
        detail:
          'The rice softens green tea’s astringency, which is why it is the standard tea served with a light meal or during fasting periods.',
      },
      {
        title: 'Still a real green tea',
        compound: 'EGCG',
        detail: 'The leaf half retains its usual catechins — this is dilution, not decaffeination.',
      },
    ],
    brewing: {
      western: { tempC: 85, timeSec: 60, gPer100ml: 3, resteeps: 2 },
      gongfu: null,
      vessel: 'Kyusu or a mug with a basket',
      note: 'Hotter water than sencha — you want the roasted rice to speak. Steep short; the rice can turn porridge-y.',
    },
    history:
      'Originally a way to stretch expensive tea with cheap grain in wartime and post-war Japan. It stopped being a poverty tea decades ago and is now sold on its own merits everywhere.',
    image: { commonsFile: null, query: 'genmaicha tea' },
  },
  {
    slug: 'hojicha',
    name: 'Hojicha',
    nativeName: 'ほうじ茶',
    category: 'green',
    summary:
      'Green tea roasted in a porcelain pot until it turns reddish-brown — caramel, wood and almost no caffeine or bitterness.',
    origin: { country: 'Japan', region: 'Kyoto (origin), now nationwide', regionId: 'uji' },
    cultivation: {
      elevationM: [50, 600],
      climate: 'Temperate maritime',
      soil: 'Volcanic and alluvial',
      harvest: 'Later flushes; often made from bancha, stems (kukicha) or leftover leaf',
      plucking: 'Machine-harvested mature leaf and stem',
      notable:
        'Roasting at 150–200 °C drives off much of the caffeine and breaks down catechins, which is exactly why it is the tea given to children and to the elderly in Japan.',
    },
    processing: ['Start from bancha, sencha or kukicha', 'Roast at 150–200 °C in a rotating drum', 'Cool fast to fix the aroma'],
    oxidationPct: 0,
    caffeineMgPer240ml: [7, 20],
    flavor: ['roasted', 'caramel', 'woody', 'smooth'],
    aroma: 'Toasted barley, caramel, warm wood',
    liquor: '#a15f23',
    compounds: ['Pyrazines', 'Reduced catechins', 'Low caffeine'],
    benefits: [
      {
        title: 'Genuinely low caffeine',
        compound: 'Caffeine',
        detail:
          'Roasting sublimates a large part of the caffeine, leaving one of the lowest-caffeine true teas — often under 20 mg a cup.',
      },
      {
        title: 'Very low astringency',
        compound: 'Degraded catechins',
        detail:
          'Heat breaks down the catechins that cause bitterness, giving a cup that is easy after a heavy meal or late at night.',
      },
      {
        title: 'Roast aromatics',
        compound: 'Pyrazines',
        detail:
          'The same Maillard-derived compounds that make coffee and toast smell good; small studies link their inhalation to relaxation.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 45, gPer100ml: 3, resteeps: 2 },
      gongfu: null,
      vessel: 'Any pot — this one likes boiling-adjacent water',
      note: 'One of the few Japanese greens you brew hot and fast. Excellent as a latte base.',
    },
    history:
      'Invented in 1920s Kyoto by a merchant who roasted unsold stems and older leaf rather than throw them out. It became a staple within a decade.',
    image: { commonsFile: null, query: 'hojicha roasted green tea' },
  },
  {
    slug: 'bancha',
    name: 'Bancha',
    nativeName: '番茶',
    category: 'green',
    summary:
      'The "ordinary" Japanese tea: later-harvest leaves and stems, coarse, straw-sweet, and drunk by the potful all day.',
    origin: { country: 'Japan', region: 'Nationwide', regionId: 'shizuoka' },
    cultivation: {
      elevationM: [50, 600],
      climate: 'Temperate maritime',
      soil: 'Volcanic and alluvial',
      harvest: 'Second, third and autumn flushes — after sencha has taken the best leaf',
      plucking: 'Machine, taking larger mature leaves and stems',
      notable:
        'Mature leaves have spent longer photosynthesising, so they carry more minerals and less caffeine and theanine than young buds.',
    },
    processing: ['Steam', 'Roll', 'Dry', 'Sort out large leaf and stem'],
    oxidationPct: 0,
    caffeineMgPer240ml: [10, 25],
    flavor: ['straw', 'mild', 'hay', 'faintly sweet'],
    aroma: 'Dry hay, warm straw',
    liquor: '#cbbd63',
    compounds: ['Minerals', 'Low caffeine', 'Catechins'],
    benefits: [
      {
        title: 'A tea you can drink all day',
        compound: 'Caffeine',
        detail: 'Low enough in caffeine that Japanese households serve it to children and with every evening meal.',
      },
      {
        title: 'Mineral-rich mature leaf',
        compound: 'Calcium, potassium',
        detail: 'Older leaves accumulate more minerals than buds — part of why bancha tastes broader and rounder.',
      },
      {
        title: 'Everyday hydration',
        compound: '—',
        detail: 'Cheap, unfussy and low in caffeine, which makes it a realistic replacement for plain water at meals.',
      },
    ],
    brewing: {
      western: { tempC: 90, timeSec: 60, gPer100ml: 3, resteeps: 3 },
      gongfu: null,
      vessel: 'Large kyusu or a houbin',
      note: 'Generous leaf, hot water, short steep. Also brews well cold overnight.',
    },
    history:
      'The tea of Japanese daily life for centuries and the base for both hojicha and genmaicha. Regional versions like Kyoto’s kyobancha are lightly smoked and taste nothing like the standard.',
    image: { commonsFile: null, query: 'bancha Japanese tea' },
  },
  {
    slug: 'korean-nokcha',
    name: 'Korean Nokcha (Jakseol)',
    nativeName: '녹차 · 작설차',
    category: 'green',
    summary:
      'Hand-made Korean green from small temple-adjacent gardens — pan-fired like Chinese tea, but rounder and quieter.',
    origin: { country: 'South Korea', region: 'Boseong, Hadong & Jeju', regionId: 'boseong' },
    cultivation: {
      elevationM: [100, 700],
      climate: 'Coastal and river-valley Korea; cold winters, misty springs',
      soil: 'Sandy loam over granite, especially along the Seomjin river',
      harvest: 'Graded strictly by picking date: ujeon (before 20 April), sejak, jungjak, daejak',
      plucking: 'Hand-plucked, tiny buds for ujeon — "jakseol" means sparrow’s tongue, for their shape',
      notable:
        'Hadong’s wild-growing bushes descend from seed reportedly planted in 828 CE and are cultivated with minimal intervention on steep river slopes.',
    },
    processing: ['Wither briefly', 'Pan-fire by hand in an iron cauldron', 'Hand-roll on a mat', 'Repeat up to nine times', 'Dry'],
    oxidationPct: 2,
    caffeineMgPer240ml: [20, 40],
    flavor: ['nutty', 'gentle', 'sweet corn', 'mineral'],
    aroma: 'Warm chestnut, wildflower, faint smoke',
    liquor: '#c3cd76',
    compounds: ['EGCG', 'L-theanine', 'Catechins'],
    benefits: [
      {
        title: 'Very low bitterness',
        compound: 'L-theanine',
        detail: 'Early ujeon grades are almost all bud, sweet and thick, with minimal catechin bite.',
      },
      {
        title: 'Minimal-intervention farming',
        compound: '—',
        detail:
          'Much of Hadong’s crop grows semi-wild without irrigation or heavy inputs, so residues are typically very low.',
      },
      {
        title: 'Standard green tea antioxidants',
        compound: 'EGCG',
        detail: 'Pan-firing keeps the catechin profile intact, comparable to Chinese greens.',
      },
    ],
    brewing: {
      western: { tempC: 70, timeSec: 120, gPer100ml: 2.5, resteeps: 3 },
      gongfu: { tempC: 70, timeSec: 40, gPer100ml: 4, resteeps: 4 },
      vessel: 'Dawan bowl or a small pot; traditionally poured through a cooling bowl (sukwoo)',
      note: 'Korean practice cools the water in a separate vessel first — aim for 60–70 °C on ujeon grades.',
    },
    history:
      'Tea arrived with Buddhism in the 7th century and nearly vanished under Joseon-era Confucian reform, surviving in temples. The monk Cho-ui revived it in the 1800s; Boseong’s terraced estates date from the 1930s.',
    image: { commonsFile: null, query: 'Boseong green tea field Korea' },
  },
  {
    slug: 'moroccan-mint',
    name: 'Moroccan Mint (Atay)',
    nativeName: 'أتاي · الشاي بالنعناع',
    category: 'green',
    summary:
      'Not a leaf but a ritual: Chinese gunpowder green, fresh spearmint and sugar, poured from height into small glasses.',
    origin: { country: 'Morocco', region: 'Meknès & the Saïs plain (mint); tea imported from Zhejiang', regionId: 'meknes' },
    cultivation: {
      elevationM: [400, 900],
      climate: 'Mediterranean — hot dry summers, irrigated mint gardens',
      soil: 'Irrigated alluvial plain soil',
      harvest: 'Mint cut through the warm months; the tea arrives by ship',
      plucking: 'Mint is cut by hand in bunches, sold fresh the same day',
      notable:
        'Nana mint (Mentha spicata var. nanah) is a specific Moroccan spearmint — sweeter and less menthol-sharp than the peppermint used elsewhere.',
    },
    processing: [
      'Rinse the gunpowder leaf with hot water and discard',
      'Steep the leaf with sugar',
      'Add a fistful of fresh mint',
      'Pour back and forth to aerate',
      'Serve from height to build foam',
    ],
    oxidationPct: 3,
    caffeineMgPer240ml: [25, 45],
    flavor: ['mint', 'sweet', 'green tea', 'refreshing'],
    aroma: 'Spearmint, hot sugar, green leaf',
    liquor: '#a8bb52',
    compounds: ['Carvone', 'EGCG', 'Caffeine'],
    benefits: [
      {
        title: 'Digestive tradition',
        compound: 'Spearmint oils',
        detail:
          'Served after every meal across the Maghreb; spearmint is one of the better-studied herbs for easing bloating and indigestion.',
      },
      {
        title: 'Spearmint and hormones',
        compound: 'Carvone / spearmint infusion',
        detail:
          'Small trials have reported spearmint tea lowering free testosterone in women with PCOS. Interesting, small-scale, and not a treatment.',
      },
      {
        title: 'The sugar caveat',
        compound: 'Sucrose',
        detail:
          'Traditionally very sweet — a glass can carry two or three teaspoons. The tea and mint are healthful; the sugar load is the part to moderate.',
      },
    ],
    brewing: {
      western: { tempC: 95, timeSec: 240, gPer100ml: 2, resteeps: 2 },
      gongfu: null,
      vessel: 'Berrad — a long-spouted metal teapot',
      note: 'Pour the first glass back into the pot two or three times to mix, then pour from 30 cm up to raise the foam crown.',
    },
    history:
      'Green tea reached Morocco through 18th–19th century trade — one persistent account credits British merchants diverting Baltic-bound cargo during the Crimean War. Within a generation mint tea became the country’s emblem of hospitality.',
    image: { commonsFile: 'File:Moroccan Mint Tea with Dates at Zawiya Perspective.jpg', query: 'Moroccan mint tea pouring' },
  },
]
