// SortWise knowledge base.
//
// Every entry: one real-world item a household throws away, in English and
// Indonesian (the user base is Indonesian; the judges read English).
// Categories:
//   recyclable - clean material a recycler can take
//   organic    - compostable (home or municipal compost)
//   hazardous  - B3: never in the regular bin, needs a drop-off point
//   ewaste     - electronics, needs an e-waste drop-off point
//   residual   - landfill / residual bin
//
// `weight_g` is a rough average used only for the weekly diversion estimate.
// `dispose` is the one-line action; `tip` is the reduce/reuse nudge.
// `caution` is an extra warning shown when it matters (grease, mercury...).

export const CATEGORIES = {
  recyclable: {
    id: 'recyclable',
    label: 'Recyclable',
    bin: 'Blue bin / recycling',
    color: '#2563eb',
    emoji: '♻️',
    blurb: 'Clean, dry material a recycler can take. Rinse food off first.',
  },
  organic: {
    id: 'organic',
    label: 'Organic / Compost',
    bin: 'Green bin / compost',
    color: '#16a34a',
    emoji: '🌱',
    blurb: 'Breaks down into compost. Keep it out of landfill — rotting food in landfill makes methane.',
  },
  hazardous: {
    id: 'hazardous',
    label: 'Hazardous (B3)',
    bin: 'Hazardous drop-off — NEVER the regular bin',
    color: '#dc2626',
    emoji: '☠️',
    blurb: 'Toxic, flammable or corrosive. Take it to a hazardous-waste collection point.',
  },
  ewaste: {
    id: 'ewaste',
    label: 'E-waste',
    bin: 'E-waste drop-off / take-back',
    color: '#7c3aed',
    emoji: '🔌',
    blurb: 'Electronics contain valuable metals and toxic parts. Return it to a take-back or e-waste point — never landfill.',
  },
  residual: {
    id: 'residual',
    label: 'Residual / Landfill',
    bin: 'Grey bin / residual',
    color: '#57534e',
    emoji: '🗑️',
    blurb: 'No recycling route for this one yet. Landfill is the honest answer — the tip below avoids the next one.',
  },
};

// name lists: first name is the canonical display name (English), the rest
// are aliases the matcher can hit, in English and Indonesian.
export const ITEMS = [
  // ---- ORGANIC ----
  { names: ['banana peel', 'kulit pisang', 'banana skin'], category: 'organic', weight_g: 40, dispose: 'Compost bin. Chop it up first — it rots faster.', tip: 'Banana peels make great plant fertiliser: soak in water overnight, water your plants.' },
  { names: ['apple core', 'sisa apel', 'apel core'], category: 'organic', weight_g: 30, dispose: 'Compost bin.', tip: 'Eat the apple, compost the core — nothing wasted.' },
  { names: ['orange peel', 'kulit jeruk', 'lemon peel', 'kulit lemon'], category: 'organic', weight_g: 25, dispose: 'Compost bin (chop small — citrus rots slowly).', tip: 'Dry citrus peels make a natural air freshener.' },
  { names: ['vegetable scraps', 'sisa sayur', 'sisa sayuran', 'vegetable peelings', 'kulit sayur'], category: 'organic', weight_g: 120, dispose: 'Compost bin.', tip: 'Save scraps in the freezer — a bag of them makes free vegetable stock.' },
  { names: ['coffee grounds', 'ampas kopi', 'coffee ground'], category: 'organic', weight_g: 20, dispose: 'Compost bin (paper filter goes in too).', tip: 'Coffee grounds are a nitrogen-rich fertiliser for plants.' },
  { names: ['tea leaves', 'ampas teh', 'tea bag', 'kantong teh'], category: 'organic', weight_g: 5, dispose: 'Compost bin — remove any staple first.', tip: 'Loose-leaf tea beats tea bags: no microplastics, no staples.' },
  { names: ['eggshell', 'kulit telur', 'egg shells'], category: 'organic', weight_g: 10, dispose: 'Compost bin (crush first).', tip: 'Crushed eggshells around plants deter slugs.' },
  { names: ['stale bread', 'roti basi', 'bread', 'roti', 'bread crust'], category: 'organic', weight_g: 50, dispose: 'Compost bin.', tip: 'Stale bread becomes breadcrumbs, croutons or bread pudding — freeze it before it goes stale.' },
  { names: ['leftover rice', 'nasi sisa', 'sisa nasi', 'leftover food', 'sisa makanan'], category: 'organic', weight_g: 150, dispose: 'Compost bin (small amounts; large amounts go to municipal compost).', tip: 'Cook only what you eat — rice is the most wasted food at home.' },
  { names: ['leaves', 'daun', 'daun kering', 'dry leaves'], category: 'organic', weight_g: 30, dispose: 'Compost bin or leaf-mould pile.', tip: 'Leaf mould is free garden gold — pile leaves in a corner and wait a year.' },
  { names: ['fruit peel', 'kulit buah', 'fruit skin', 'mango peel', 'kulit mangga'], category: 'organic', weight_g: 30, dispose: 'Compost bin.', tip: 'Peels are food too — many are edible (wash well) or make infused water.' },
  { names: ['corn cob', 'tongkol jagung', 'corncob', 'jagung'], category: 'organic', weight_g: 150, dispose: 'Compost bin (break it up — it is slow to rot).', tip: 'Corn cobs make a smoky grilling fuel when dried.' },
  { names: ['meat scraps', 'sisa daging', 'fish bones', 'tulang ikan', 'chicken bones', 'tulang ayam'], category: 'organic', weight_g: 80, dispose: 'Municipal compost only — NOT home compost (attracts pests).', caution: 'Meat and bones in a home compost pile attract rats and smell. Use municipal compost.', tip: 'Bones make stock: simmer with scraps before you throw them out.' },
  { names: ['grass clippings', 'rumput', 'potongan rumput'], category: 'organic', weight_g: 200, dispose: 'Compost bin (mix with dry leaves — grass alone turns slimy).', tip: 'Leave clippings on the lawn — free fertiliser, zero work.' },

  // ---- RECYCLABLE ----
  { names: ['plastic bottle', 'botol plastik', 'pet bottle', 'botol air mineral'], category: 'recyclable', weight_g: 30, dispose: 'Rinse, crush, cap on. Blue/recycling bin.', tip: 'A refillable bottle replaces ~167 plastic bottles a year.' },
  { names: ['glass bottle', 'botol kaca', 'glass jar', 'botol selai', 'toples kaca', 'jam jar'], category: 'recyclable', weight_g: 250, dispose: 'Rinse, lid off. Recycling bin — glass recycles forever.', tip: 'Glass jars are free storage: keep them instead of buying containers.' },
  { names: ['aluminum can', 'kaleng aluminium', 'kaleng minuman', 'soda can', 'kaleng soda', 'aluminium can'], category: 'recyclable', weight_g: 15, dispose: 'Rinse, crush. Recycling bin — aluminium is infinitely recyclable.', tip: 'Recycling one can saves enough energy to run a TV for 3 hours.' },
  { names: ['tin can', 'kaleng makanan', 'food can', 'kaleng sarden', 'kaleng susu'], category: 'recyclable', weight_g: 45, dispose: 'Rinse, lid inside the can. Recycling bin.', tip: 'Buy in bulk cans less often — fresh or frozen food skips the can entirely.' },
  { names: ['cardboard box', 'kardus', 'kardus bekas', 'cardboard', 'karton'], category: 'recyclable', weight_g: 200, dispose: 'Flatten, keep dry. Recycling bin.', tip: 'Flatten boxes — one unflattened box eats the space of ten.' },
  { names: ['newspaper', 'koran', 'surat kabar'], category: 'recyclable', weight_g: 100, dispose: 'Keep dry. Recycling bin.', tip: 'Read the news on your phone — or use newspaper as window cleaner and packing.' },
  { names: ['office paper', 'kertas', 'kertas bekas', 'printer paper', 'kertas hvs'], category: 'recyclable', weight_g: 5, dispose: 'Clean and dry only. Recycling bin.', tip: 'Print double-sided and use scrap paper as notepads first.' },
  { names: ['magazine', 'majalah', 'catalog', 'katalog'], category: 'recyclable', weight_g: 150, dispose: 'Recycling bin (glossy is fine).', tip: 'Cancel paper catalogues — they go straight from mailbox to bin.' },
  { names: ['plastic container', 'wadah plastik', 'food container', 'tupperware', 'kotak plastik'], category: 'recyclable', weight_g: 40, dispose: 'Rinse clean. Recycling bin — check the number: 1, 2 and 5 recycle widest.', tip: 'Reuse containers for storage before recycling them.' },
  { names: ['milk jug', 'botol susu', 'jerigen susu', 'detergent bottle', 'botol deterjen', 'shampoo bottle', 'botol sampo'], category: 'recyclable', weight_g: 60, dispose: 'Rinse, cap on. Recycling bin.', tip: 'Refill stations beat new bottles — one refillable bottle, many fills.' },
  { names: ['metal lid', 'tutup kaleng', 'bottle cap', 'tutup botol', 'metal cap'], category: 'recyclable', weight_g: 5, dispose: 'Collect in a tin can, crimp it shut, recycle the can.', tip: 'Loose caps jam sorting machines — always bundle them inside a can.' },
  { names: ['paper egg carton', 'karton telur', 'egg carton'], category: 'recyclable', weight_g: 30, dispose: 'Recycling bin (paper type) or compost.', tip: 'Egg cartons make great seed starters — cut, fill with soil, plant.' },
  { names: ['paper bag', 'kantong kertas', 'tas kertas'], category: 'recyclable', weight_g: 20, dispose: 'Recycling bin — or compost if it is plain paper.', tip: 'A cloth bag replaces hundreds of paper bags. Keep one folded in your pocket.' },
  { names: ['envelope', 'amplop'], category: 'recyclable', weight_g: 10, dispose: 'Recycling bin (remove the plastic window if it has one).', tip: 'Reuse envelopes as scrap paper before recycling.' },

  // ---- HAZARDOUS ----
  { names: ['battery', 'baterai', 'aa battery', 'baterai aa', 'aaa battery', 'baterai aaa', 'alkaline battery'], category: 'hazardous', weight_g: 25, dispose: 'Hazardous drop-off or battery collection box — NEVER the regular bin.', caution: 'Batteries cause fires in garbage trucks and landfills. Tape the ends before storing them.', tip: 'Switch to rechargeables — one rechargeable replaces hundreds of disposables.' },
  { names: ['phone battery', 'baterai hp', 'lithium battery', 'baterai lithium', 'power bank battery'], category: 'hazardous', weight_g: 40, dispose: 'E-waste / battery drop-off. Tape the terminals; keep it away from heat.', caution: 'Lithium batteries can catch fire if punctured or crushed — never bin them.', tip: 'Return old phone batteries to the shop when you buy a new phone.' },
  { names: ['paint', 'cat', 'cat tembok', 'paint can', 'kaleng cat', 'wall paint'], category: 'hazardous', weight_g: 500, dispose: 'Hazardous drop-off. Dry latex paint out first if your city allows it — never pour it down the drain.', caution: 'Never pour paint down a drain or into soil.', tip: 'Buy only the paint you need — measure the wall, not the shelf.' },
  { names: ['cooking oil', 'minyak goreng', 'minyak jelantah', 'used cooking oil', 'minyak bekas'], category: 'hazardous', weight_g: 500, dispose: 'Bottle it and take it to a cooking-oil collection point (many turn it into biodiesel).', caution: 'Never pour oil down the drain — it clogs pipes and pollutes water.', tip: 'Strain and reuse frying oil 2–3 times before disposing of it.' },
  { names: ['cfl bulb', 'lampu neon', 'fluorescent bulb', 'lampu hemat energi', 'neon tube', 'lampu tabung'], category: 'hazardous', weight_g: 50, dispose: 'Hazardous drop-off — it contains mercury. Do not break it.', caution: 'Contains mercury. If one breaks, ventilate the room and sweep (never vacuum) the pieces into a sealed bag.', tip: 'LED bulbs last longer and contain no mercury — replace CFLs as they die.' },
  { names: ['expired medicine', 'obat kadaluarsa', 'obat bekas', 'expired drugs', 'medicine'], category: 'hazardous', weight_g: 50, dispose: 'Pharmacy take-back / hazardous drop-off. Never flush medicine.', caution: 'Flushed medicine ends up in rivers and drinking water.', tip: 'Buy small packs — most expired medicine is medicine bought in bulk and never used.' },
  { names: ['aerosol can', 'kaleng semprot', 'aerosol spray', 'spray can', 'kaleng aerosol'], category: 'hazardous', weight_g: 80, dispose: 'Empty it completely, then hazardous drop-off (pressurised cans are not regular recycling).', caution: 'Pressurised cans can explode if crushed or heated.', tip: 'Pump sprays and roll-ons replace aerosols with zero pressure risk.' },
  { names: ['bleach', 'pemutih', 'bayclin', 'chlorine', 'klorin'], category: 'hazardous', weight_g: 1000, dispose: 'Use it up, or take the sealed bottle to a hazardous drop-off. Never mix with other cleaners.', caution: 'Bleach + vinegar or ammonia makes toxic gas. Never mix cleaners.', tip: 'Vinegar and baking soda clean most things without the hazard.' },
  { names: ['pesticide', 'pestisida', 'insecticide', 'insektisida', 'rat poison', 'racun tikus'], category: 'hazardous', weight_g: 300, dispose: 'Hazardous drop-off in the original labelled container.', caution: 'Poison containers must never be reused for food or water.', tip: 'Traps and natural repellents work for most household pests.' },
  { names: ['nail polish remover', 'penghapus kuteks', 'aseton', 'acetone'], category: 'hazardous', weight_g: 100, dispose: 'Hazardous drop-off. Keep the bottle sealed and away from heat.', caution: 'Flammable — keep away from flames and never pour down the drain.', tip: 'Acetone-free remover is gentler and still works.' },
  { names: ['motor oil', 'oli', 'oli bekas', 'oli motor', 'engine oil', 'used motor oil'], category: 'hazardous', weight_g: 1000, dispose: 'Bottle it and take it to a garage or hazardous drop-off — one litre pollutes a million litres of water.', caution: 'One litre of oil can pollute one million litres of water.', tip: 'Get oil changes at a shop that recycles the old oil.' },
  { names: ['thermometer', 'termometer'], category: 'hazardous', weight_g: 30, dispose: 'Hazardous drop-off — old glass thermometers contain mercury.', caution: 'Mercury is toxic. If it breaks, never touch it with bare hands; call your local hazardous team.', tip: 'Digital thermometers are mercury-free — switch when yours breaks.' },

  // ---- E-WASTE ----
  { names: ['phone', 'hp', 'handphone', 'smartphone', 'ponsel', 'old phone'], category: 'ewaste', weight_g: 170, dispose: 'E-waste drop-off or shop take-back. Factory-reset and remove the SIM first.', tip: 'A phone kept 1 year longer saves more carbon than recycling 10 phones.' },
  { names: ['laptop', 'laptop bekas', 'old laptop', 'notebook'], category: 'ewaste', weight_g: 1500, dispose: 'E-waste drop-off or manufacturer take-back. Wipe the drive first.', tip: 'Donate working laptops — a used laptop is a new laptop for someone else.' },
  { names: ['charger', 'charger hp', 'phone charger', 'cable', 'kabel', 'kabel charger', 'usb cable', 'kabel usb'], category: 'ewaste', weight_g: 60, dispose: 'E-waste drop-off — cables are recyclable metal, not trash.', tip: 'One multi-cable replaces a drawer full of chargers.' },
  { names: ['earphones', 'earphone', 'headphones', 'headphone', 'earbuds'], category: 'ewaste', weight_g: 30, dispose: 'E-waste drop-off.', tip: 'Repairable earphones exist — a replaceable cable doubles their life.' },
  { names: ['remote control', 'remote', 'remote tv'], category: 'ewaste', weight_g: 80, dispose: 'E-waste drop-off. Remove the batteries first (hazardous bin).', tip: 'A universal remote replaces three dead ones.' },
  { names: ['keyboard', 'mouse', 'keyboard bekas', 'mouse bekas'], category: 'ewaste', weight_g: 400, dispose: 'E-waste drop-off.', tip: 'Clean a keyboard before replacing it — most "dead" keys are just dirty.' },
  { names: ['tv', 'televisi', 'television', 'monitor', 'layar monitor'], category: 'ewaste', weight_g: 8000, dispose: 'E-waste drop-off or retailer take-back when buying a new one.', tip: 'TVs last 7+ years — a new TV for a slightly dimmer screen is rarely worth it.' },
  { names: ['printer', 'printer bekas'], category: 'ewaste', weight_g: 5000, dispose: 'E-waste drop-off. Remove ink cartridges first (hazardous / take-back).', tip: 'Print less: a printer you rarely use dries out its own ink.' },
  { names: ['rice cooker', 'blender', 'kettle', 'setrika', 'iron', 'small appliance', 'kipas angin', 'fan'], category: 'ewaste', weight_g: 2000, dispose: 'E-waste drop-off or repair café first — most small appliances are fixable.', tip: 'Try a repair café before replacing — a loose wire is a 10-minute fix.' },
  { names: ['led bulb', 'lampu led', 'led lamp'], category: 'ewaste', weight_g: 40, dispose: 'E-waste drop-off (LEDs contain electronics, no mercury).', tip: 'LEDs use 75% less energy than old bulbs and last 25x longer.' },
  { names: ['power bank'], category: 'ewaste', weight_g: 200, dispose: 'E-waste / battery drop-off. Never bin it — the lithium cell is a fire risk.', caution: 'A swollen power bank is a fire risk — handle it gently and drop it off promptly.', tip: 'Charge your phone from the wall when you can — power banks waste ~20% of the energy.' },

  // ---- RESIDUAL ----
  { names: ['pizza box', 'kotak pizza', 'greasy pizza box'], category: 'residual', weight_g: 150, dispose: 'Residual bin — grease soaks in and ruins paper recycling.', caution: 'Greasy cardboard contaminates a whole batch of paper recycling. Tear off the clean lid to recycle, bin the greasy part.', tip: 'Ask for no box, or eat in — the box is half the waste of a pizza night.' },
  { names: ['coffee cup', 'gelas kopi', 'paper cup', 'gelas kertas', 'disposable cup', 'cup kopi'], category: 'residual', weight_g: 15, dispose: 'Residual bin — the plastic lining makes paper cups unrecyclable almost everywhere.', tip: 'A reusable cup pays for itself in weeks — many cafés give a discount for bringing one.' },
  { names: ['styrofoam', 'sterofoam', 'styrofoam box', 'kotak styrofoam', 'gabus', 'foam box'], category: 'residual', weight_g: 20, dispose: 'Residual bin — almost no city recycles it.', tip: 'Refuse styrofoam takeaway boxes; bring your own container.' },
  { names: ['plastic bag', 'kantong plastik', 'kresek', 'kantong kresek', 'plastic shopping bag'], category: 'residual', weight_g: 8, dispose: 'Residual bin — thin bags jam recycling machines (some supermarkets collect them separately).', tip: 'A cloth bag in your pocket ends plastic bags forever.' },
  { names: ['cling wrap', 'plastic wrap', 'cling film', 'plastik wrap'], category: 'residual', weight_g: 5, dispose: 'Residual bin.', tip: 'Beeswax wraps or a plate over the bowl replace cling film.' },
  { names: ['chip bag', 'bungkus keripik', 'snack wrapper', 'bungkus snack', 'bungkus mie', 'instant noodle wrapper', 'candy wrapper', 'bungkus permen', 'sachet', 'saus sachet'], category: 'residual', weight_g: 8, dispose: 'Residual bin — multi-layer foil-plastic cannot be separated.', tip: 'Buy snacks in bulk — one big bag beats twenty sachets.' },
  { names: ['toothbrush', 'sikat gigi'], category: 'residual', weight_g: 20, dispose: 'Residual bin (some brands run take-back schemes).', tip: 'Bamboo toothbrushes compost the handle — only the bristles are waste.' },
  { names: ['diaper', 'popok', 'popok bayi', 'pampers'], category: 'residual', weight_g: 60, dispose: 'Residual bin, bagged. Never flush.', tip: 'Cloth diapers cut this waste to near zero — one baby, ~6,000 disposables otherwise.' },
  { names: ['used tissue', 'tisu bekas', 'tissue', 'tisu', 'napkin', 'serbet kertas'], category: 'residual', weight_g: 5, dispose: 'Residual bin — used tissue is too dirty and too short-fibred to recycle.', tip: 'A handkerchief replaces a mountain of tissues.' },
  { names: ['sanitary pad', 'pembalut', 'tampon'], category: 'residual', weight_g: 10, dispose: 'Residual bin, wrapped. Never flush.', tip: 'Reusable pads and cups cut this waste to zero.' },
  { names: ['cigarette butt', 'puntung rokok', 'rokok', 'cigarette'], category: 'residual', weight_g: 2, dispose: 'Residual bin — butts are plastic (cellulose acetate) and toxic.', caution: 'Cigarette butts are the most littered plastic item on Earth and leach toxins into water.', tip: 'Quitting is the only zero-waste option — and the healthiest one.' },
  { names: ['broken ceramic', 'pecahan keramik', 'broken plate', 'piring pecah', 'ceramic'], category: 'residual', weight_g: 200, dispose: 'Wrap in paper, residual bin — ceramics melt at a different temperature than glass.', tip: 'Broken ceramics make great mosaic material or drainage stones for pots.' },
  { names: ['mirror', 'cermin', 'cermin pecah'], category: 'residual', weight_g: 500, dispose: 'Wrap in paper, residual bin — mirror glass is coated and cannot join glass recycling.', tip: 'A chipped mirror still works cut down — a glazier can resize it.' },
  { names: ['window glass', 'kaca jendela', 'kaca pecah', 'glass pane'], category: 'residual', weight_g: 1000, dispose: 'Wrap in paper, residual bin — window glass melts differently from bottle glass.', tip: 'Ask a glazier — offcuts are often free.' },
  { names: ['face mask', 'masker', 'masker bekas', 'surgical mask'], category: 'residual', weight_g: 5, dispose: 'Residual bin, bagged. Cut the ear loops first so animals cannot get tangled.', tip: 'Reusable cloth masks for daily use; disposables only where required.' },
  { names: ['cotton swab', 'cotton bud', 'korek kuping'], category: 'residual', weight_g: 2, dispose: 'Residual bin. Never flush.', tip: 'A reusable ear cleaner replaces hundreds of swabs.' },
  { names: ['plastic straw', 'sedotan plastik', 'sedotan'], category: 'residual', weight_g: 2, dispose: 'Residual bin — too small for sorting machines.', tip: 'Skip the straw, or carry a metal one.' },
  { names: ['rubber gloves', 'sarung tangan karet', 'sarung tangan', 'gloves'], category: 'residual', weight_g: 10, dispose: 'Residual bin.', tip: 'Washable rubber gloves last months — disposables last minutes.' },
  { names: ['wax paper', 'kertas lilin', 'baking paper', 'parchment paper'], category: 'residual', weight_g: 5, dispose: 'Residual bin — the wax/plastic coating blocks recycling.', tip: 'A silicone baking mat replaces baking paper forever.' },
  { names: ['bubble wrap', 'plastik gelembung'], category: 'residual', weight_g: 10, dispose: 'Residual bin (some supermarkets collect soft plastics separately).', tip: 'Reuse bubble wrap until it pops — then it is packing filler for the next parcel.' },
  { names: ['incandescent bulb', 'lampu pijar', 'bohlam'], category: 'residual', weight_g: 30, dispose: 'Residual bin — old-style bulbs contain no mercury and are not recyclable.', tip: 'Replace with LED when it dies: 75% less energy, 25x the life.' },
];

// Generic words that are too vague to classify alone. The agent asks a
// clarifying question instead of guessing.
export const AMBIGUOUS = [
  {
    keys: ['bottle', 'botol'],
    question: 'What was in the bottle?',
    options: [
      { label: 'Water / juice / soda', match: 'plastic bottle' },
      { label: 'Glass bottle (sauce, jam)', match: 'glass bottle' },
      { label: 'Oil, chemicals or paint', match: 'paint' },
      { label: 'Shampoo / detergent', match: 'shampoo bottle' },
    ],
  },
  {
    keys: ['box', 'kotak'],
    question: 'What kind of box is it?',
    options: [
      { label: 'Clean cardboard box', match: 'cardboard box' },
      { label: 'Greasy pizza box', match: 'pizza box' },
      { label: 'Styrofoam box', match: 'styrofoam box' },
      { label: 'Plastic food container', match: 'plastic container' },
    ],
  },
  {
    keys: ['cup', 'gelas', 'cangkir'],
    question: 'What kind of cup?',
    options: [
      { label: 'Disposable paper coffee cup', match: 'coffee cup' },
      { label: 'Glass bottle / jar', match: 'glass bottle' },
      { label: 'Clean plastic cup', match: 'plastic container' },
    ],
  },
  {
    keys: ['bag', 'kantong', 'tas'],
    question: 'What kind of bag?',
    options: [
      { label: 'Thin plastic bag', match: 'plastic bag' },
      { label: 'Paper bag', match: 'paper bag' },
      { label: 'Snack / chip bag', match: 'chip bag' },
    ],
  },
  {
    keys: ['paper', 'kertas'],
    question: 'What kind of paper?',
    options: [
      { label: 'Clean office paper / newspaper', match: 'office paper' },
      { label: 'Greasy or waxed paper', match: 'wax paper' },
      { label: 'Used tissue / napkin', match: 'used tissue' },
    ],
  },
  {
    keys: ['glass', 'kaca'],
    question: 'What kind of glass?',
    options: [
      { label: 'Bottle or jar', match: 'glass bottle' },
      { label: 'Window glass', match: 'window glass' },
      { label: 'Mirror', match: 'mirror' },
    ],
  },
  {
    keys: ['oil', 'minyak'],
    question: 'What kind of oil?',
    options: [
      { label: 'Used cooking oil', match: 'cooking oil' },
      { label: 'Motor / engine oil', match: 'motor oil' },
    ],
  },
];
