// Growing regions, with coordinates used by the origin map.
// lat/lng are decimal degrees; the map projects them equirectangularly.
export const regions = [
  // ── India / Nepal ──────────────────────────────────────────────────────────
  {
    id: 'assam',
    name: 'Assam',
    country: 'India',
    lat: 26.7,
    lng: 94.2,
    blurb:
      'The Brahmaputra floodplain — hot, wet, barely above sea level. Home of Camellia sinensis var. assamica and the world’s largest contiguous tea region.',
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    country: 'India',
    lat: 27.04,
    lng: 88.26,
    blurb:
      'Steep Himalayan foothill gardens at 600–2,000 m. Chinese-varietal bushes, thin air and mist give the muscatel character no other region reproduces.',
  },
  {
    id: 'nilgiri',
    name: 'The Nilgiris',
    country: 'India',
    lat: 11.41,
    lng: 76.7,
    blurb:
      'The "Blue Mountains" of south India. Frost in winter concentrates the leaf; harvest runs year-round thanks to two monsoons.',
  },
  {
    id: 'ilam',
    name: 'Ilam',
    country: 'Nepal',
    lat: 26.91,
    lng: 87.93,
    blurb:
      'The same Himalayan ridge as Darjeeling, one border over. Mostly smallholder cooperatives working Chinese varietals.',
  },
  // ── Sri Lanka ──────────────────────────────────────────────────────────────
  {
    id: 'uva',
    name: 'Uva',
    country: 'Sri Lanka',
    lat: 6.87,
    lng: 81.06,
    blurb:
      'The dry-season winds off the eastern slopes stress the bushes in July–September, producing Ceylon’s most aromatic, menthol-edged cup.',
  },
  {
    id: 'nuwaraeliya',
    name: 'Nuwara Eliya',
    country: 'Sri Lanka',
    lat: 6.97,
    lng: 80.77,
    blurb:
      'Ceylon’s highest district, near 2,000 m, with cool nights and eucalyptus forest. The lightest, briskest Ceylon teas.',
  },
  // ── China ──────────────────────────────────────────────────────────────────
  {
    id: 'xihu',
    name: 'West Lake, Hangzhou',
    country: 'China',
    lat: 30.23,
    lng: 120.1,
    blurb:
      'Zhejiang hills around the West Lake. Protected-origin home of Longjing; the Shi Feng (Lion Peak) plots are the most prized.',
  },
  {
    id: 'dongting',
    name: 'Dongting Mountain, Suzhou',
    country: 'China',
    lat: 31.1,
    lng: 120.4,
    blurb:
      'Islands and peninsulas in Lake Tai, Jiangsu. Tea bushes are interplanted with peach, plum and loquat — the fruit blossom scent ends up in the leaf.',
  },
  {
    id: 'huangshan',
    name: 'Huangshan, Anhui',
    country: 'China',
    lat: 30.13,
    lng: 118.16,
    blurb:
      'The Yellow Mountains: granite peaks, near-permanent cloud, 700–1,200 m gardens. Source of Mao Feng and neighbour to Keemun.',
  },
  {
    id: 'liuan',
    name: 'Lu’an, Anhui',
    country: 'China',
    lat: 31.75,
    lng: 116.52,
    blurb:
      'Dabie Mountains. Famous for the only Chinese green made from a single leaf with bud and stem removed.',
  },
  {
    id: 'qimen',
    name: 'Qimen (Keemun), Anhui',
    country: 'China',
    lat: 29.86,
    lng: 117.72,
    blurb:
      'A county of red soil and river fog that only began making black tea in 1875 — and within twenty years was supplying English breakfast blends.',
  },
  {
    id: 'wuyi',
    name: 'Wuyi Mountains, Fujian',
    country: 'China',
    lat: 27.72,
    lng: 117.68,
    blurb:
      'UNESCO-listed cliffs and ravines. Bushes rooted in weathered volcanic rock give the yan yun — "rock rhyme" — mineral finish.',
  },
  {
    id: 'tongmu',
    name: 'Tongmu Pass, Fujian',
    country: 'China',
    lat: 27.75,
    lng: 117.72,
    blurb:
      'A protected valley inside the Wuyi reserve, and the birthplace of black tea itself in the 1600s. Pinewood smoke-drying began here.',
  },
  {
    id: 'anxi',
    name: 'Anxi, Fujian',
    country: 'China',
    lat: 25.06,
    lng: 118.19,
    blurb:
      'Rolling 600–1,000 m county that gave the world Tieguanyin, and the rolled-ball oolong style now copied across Taiwan.',
  },
  {
    id: 'fuding',
    name: 'Fuding, Fujian',
    country: 'China',
    lat: 27.2,
    lng: 120.22,
    blurb:
      'Coastal north-east Fujian. The Da Bai ("big white") cultivar grown here carries the thick silver down that defines white tea.',
  },
  {
    id: 'fenghuang',
    name: 'Phoenix Mountain, Guangdong',
    country: 'China',
    lat: 23.9,
    lng: 116.6,
    blurb:
      'Chaozhou’s Wudong ridge, where single ancient trees — some over 200 years old — are picked and processed individually.',
  },
  {
    id: 'yunnan',
    name: 'Yunnan',
    country: 'China',
    lat: 22.6,
    lng: 100.8,
    blurb:
      'Tea’s botanical birthplace. Broad-leaf assamica grows here as forest trees, some centuries old, across Lincang, Menghai and Yiwu.',
  },
  {
    id: 'junshan',
    name: 'Junshan Island, Hunan',
    country: 'China',
    lat: 29.42,
    lng: 113.02,
    blurb:
      'A single small island in Lake Dongting. Annual yellow-tea output is measured in hundreds of kilograms, not tonnes.',
  },
  {
    id: 'mengding',
    name: 'Mengding Mountain, Sichuan',
    country: 'China',
    lat: 30.15,
    lng: 103.13,
    blurb:
      'Traditionally held to be where tea was first deliberately cultivated, around the 1st century BCE. Persistently misty at 1,000–1,400 m.',
  },
  {
    id: 'anhua',
    name: 'Anhua, Hunan',
    country: 'China',
    lat: 28.38,
    lng: 111.21,
    blurb:
      'Home of the compressed brick teas that travelled the horse-and-tea roads to the northwest frontier.',
  },
  {
    id: 'wuzhou',
    name: 'Wuzhou, Guangxi',
    country: 'China',
    lat: 23.48,
    lng: 111.28,
    blurb:
      'Liu Bao’s home. Baskets of dark tea shipped down the Xi River to the tin miners of Malaya, and matured in the humid holds on the way.',
  },
  // ── Japan / Korea / Taiwan ─────────────────────────────────────────────────
  {
    id: 'uji',
    name: 'Uji, Kyoto',
    country: 'Japan',
    lat: 34.88,
    lng: 135.8,
    blurb:
      'River-fog valley south of Kyoto, cultivating tea since the 1200s. The shading techniques behind matcha and gyokuro were perfected here.',
  },
  {
    id: 'shizuoka',
    name: 'Shizuoka',
    country: 'Japan',
    lat: 34.98,
    lng: 138.38,
    blurb:
      'Japan’s volume heartland — roughly a third of the national crop — on slopes between Mt Fuji and the Pacific.',
  },
  {
    id: 'kagoshima',
    name: 'Kagoshima',
    country: 'Japan',
    lat: 31.6,
    lng: 130.56,
    blurb:
      'Subtropical southern Kyushu with volcanic ash soil. Earliest first flush in Japan and the most mechanised, cultivar-diverse fields.',
  },
  {
    id: 'boseong',
    name: 'Boseong',
    country: 'South Korea',
    lat: 34.77,
    lng: 127.08,
    blurb:
      'Terraced coastal hills in South Jeolla. Korea’s tea culture is temple-rooted and its greens are picked in graded early flushes.',
  },
  {
    id: 'alishan',
    name: 'Alishan, Chiayi',
    country: 'Taiwan',
    lat: 23.51,
    lng: 120.8,
    blurb:
      'High-mountain gardens at 1,000–1,600 m. Cold nights and heavy cloud slow growth, thicken the leaf and sweeten the cup.',
  },
  {
    id: 'dongding',
    name: 'Dong Ding, Nantou',
    country: 'Taiwan',
    lat: 23.73,
    lng: 120.68,
    blurb:
      'Lugu township, where Fujian settlers planted Qing-era cuttings. The benchmark for medium-roast Taiwanese oolong.',
  },
  {
    id: 'hsinchu',
    name: 'Hsinchu & Miaoli',
    country: 'Taiwan',
    lat: 24.6,
    lng: 120.97,
    blurb:
      'Low hills where growers deliberately let leafhoppers chew the crop — the bug-bitten leaf becomes Oriental Beauty.',
  },
  // ── Africa & elsewhere ─────────────────────────────────────────────────────
  {
    id: 'kericho',
    name: 'Kericho',
    country: 'Kenya',
    lat: -0.37,
    lng: 35.28,
    blurb:
      'Equatorial highland at ~2,100 m with rain almost daily and no dormant season — plucking runs 52 weeks a year.',
  },
  {
    id: 'cederberg',
    name: 'Cederberg',
    country: 'South Africa',
    lat: -32.4,
    lng: 19.1,
    blurb:
      'Arid sandstone mountains north of Cape Town — the only place on earth where rooibos grows commercially.',
  },
  {
    id: 'fayoum',
    name: 'Fayoum & the Nile Valley',
    country: 'Egypt',
    lat: 29.3,
    lng: 30.8,
    blurb:
      'Irrigated desert-edge fields supplying much of the world’s chamomile and hibiscus calyces.',
  },
  {
    id: 'meknes',
    name: 'Meknès',
    country: 'Morocco',
    lat: 33.9,
    lng: -5.55,
    blurb:
      'Nana spearmint gardens of the Saïs plain. Morocco imports Chinese gunpowder green and marries it to this mint.',
  },
  {
    id: 'willamette',
    name: 'Pacific Northwest',
    country: 'United States',
    lat: 45.5,
    lng: -122.9,
    blurb:
      'Oregon and Washington river valleys grow most of the world’s distilled and dried peppermint.',
  },
]

export const regionById = Object.fromEntries(regions.map((r) => [r.id, r]))
