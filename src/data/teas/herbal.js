export default [
  {
    slug: 'rooibos',
    name: 'Rooibos',
    nativeName: 'Rooibos · Aspalathus linearis',
    category: 'herbal',
    isTisane: true,
    summary:
      'A needle-leafed legume from one South African mountain range, oxidised until it turns red. Sweet, woody, caffeine-free.',
    origin: { country: 'South Africa', region: 'Cederberg Mountains, Western Cape', regionId: 'cederberg' },
    cultivation: {
      elevationM: [300, 900],
      climate: 'Mediterranean fynbos — 380 mm of winter rain, 45 °C summers, no irrigation',
      soil: 'Acidic, nutrient-poor sandstone sand',
      harvest: 'Summer, January to April',
      plucking: 'Shoots cut with sickles, bruised, then heaped to ferment',
      notable:
        'It grows commercially nowhere else on earth. Repeated attempts to establish it in Australia and the Americas have failed — it needs the Cederberg’s specific soil microbes and climate. Protected by EU geographical indication since 2021.',
    },
    processing: ['Cut and bruise the shoots', 'Heap and oxidise 8–24 h in the sun', 'Sun-dry', 'Steam-pasteurise', 'Sieve and grade'],
    oxidationPct: 90,
    caffeineMgPer240ml: [0, 0],
    flavor: ['woody', 'vanilla', 'sweet', 'honeyed'],
    aroma: 'Vanilla, dried hay, red cedar',
    liquor: '#b03e13',
    compounds: ['Aspalathin', 'Nothofagin', 'Quercetin'],
    benefits: [
      {
        title: 'Caffeine-free, all day',
        compound: '—',
        detail:
          'No caffeine at all, so it is the standard evening and pregnancy-safe hot drink across southern Africa. Also very low in tannin, so it does not block iron absorption the way tea does.',
      },
      {
        title: 'A flavonoid found almost nowhere else',
        compound: 'Aspalathin',
        detail:
          'Rooibos is the only known dietary source of aspalathin, a dihydrochalcone studied in animal and cell models for glucose metabolism and oxidative stress. Human evidence is thin.',
      },
      {
        title: 'Iron-friendly',
        compound: 'Low tannin',
        detail:
          'Unlike black or green tea, rooibos barely interferes with dietary iron uptake — one reason it is commonly given to children.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 420, gPer100ml: 2.5, resteeps: 1 },
      gongfu: null,
      vessel: 'Any pot; also excellent simmered with milk',
      note: 'You cannot over-brew it — there is no tannin to turn bitter. Ten minutes is fine.',
    },
    history:
      'Used by the Khoisan for centuries, commercialised by Benjamin Ginsberg in 1904, and turned into a real industry by Dr Pieter Nortier’s 1930s work on germinating its notoriously stubborn seed.',
    image: { commonsFile: null, query: 'rooibos tea Aspalathus linearis' },
  },
  {
    slug: 'chamomile',
    name: 'Chamomile',
    nativeName: 'Matricaria chamomilla · بابونج',
    category: 'herbal',
    isTisane: true,
    summary:
      'Dried daisy flower heads, apple-scented and honey-sweet — the world’s default bedtime infusion.',
    origin: { country: 'Egypt', region: 'Fayoum & the Nile Valley (also Croatia, Germany, Argentina)', regionId: 'fayoum' },
    cultivation: {
      elevationM: [0, 400],
      climate: 'Warm, dry growing season with irrigation; the plant is an annual and flowers fast',
      soil: 'Light, well-drained sandy loam',
      harvest: 'Flowers picked repeatedly through spring as each flush opens',
      plucking: 'Flower heads only, hand-picked or comb-harvested, then shade-dried',
      notable:
        'Two different plants share the name: German chamomile (Matricaria chamomilla), an annual grown for infusion, and Roman chamomile (Chamaemelum nobile), a perennial used more in essential oil. Almost all tea chamomile is German.',
    },
    processing: ['Harvest open flower heads', 'Shade or low-heat dry to 10% moisture', 'Sieve out stems', 'Grade whole flowers vs cut'],
    oxidationPct: 0,
    caffeineMgPer240ml: [0, 0],
    flavor: ['apple', 'honey', 'hay', 'floral'],
    aroma: 'Sweet apple, dried straw, faint bitterness',
    liquor: '#e0b83e',
    compounds: ['Apigenin', 'Bisabolol', 'Chamazulene'],
    benefits: [
      {
        title: 'The sleep herb with actual trials',
        compound: 'Apigenin',
        detail:
          'Apigenin binds benzodiazepine receptors in vitro, and randomised trials of chamomile extract report modest improvements in sleep quality — mostly in older adults and at extract doses higher than a teabag.',
      },
      {
        title: 'Anti-inflammatory in the gut',
        compound: 'Bisabolol & chamazulene',
        detail:
          'These are the compounds behind chamomile’s long use for cramping and indigestion, and the blue tint of its essential oil.',
      },
      {
        title: 'Allergy caution',
        compound: 'Asteraceae pollen',
        detail:
          'It is a daisy. People with severe ragweed, chrysanthemum or marigold allergy occasionally react to it, and it may add to the effect of sedatives and anticoagulants.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 300, gPer100ml: 1.5, resteeps: 1 },
      gongfu: null,
      vessel: 'Covered mug or a pot with a lid',
      note: 'Cover it while it steeps — the aromatic oils you want will otherwise leave with the steam.',
    },
    history:
      'Used in Egyptian, Greek and Roman medicine and named from the Greek khamaimelon, "earth apple", for its smell. Egypt is now the single largest exporter of dried flowers.',
    image: { commonsFile: null, query: 'chamomile tea flowers' },
  },
  {
    slug: 'peppermint',
    name: 'Peppermint',
    nativeName: 'Mentha × piperita',
    category: 'herbal',
    isTisane: true,
    summary:
      'A sterile hybrid of water mint and spearmint, grown from cuttings — sharp, cooling and unmistakable.',
    origin: { country: 'United States', region: 'Oregon, Washington & Idaho (also Egypt, India)', regionId: 'willamette' },
    cultivation: {
      elevationM: [0, 800],
      climate: 'Long summer days and cool nights; the crop is irrigated and hungry',
      soil: 'Rich, moist, deep loam — often reclaimed riverbed ground',
      harvest: 'Cut just before flowering, when menthol peaks; two cuts a season',
      plucking: 'Machine-mown, then either steam-distilled for oil or dried for leaf',
      notable:
        'Peppermint is a sterile hybrid, so every plant is a clone propagated from runners. Menthol content — 35–55% of the oil — depends heavily on when in the day and season it is cut.',
    },
    processing: ['Mow before flowering', 'Wilt in the field', 'Force-air dry at low heat', 'De-stem and cut'],
    oxidationPct: 0,
    caffeineMgPer240ml: [0, 0],
    flavor: ['menthol', 'cooling', 'sweet', 'sharp'],
    aroma: 'Menthol, green stem, faint pepper',
    liquor: '#c2cd6a',
    compounds: ['Menthol', 'Menthone', 'Rosmarinic acid'],
    benefits: [
      {
        title: 'Best evidence in IBS',
        compound: 'Menthol',
        detail:
          'Enteric-coated peppermint oil has repeatedly beaten placebo for irritable bowel symptoms in randomised trials. That is the oil in a capsule, not the tea — but the tea shares the active compound at a much lower dose.',
      },
      {
        title: 'Antispasmodic and decongestant',
        compound: 'Menthol',
        detail:
          'Menthol relaxes smooth muscle and triggers cold receptors, which is why the tea helps with a blocked nose and a tight stomach alike.',
      },
      {
        title: 'Reflux caution',
        compound: 'Menthol',
        detail:
          'The same muscle relaxation loosens the lower oesophageal sphincter, so peppermint can make heartburn and GERD worse.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 300, gPer100ml: 1.5, resteeps: 1 },
      gongfu: null,
      vessel: 'Covered mug; fresh leaves work as well as dried',
      note: 'Keep it covered. Uncovered, most of the menthol is gone before you drink it.',
    },
    history:
      'First described as a distinct plant in 1696 in England, and grown at industrial scale in the American Midwest and Pacific Northwest since the 1800s. Most of the world’s peppermint oil still comes from Oregon and Washington.',
    image: { commonsFile: null, query: 'peppermint tea leaves' },
  },
  {
    slug: 'hibiscus',
    name: 'Hibiscus (Karkadé)',
    nativeName: 'كركديه · Hibiscus sabdariffa',
    category: 'herbal',
    isTisane: true,
    summary:
      'Not the flower but the calyx — the fleshy sepal left after the bloom drops. Crimson, tart as cranberry, drunk hot in Egypt and iced in Mexico.',
    origin: { country: 'Egypt', region: 'Upper Egypt & Sudan (also Nigeria, Mexico, Thailand)', regionId: 'fayoum' },
    cultivation: {
      elevationM: [0, 900],
      climate: 'Hot tropical and subtropical; needs 4–8 months frost-free and tolerates poor soil',
      soil: 'Sandy, well-drained, low-fertility soil suits it fine',
      harvest: 'Calyces picked 2–3 weeks after flowering, October to January',
      plucking: 'Hand-picked calyx by calyx, seed pod pushed out, then sun-dried',
      notable:
        'Sudanese and Egyptian karkadé is the dark, deeply tart type; Mexican jamaica and Thai roselle are the same species grown for the same calyx.',
    },
    processing: ['Pick calyces', 'Core out the seed capsule', 'Sun-dry 3–5 days', 'Grade whole vs cut'],
    oxidationPct: 0,
    caffeineMgPer240ml: [0, 0],
    flavor: ['tart', 'cranberry', 'plum', 'sour'],
    aroma: 'Cranberry, red plum, faint rhubarb',
    liquor: '#a2103a',
    compounds: ['Anthocyanins', 'Hibiscus acid', 'Vitamin C'],
    benefits: [
      {
        title: 'Real blood-pressure evidence',
        compound: 'Anthocyanins',
        detail:
          'Meta-analyses of randomised trials find hibiscus tea lowers systolic blood pressure by a few mmHg on average. Small, but among the better-evidenced effects of any herbal infusion.',
      },
      {
        title: 'Deeply pigmented antioxidants',
        compound: 'Anthocyanins',
        detail: 'The colour is the compound — the same class of pigment found in blackcurrant and elderberry.',
      },
      {
        title: 'Two cautions',
        compound: 'Hibiscus acid',
        detail:
          'It can add to blood-pressure medication and may interact with some drugs; the acidity is also hard on tooth enamel, so rinse with water after a strong glass.',
      },
    ],
    brewing: {
      western: { tempC: 100, timeSec: 360, gPer100ml: 2, resteeps: 1 },
      gongfu: null,
      vessel: 'Glass — the colour is half the point',
      note: 'Cold-brew overnight for a sweeter, less sharp drink. In Egypt it is sweetened heavily and drunk hot in winter, iced in summer.',
    },
    history:
      'Native to West Africa and carried across the tropics; karkadé was reportedly the drink of the pharaohs and remains Egypt’s national beverage, served at weddings and to guests before anything else.',
    image: { commonsFile: null, query: 'hibiscus tea karkade' },
  },
]
