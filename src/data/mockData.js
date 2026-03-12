// ─── Vibes ────────────────────────────────────────────────────────────────────
export const VIBES = [
  { id: 'historic',   label: 'Historic',       icon: 'Landmark',         accent: '#D97706', glow: 'rgba(217,119,6,0.35)',   c1: '#18100a', c2: '#2d1e0a', border: 'rgba(217,119,6,0.4)' },
  { id: 'culinary',   label: 'Culinary',        icon: 'UtensilsCrossed',  accent: '#E11D48', glow: 'rgba(225,29,72,0.35)',   c1: '#1a0a0e', c2: '#2d0a14', border: 'rgba(225,29,72,0.4)' },
  { id: 'nature',     label: 'Nature',          icon: 'TreePine',         accent: '#16A34A', glow: 'rgba(22,163,74,0.35)',   c1: '#081a10', c2: '#0a2d18', border: 'rgba(22,163,74,0.4)' },
  { id: 'nightlife',  label: 'Nightlife',       icon: 'Music2',           accent: '#7C3AED', glow: 'rgba(124,58,237,0.35)', c1: '#0d001a', c2: '#1a0030', border: 'rgba(124,58,237,0.4)' },
  { id: 'serenity',   label: 'Serenity',        icon: 'Wind',             accent: '#0D9488', glow: 'rgba(13,148,136,0.35)', c1: '#001219', c2: '#001e2e', border: 'rgba(13,148,136,0.4)' },
  { id: 'adventure',  label: 'Adventure',       icon: 'Mountain',         accent: '#EA580C', glow: 'rgba(234,88,12,0.35)',  c1: '#1a0a00', c2: '#2d1500', border: 'rgba(234,88,12,0.4)' },
  { id: 'nautical',   label: 'Nautical',        icon: 'Anchor',           accent: '#2563EB', glow: 'rgba(37,99,235,0.35)',  c1: '#000d1a', c2: '#001030', border: 'rgba(37,99,235,0.4)' },
  { id: 'arts',       label: 'Arts & Culture',  icon: 'Palette',          accent: '#A21CAF', glow: 'rgba(162,28,175,0.35)', c1: '#1a001a', c2: '#2d0030', border: 'rgba(162,28,175,0.4)' },
];

// ─── All Route Cities (8 stops, N→S order) ───────────────────────────────────
export const ROUTE_CITIES = [
  {
    id: 'zagreb', name: 'Zagreb', country: 'Croatia', coords: [15.9819, 45.8150], zoom: 12.5,
    tagline: 'Central European Jewel', color: '#0EA5E9',
    description: 'Zagreb, the spirited capital of Croatia, sits between the southern slopes of Medvednica Mountain and the Sava River, exuding a warmth that surprises first-time visitors. Its Upper Town, Gornji Grad, is a labyrinth of baroque churches, cobblestone lanes, and pastel-hued mansions dating back to the medieval Kingdom of Croatia. The city\'s café culture is unrivalled in the region — residents linger for hours over thick espresso in the shadow of the Cathedral of the Assumption, Croatia\'s tallest building. The Museum of Broken Relationships has become an internationally acclaimed institution, drawing visitors from every corner of the world with its poignant collection of love\'s leftovers. The Dolac open-air market bursts to life each morning with stalls selling local cheeses, Istrian truffles, and forest honey from the Medvednica foothills. Beneath the city runs a network of World War II tunnels called Grič, now repurposed as a cool atmospheric walk-through experience. Zagreb boasts one of the most dynamic contemporary art scenes in the Balkans, with galleries tucked into repurposed factory buildings throughout the city. The electric blue tram — affectionately called the TMZ — has rattled through the city centre since 1891, making it one of Europe\'s oldest running tram networks. In December, the capital transforms into one of Europe\'s most celebrated Advent destinations, with mulled wine stalls, ice rinks, and lights woven through every tree. Every alley, pastelería, and tucked-away bookshop holds a quiet story from a thousand years of Central European history.',
    notes: ['Book Medvedgrad Castle early — sunset slots sell out weeks ahead.', 'The Museum of Broken Relationships requires 90 min minimum to do justice.', 'Dolac market closes by noon — arrive before 10 am for the full selection.'],
  },
  {
    id: 'ljubljana', name: 'Ljubljana', country: 'Slovenia', coords: [14.5058, 46.0569], zoom: 13.0,
    tagline: 'Dragon City of Slovenia', color: '#16A34A',
    description: 'Ljubljana, Slovenia\'s compact and radiant capital, is draped around its fairytale castle like a scene from a children\'s book brought to life in rich European colours. The emerald Ljubljanica River winds through the heart of the old town, spanned by three elegant bridges designed by the beloved architect Jože Plečnik in the early twentieth century. The entire city feels designed at a human scale — everything is walkable, bikeable, and pleasingly low-rise, with the castle hill as a constant natural compass point. The open-air Central Market, stretching along the riverside colonnade, is a daily theatre of seasonal produce, artisan cheeses, wild mushrooms, and hand-knitted woollens from the Julian Alps. Ljubljana was declared a European Green Capital, and the commitment shows everywhere — from car-free cobblestone streets to rooftop gardens crowning brutalist apartment blocks. The Dragon Bridge, adorned with four patina-green dragon statues, has become the city\'s unofficial symbol and appears on everything from chocolates to tram doors. Coffee culture here borders on the sacred — locals spend entire afternoons at riverside café terraces, watching kayakers glide past without urgency. The National Gallery holds Slovenia\'s finest collection of medieval sculpture and nineteenth-century landscape painting in a dignified Neoclassical palace near Tivoli Park. Slovenia\'s passion for outdoor adventure infuses the capital — cycling routes, running tracks, and rowing clubs all exist within minutes of the historic centre. Ljubljana is small enough to know intimately in a weekend yet layered enough with culture and gastronomy to draw visitors back again and again.',
    notes: ['Ljubljana Castle cable car runs until midnight in summer — the night view is unmissable.', 'The Central Market colonnades host a flea market every Sunday morning.', 'Cycling is the default transport — rent from BicikeLJ stations near the train station.'],
  },
  {
    id: 'opatija', name: 'Opatija', country: 'Croatia', coords: [14.3083, 45.3380], zoom: 13.5,
    tagline: 'The Austrian Riviera of Croatia', color: '#8B5CF6',
    description: 'Opatija, the grande dame of the Croatian Adriatic, was the chosen playground of Austro-Hungarian aristocracy, and its regal seafront promenade — the Lungomare — still carries echoes of emperors and empresses who once strolled its shaded path. The town grew rapidly after Austrian nobleman Iginio Scarpa built Villa Angiolina in 1844, planting the first of the exotic park gardens that still perfume the hillside today. Franz Joseph and Empress Sisi both graced these shores, cementing Opatija\'s reputation as one of Europe\'s most glamorous seaside retreats long before the Riviera became fashionable. The air along the Kvarner Gulf carries a therapeutic quality — a blending of Adriatic salt, mountain pine resin from the Učka range, and the warmed stone of nineteenth-century villas. The Lungomare stretches thirteen kilometres connecting Volosko, Opatija, and Lovran in a continuous thread of terrace restaurants, pebble coves, and view benches facing the island of Krk. Belle Époque architecture dominates every corner — Habsburg-era hotels painted in shades of terracotta, cream, and sage compete elegantly with their reflections in the water below. In the evening, the harborside village of Volosko fills with aromas of Istrian cooking — grilled octopus, hand-rolled pasta with black truffle, and fresh sea bass caught that morning. The coastal micro-climate is famously benign, making Opatija a year-round destination for continental Europeans fleeing winter. Wild asparagus grows along the forest paths of Mount Učka directly above the town, harvested in spring and appearing on menus within hours of being picked. Opatija remains one of the Adriatic\'s most lovingly preserved Belle Époque resorts, a town that wears its imperial history with genuine pride.',
    notes: ['Villa Angiolina park is free to enter and best visited at golden hour.', 'The Volosko restaurant strip books out 2–3 days ahead in peak season.', 'Učka Nature Park trails begin just 15 min by car — bring mountain shoes.'],
  },
  {
    id: 'rovinj', name: 'Rovinj', country: 'Croatia', coords: [13.6403, 45.0812], zoom: 13.5,
    tagline: 'Pearl of Istria', color: '#F97316',
    description: 'Rovinj is a painterly fishing town perched on a peninsula jutting into the northern Adriatic, its tightly packed terracotta rooftops and baroque campaniles rising in a single crowded composition from the shimmering sea. The old town was once an island, connected to the mainland only in the eighteenth century when the channel between them was filled — a fact you feel walking its impossibly narrow streets that seem designed to exclude anything wider than a cat. St. Euphemia\'s Basilica dominates the hilltop skyline with its copper-clad tower, and the views from the top encompass fourteen offshore islands on a clear day. The Rovinj archipelago is one of Croatia\'s best-kept secrets — small uninhabited islets accessible by water taxi, scattered with fig trees, Roman ruins, and secluded swimming coves where wild rosemary grows between the rocks. The town is an internationally recognised art colony, with galleries and ateliers nested inside the medieval quarter and artists from across Europe drawn by the quality of the Adriatic light. Istrian cuisine reaches a pinnacle here — black and white truffles shaved over fresh pasta, Malvazija wine poured in generous carafes, and the freshest grilled fish imaginable landed in the old harbour every evening. The harbour waterfront, lined with coloured boats and outdoor restaurants, is one of the Mediterranean\'s most reliably beautiful evening scenes. Rovinj\'s streets are almost entirely car-free, making the old town an exceptionally pleasant place simply to wander without a map or a plan. Nearby forests of holm oak and cypress stretch along the Zlatni Rt nature park, offering shaded walking and swimming trails just minutes from the centre. Rovinj rewards those who stay beyond a day — the town reveals itself gradually, changing character from morning light through dusk into the warm amber glow of night.',
    notes: ['Water taxis to the archipelago islands run from the main harbour — no booking needed.', 'The Batana Eco-Museum on the harbour documents Rovinj\'s ancient fishing boat tradition.', 'St. Euphemia tower open daily 10am–6pm; the climb is steep but the view is worth every step.'],
  },
  {
    id: 'zadar', name: 'Zadar', country: 'Croatia', coords: [15.2419, 44.1194], zoom: 13.0,
    tagline: 'City of the Sea Organ', color: '#06B6D4',
    description: 'Zadar is one of the oldest continuously inhabited cities in Croatia, its layered history reaching back over three thousand years through Illyrian, Roman, Byzantine, Venetian, and Austro-Hungarian chapters, all visible in the compact old peninsula. The city is famous worldwide for two works of public art that are unlike anything else on earth: the Sea Organ, an architectural instrument played by the Adriatic waves themselves through submerged pipes, and the Greeting to the Sun, a solar-powered disc of three hundred glass tiles that explodes with light and colour after dark. Alfred Hitchcock reportedly called Zadar\'s sunset the most beautiful in the world, and the claim is contested only by those who have actually witnessed it from the western sea walls. The Roman Forum, one of the largest on the eastern Adriatic coast, still anchors the old town — its columns rise from among café tables and children\'s bicycles as if nothing particular has changed in two millennia. The Church of St. Donatus is a pre-Romanesque masterpiece built in the ninth century, an impossibly elegant cylindrical form that looks like no other medieval church in Europe. National Park Kornati, an archipelago of ninety-nine islands described by George Bernard Shaw as the finest meeting of land and sea on earth, is reachable from Zadar by boat in just ninety minutes. Zadar\'s food market near the Landgate is renowned for its local olive oils, Maraschino cherry liqueur (born here, not in Dubrovnik), and dried figs from the Dalmatian hinterland. The old town\'s pedestrian zone feels authentically lived-in — locals outnumber tourists, children ride bikes over ancient Roman stones, and the evening promenade is a genuine civic ritual. Zadar is also a key ferry hub for the Dalmatian islands, making it an ideal base for island-hopping along the Kornati chain. It is a city that rewards those willing to look beyond the obvious monuments and engage with the texture of everyday Dalmatian life.',
    notes: ['The Sea Organ sounds best in the early morning when the harbour is quiet.', 'Kornati boat tours from Zadar port run daily May–October — book a day ahead.', 'Maraschino liqueur was invented in Zadar; bring home a bottle from the old distillery shop.'],
  },
  {
    id: 'split', name: 'Split', country: 'Croatia', coords: [16.4402, 43.5081], zoom: 13.0,
    tagline: 'City of Diocletian', color: '#E11D48',
    description: 'Split is the only city in the world where people live inside the walls of an ancient Roman imperial palace, and the result is one of the most extraordinary urban experiences in the Mediterranean. The Diocletian\'s Palace complex, built by the Roman Emperor Diocletian as his retirement residence in the fourth century AD, covers nearly half of the old town — but rather than becoming a museum, it has been continuously inhabited and adapted over seventeen centuries, filled today with bars, apartments, shops, and restaurants. The Peristyle, the palace\'s ceremonial courtyard, serves as a public square where Split residents drink morning coffee in the very space where Diocletian received his subjects sixteen hundred years ago. Split\'s Riva promenade is the most animated stretch of waterfront in Dalmatia — a kilometre of palm-shaded terrace bars facing the harbour, where the whole city parades itself each evening in a ritual of coffee, conversation, and quiet competition. The city\'s food market — the Pazar — is a daily explosion of colour and sound, with local farmers arriving before dawn to sell vegetables, cheese, dried figs, olives, and the freshest fish from the Adriatic. Split is surrounded by an extraordinary landscape — the Mosor Mountains rise directly behind the city, the Dalmatian islands glitter offshore, and the Cetina River canyon is just thirty minutes by car. The Cathedral of Saint Domnius, converted from Diocletian\'s mausoleum and technically the oldest cathedral in the world, contains the emperor\'s original octagonal form and a Romanesque bell tower with staggering views over the city. Meštrović Gallery, housed in the sculptor Ivan Meštrović\'s own seafront villa, is a world-class collection of Croatian twentieth-century sculpture in a breathtaking setting. Split\'s nightlife is among Croatia\'s most spirited — the old town\'s warren of Roman passages and medieval courtyards fills with music and crowds each evening from June through September. As Croatia\'s second city and the capital of Dalmatia, Split pulses with a confidence and vitality that sets it apart from every other stop on the Adriatic.',
    notes: ['Diocletian\'s Palace cellars (Vestibul) are free and open year-round — unmissable foundations of the city.', 'Ferry to Hvar island departs the Riva every 2 hours in summer season.', 'The Pazar market is closed Sunday afternoons — plan your visit for a weekday morning.'],
  },
  {
    id: 'orebic', name: 'Orebić', country: 'Croatia', coords: [17.1853, 42.9849], zoom: 13.5,
    tagline: 'Gateway to Pelješac Wines', color: '#DC2626',
    description: 'Orebić is a small, sun-drenched town on the Pelješac Peninsula, set against a dramatic backdrop of forested limestone mountains that plunge almost vertically to one of the clearest bays on the Adriatic. The peninsula is Croatia\'s most celebrated wine country — the deep red Plavac Mali grape, grown on steep south-facing terraces above the sea, produces wines of extraordinary concentration and character, most famously the legendary Dingač and Postup varietals. Orebić has a proud maritime history entirely out of proportion to its size — for centuries it sent sea captains around the world, and the Franciscan Monastery on the hill above town holds ex-votos and navigational charts gifted by sailors grateful for safe return. The short ferry crossing to the island of Korčula takes just fifteen minutes and leads to one of the best-preserved medieval walled towns in the Adriatic, widely claimed as the birthplace of Marco Polo. The Pelješac Bridge, the longest bridge in Croatia, now connects this remote peninsula to the mainland, transforming what was once an isolated world into an accessible afternoon excursion. Swimming conditions on the Pelješac Peninsula are exceptional — sheltered pebble coves, gin-clear water of turquoise and deep blue, and a complete absence of the crowds that characterise more famous Dalmatian resorts. The local cuisine is built around two pillars: the sea and the vine. Mali Ston, thirty kilometres along the peninsula, is world-famous for its oysters and mussels farmed in a pristine bay and served minutes after harvest. The mountains above Orebić offer serious hiking — trails to the peak of Sv. Ilija at 961 metres reward with views encompassing Korčula, Mljet, and on clear days, the Italian coast. Orebić moves at the pace of the Pelješac sun — slow, generous, and entirely unconcerned with the rest of the world.',
    notes: ['Dingač wine estate tours run by appointment — book through the village tourist office.', 'The Korčula ferry is a 15-minute crossing; last departure back from Korčula is at 11 pm.', 'Mali Ston oysters — book the restaurant table at Kapetanova Kuća at least 48 hours ahead.'],
  },
  {
    id: 'dubrovnik', name: 'Dubrovnik', country: 'Croatia', coords: [18.0944, 42.6507], zoom: 13.5,
    tagline: 'Pearl of the Adriatic', color: '#A21CAF',
    description: 'Dubrovnik is the most complete medieval city in the Adriatic — a walled republic that ruled itself as an independent city-state for five centuries through wit, diplomacy, and a merchant fleet that once rivalled Venice itself. The Old Town walls, two kilometres in circumference and up to six metres thick, are among the best-preserved in the world and can be walked in their entirety, offering views that alternate between the terracotta rooftops of the city and the deep blue of the open sea. The Stradun, Dubrovnik\'s great limestone promenade, has been worn mirror-smooth by centuries of footsteps and reflects the baroque facades of the surrounding buildings in its polished surface. The city was almost entirely rebuilt after the catastrophic earthquake of 1667, which explains the harmonious baroque unity of the old town\'s architecture — tragedy producing an unexpected urban perfection. From the harbour, boat excursions reach the Elaphite Islands in twenty minutes — Šipan, Lopud, and Koločep offer empty beaches, medieval chapels, and extraordinary stillness. The cable car ascending Mount Srđ above the walls offers the definitive Dubrovnik panorama — the old town, the islands, the shimmering sea, and the mountains of Montenegro in the distance. Dubrovnik\'s fame as a Game of Thrones filming location has introduced the city to a new generation of visitors, but its actual history — as the Republic of Ragusa, a diplomatic miracle that survived between empires through sheer cunning — is more remarkable than any fiction. Sunset from the western city walls, watching the sun drop into the Adriatic between the silhouettes of the islands, is one of the defining experiences of European travel. The restaurant scene has matured enormously in recent years, with serious Croatian chefs working with Dalmatian ingredients in refined settings inside and immediately outside the walls. Dubrovnik demands at least two full days — the monuments, the walls, the islands, and the evenings when the day-trippers have gone and the city returns to itself.',
    notes: ['Walk the city walls first thing at 8 am — by 10 am the crowds make the experience far less rewarding.', 'Buy a combined walls + cable car ticket at the Pile Gate for a 20% saving.', 'Excursion boats to Lokrum Island run from the Old Port every 30 minutes in summer.'],
  },
];

// Geographical order N→S — used for dynamic route building
export const ALL_CITIES_ORDERED = ['zagreb', 'ljubljana', 'opatija', 'rovinj', 'zadar', 'split', 'orebic', 'dubrovnik'];

// Legacy fixed route (kept for fallback/reference)
export const ROUTE = ['zagreb', 'ljubljana', 'rovinj', 'split', 'dubrovnik'];
export const TOTAL_DAYS = 4;

// ─── Activities per City per Vibe ─────────────────────────────────────────────
export const CITY_ACTIVITIES = {

  // ── Zagreb ────────────────────────────────────────────────────────────────
  zagreb: {
    historic: [
      { id: 'zg_castle',  name: 'Medvedgrad Castle Tour',    slot: 'morning',   fullDay: false, desc: 'Medieval fortress above Zagreb — panoramic city views and 900 years of history.',        addons: ['Private historian guide', 'Torch-lit evening variant', 'Medieval feast lunch'] },
      { id: 'zg_oldtown', name: 'Old Town & Dolac Market',   slot: 'afternoon', fullDay: false, desc: "Cobblestone Gornji Grad, the Cathedral, and Zagreb's iconic red-umbrella open market.",   addons: ['Guided storytelling walk', 'Market tasting basket'] },
      { id: 'zg_museum',  name: 'City Museum Deep Dive',     slot: 'afternoon', fullDay: false, desc: '900 years of Zagreb history compressed into immersive multimedia galleries.',              addons: ['Curator private tour', 'Photo permit'] },
    ],
    culinary: [
      { id: 'zg_truffle', name: 'Istrian Truffle Hunt',      slot: 'morning',   fullDay: true,  desc: 'Chase prized white truffles in Istrian forests with expert hunters and trained dogs.',   addons: ['Wine pairing dinner', 'Truffle oil gift set', 'Private guide'] },
      { id: 'zg_cook',    name: 'Zagreb Cooking Class',      slot: 'morning',   fullDay: false, desc: 'Hands-on štrukli, peka, and fresh pasta with a local chef in an Old Town kitchen.',       addons: ['Market visit', 'Recipe booklet', 'Wine pairing'] },
      { id: 'zg_wine',    name: 'Croatian Wine Tasting',     slot: 'afternoon', fullDay: false, desc: 'Curated cellar tasting of Graševina, Plavac Mali, and Malvazija with a sommelière.',      addons: ['Cheese & charcuterie board', 'Bottle to take home'] },
      { id: 'zg_food',    name: 'Night Food Tour',           slot: 'evening',   fullDay: false, desc: "Sample Zagreb's best konobas and street-food spots by lantern-light.",                   addons: ['Craft beer pairing', 'Rakija tasting'] },
    ],
    nature: [
      { id: 'zg_plitvice',name: 'Plitvice Lakes Day Trip',  slot: 'morning',   fullDay: true,  desc: "UNESCO World Heritage cascading turquoise lakes — Croatia's crown jewel, 2h from Zagreb.", addons: ['Private transport', 'Gourmet packed lunch', 'Photography guide'] },
      { id: 'zg_hike',    name: 'Medvednica Mountain Hike', slot: 'morning',   fullDay: false, desc: 'Beech-and-oak forest trails to Sljeme summit — Zagreb skyline views from the top.',       addons: ['Guided nature walk', 'Mountain breakfast picnic'] },
      { id: 'zg_garden',  name: 'Botanical Garden Stroll',  slot: 'afternoon', fullDay: false, desc: '10,000 plant species in a tranquil 19th-century garden in the city center.',              addons: ['Expert botanist guide'] },
    ],
    nightlife: [
      { id: 'zg_tkalci',  name: "Tkalčićeva Bar Crawl",     slot: 'evening',   fullDay: false, desc: "Zagreb's most vibrant pedestrian street — outdoor terraces, cocktails, live music.",     addons: ['VIP reservations', 'Craft cocktail masterclass'] },
      { id: 'zg_aqua',    name: 'Aquarius Club Night',       slot: 'evening',   fullDay: false, desc: 'Iconic lakeside superclub with international DJs and open-air dance floors.',              addons: ['VIP table', 'Bottle service'] },
    ],
    serenity: [
      { id: 'zg_spa',     name: 'Wellness & Spa Retreat',   slot: 'morning',   fullDay: false, desc: 'Traditional Croatian wellness — herbal wraps, thermal pools, and restorative massage.',   addons: ['Couple treatment', 'Aromatherapy upgrade', 'Post-spa brunch'] },
      { id: 'zg_yoga',    name: 'Sunrise Yoga at Jarun',    slot: 'morning',   fullDay: false, desc: "Guided outdoor yoga at Zagreb's serene lakeside as the city wakes up.",                  addons: ['Meditation session', 'Healthy breakfast after'] },
    ],
    adventure: [
      { id: 'zg_zip',     name: 'Zipline over Cetina Canyon',slot: 'morning',  fullDay: false, desc: '8 lines, 2km of flight above a dramatic river canyon — Croatia\'s ultimate zipline.',    addons: ['GoPro rental', 'Rafting combo'] },
      { id: 'zg_raft',    name: 'White Water Rafting',       slot: 'afternoon', fullDay: false, desc: 'Class III rapids on the wild Kupa River — adrenaline with canyon scenery.',               addons: ['Cliff jumping stop', 'BBQ riverside lunch'] },
      { id: 'zg_ferr',    name: 'Via Ferrata Climbing',      slot: 'morning',   fullDay: true,  desc: 'Climb iron-fixed routes up Medvednica\'s sheer rock faces — beginner to expert.',        addons: ['Gear rental', 'Certified guide'] },
    ],
    nautical: [
      { id: 'zg_sail',    name: 'Adriatic Sailing Charter',  slot: 'morning',   fullDay: true,  desc: "Charter a skippered sailboat along Croatia's 1,200-island coastline.",                  addons: ['Snorkeling gear', 'Onboard chef & lunch', 'Sunset extension'] },
      { id: 'zg_kayak',   name: 'Sea Kayaking Tour',         slot: 'morning',   fullDay: false, desc: 'Paddle through sea caves, beneath cliffs, and into secret turquoise lagoons.',           addons: ['Underwater snorkeling stop', 'Photo package'] },
    ],
    arts: [
      { id: 'zg_gallery', name: 'Gallery of Modern Art',     slot: 'morning',   fullDay: false, desc: "Definitive survey of Croatian modern art — Meštrović, Generalić, and beyond.",           addons: ['Curator private tour', 'Catalogue book'] },
      { id: 'zg_street',  name: 'Zagreb Street Art Walk',    slot: 'afternoon', fullDay: false, desc: 'Guided 90-min walk through the city\'s vibrant mural scene with a local artist.',        addons: ['Spray-paint workshop', 'Art print souvenir'] },
      { id: 'zg_atelier', name: "Artist's Atelier Visit",    slot: 'evening',   fullDay: false, desc: 'Private evening at a working studio in Gornji Grad — wine, conversation, art.',          addons: ['Artwork purchase option', 'Wine & aperitivo'] },
    ],
  },

  // ── Ljubljana ─────────────────────────────────────────────────────────────
  ljubljana: {
    historic: [
      { id: 'lj_castle',  name: 'Ljubljana Castle Tour',    slot: 'morning',   fullDay: false, desc: 'Hilltop castle with 800 years of history and sweeping views over the terracotta rooftops.', addons: ['Private guide', 'Virtual history experience', 'Cable car upgrade'] },
      { id: 'lj_bridge',  name: 'Triple Bridge & Old Town', slot: 'afternoon', fullDay: false, desc: "Plečnik's iconic triple bridge, the Dragon Bridge, and the Baroque Old Town riverside.", addons: ['Architecture guided tour', 'Plečnik highlights map'] },
      { id: 'lj_citymus', name: 'City Museum Ljubljana',    slot: 'afternoon', fullDay: false, desc: 'Roman Emona foundations and Slovenian history in an elegant 17th-century palace.',        addons: ['Curator tour', 'Roman ruins cellar visit'] },
    ],
    culinary: [
      { id: 'lj_market',  name: 'Central Market Tasting Tour',slot: 'morning', fullDay: false, desc: "Plečnik's covered market — local cheeses, cured meats, honey, and wild mushrooms.",      addons: ['Chef-led tasting', 'Market basket to keep', 'Recipe cards'] },
      { id: 'lj_cook',    name: 'Gostilna Cooking Class',   slot: 'morning',   fullDay: false, desc: 'Traditional Slovenian žlikrofi, potica cake, and buckwheat dishes with a family cook.',   addons: ['Wine pairing', 'Recipe booklet', 'Market shop before'] },
      { id: 'lj_wine',    name: 'Slovenian Wine & Cheese',  slot: 'afternoon', fullDay: false, desc: 'Rebula, Teran, and Sipon paired with karst cheese and prosciutto in a riverside cellar.', addons: ['Winery estate visit', 'Bottle to take home'] },
      { id: 'lj_dinner',  name: 'Farm-to-Table Dinner',     slot: 'evening',   fullDay: false, desc: 'Seasonal Slovenian cuisine at a riverside gostilna under the stars.',                     addons: ['Sommelier pairing', 'Private dining room'] },
    ],
    nature: [
      { id: 'lj_bled',    name: 'Lake Bled Day Trip',       slot: 'morning',   fullDay: true,  desc: 'Alpine fairy-tale — emerald lake, island church, medieval castle, and swimming coves.',   addons: ['Pletna rowing boat', 'Castle lunch', 'Cream cake (kremšnita)'] },
      { id: 'lj_tivoli',  name: 'Tivoli Park Morning Walk', slot: 'morning',   fullDay: false, desc: "Ljubljana's grand park — tree-lined promenades, ponds, and the Tivoli mansion gardens.",  addons: ['Guided botany walk', 'Morning yoga session'] },
      { id: 'lj_vintgar', name: 'Vintgar Gorge Hike',       slot: 'afternoon', fullDay: false, desc: '1.6km of boardwalks above rushing emerald waters through ancient carved limestone.',       addons: ['Private transport', 'Picnic lunch included'] },
    ],
    nightlife: [
      { id: 'lj_metelk',  name: 'Metelkova City After Dark', slot: 'evening',  fullDay: false, desc: 'Autonomous squat turned cultural hub — live bands, clubs, and street art at every turn.', addons: ['Guided street-art tour first', 'VIP club access'] },
      { id: 'lj_bar',     name: 'Riverside Bar Hopping',    slot: 'evening',   fullDay: false, desc: 'Open-air terraces along the Ljubljanica — craft beer, cocktails, and local crowds.',       addons: ['Cocktail tasting flight', 'Bar reservations'] },
    ],
    serenity: [
      { id: 'lj_spa',     name: 'Terme Čatež Thermal Spa',  slot: 'morning',   fullDay: false, desc: 'Slovenia\'s largest thermal complex — mineral pools, sauna world, and relaxation baths.', addons: ['Full-day pass', 'Massage upgrade', 'Transport included'] },
      { id: 'lj_yoga',    name: 'Morning Yoga on the Breg', slot: 'morning',   fullDay: false, desc: 'Gentle flow session on the peaceful riverside promenade as Ljubljana wakes up.',           addons: ['Meditation session after', 'Healthy breakfast included'] },
    ],
    adventure: [
      { id: 'lj_climb',   name: 'Rock Climbing — Kamnik',   slot: 'morning',   fullDay: true,  desc: 'Sport climbing on the limestone crags above Kamnik town — all abilities welcome.',        addons: ['Gear rental', 'Certified guide', 'Transport'] },
      { id: 'lj_cycle',   name: 'E-Bike Countryside Tour',  slot: 'afternoon', fullDay: false, desc: 'Pedal through Šmarna Gora forests and Polhov Gradec wine hills on electric bikes.',      addons: ['Picnic lunch stop', 'Wine tasting included'] },
    ],
    nautical: [
      { id: 'lj_kayak',   name: 'Ljubljanica River Kayak',  slot: 'morning',   fullDay: false, desc: 'Glide past Baroque bridges, hidden gardens, and dragon statues on a guided river kayak.', addons: ['Photography package', 'Sunrise early start'] },
      { id: 'lj_boat',    name: 'Electric Boat City Tour',   slot: 'afternoon', fullDay: false, desc: 'Silent electric boat cruise through the old town canal past Plečnik\'s architecture.',    addons: ['Wine & snacks on board', 'Sunset tour upgrade'] },
    ],
    arts: [
      { id: 'lj_moderna', name: 'Moderna Galerija (MG+)',   slot: 'morning',   fullDay: false, desc: 'Slovenia\'s finest modern and contemporary art in a landmark 1940s building.',             addons: ['Curator tour', 'Print catalogue'] },
      { id: 'lj_street',  name: 'Street Art & Murals Walk', slot: 'afternoon', fullDay: false, desc: 'Guided walk through Metelkova and Tabor\'s vibrant outdoor gallery of political murals.',  addons: ['Spray-paint workshop', 'Local artist meetup'] },
      { id: 'lj_plecnik', name: "Plečnik's Architecture Tour",slot: 'afternoon',fullDay: false, desc: 'Deep dive into Ljubljana\'s most iconic architect — markets, bridges, cemetery, library.',addons: ['Illustrated guide book', 'Private architect guide'] },
    ],
  },

  // ── Opatija ───────────────────────────────────────────────────────────────
  opatija: {
    historic: [
      { id: 'op_angiolina', name: 'Villa Angiolina & Gardens', slot: 'morning',   fullDay: false, desc: "The pioneering resort estate from 1844 that launched Opatija's fame — exotic botanical gardens and Habsburg grandeur.", addons: ['Guided botanical walk', 'Café Quarnero afternoon tea'] },
      { id: 'op_lungomare', name: 'Lungomare Heritage Walk',   slot: 'afternoon', fullDay: false, desc: '12km Austro-Hungarian promenade lined with grand villas, pavilions, and the iconic "Lady with the Seagull" statue.', addons: ['Architecture guide', 'Sunset extension to Lovran'] },
      { id: 'op_habsburg',  name: 'Habsburg Grand Hotel Tour', slot: 'afternoon', fullDay: false, desc: 'Behind-the-scenes of the legendary Kvarner Grand Hotel — Franz Joseph\'s favourite seaside retreat since 1884.', addons: ['Afternoon tea included', 'Historic photo archive tour'] },
    ],
    culinary: [
      { id: 'op_scallop',   name: 'Kvarner Scallop Experience',slot: 'morning',  fullDay: true,  desc: 'Fish with local divers for live Kvarner Bay scallops, taste raw on the boat, and cook them dockside with a chef.', addons: ['White wine pairing', 'Cres olive oil included', 'Chef prep class'] },
      { id: 'op_chef',      name: "Villa Milenij Chef's Table", slot: 'evening',  fullDay: false, desc: '5-star farm-to-Adriatic tasting menu in a Habsburg villa dining room — Croatia\'s finest seaside cuisine.', addons: ['Sommelier pairing', 'Kitchen visit & chef introduction', 'Recipe card'] },
      { id: 'op_wine',      name: 'Žlahtina Wine & Cheese',    slot: 'afternoon', fullDay: false, desc: 'Native Kvarner grape Žlahtina paired with island cheeses and Pag lamb prosciutto in a sea-view cellar.', addons: ['Cres island winery visit', 'Bottle to take home'] },
    ],
    nature: [
      { id: 'op_ucka',      name: 'Mount Učka Day Trip',       slot: 'morning',   fullDay: true,  desc: 'Drive to Vojak summit — 1400m above the Kvarner Gulf with griffon vultures soaring and sweeping sea views.', addons: ['Certified mountain guide', 'Packed gourmet lunch', 'Binoculars provided'] },
      { id: 'op_bays',      name: 'Ika & Ičići Hidden Bays',   slot: 'morning',   fullDay: false, desc: 'Secluded rocky swimming coves in the sheltered pine forest below the Riviera — calm, turquoise, unhurried.', addons: ['Snorkeling gear', 'Sea taxi to coves', 'Picnic basket'] },
    ],
    nightlife: [
      { id: 'op_casino',    name: 'Casino Ambasador Evening',  slot: 'evening',   fullDay: false, desc: 'Roulette and poker in the elegant casino of the historic Grand Hotel Ambasador — Habsburg glamour, black tie optional.', addons: ['Welcome cocktail', 'VIP chips package', 'Formal dress hire'] },
      { id: 'op_riviera',   name: 'Riviera Seafront Bar Crawl',slot: 'evening',   fullDay: false, desc: 'Outdoor terraces and cocktail bars lining the seafront boulevard as the Kvarner yachts glide in at sunset.', addons: ['Reserved terrace spots', 'Cocktail masterclass'] },
    ],
    serenity: [
      { id: 'op_thalasso',  name: 'Milenij Thalasso Spa',      slot: 'morning',   fullDay: false, desc: 'Sea-water therapy in a clifftop luxury spa — mineral pools, seaweed wraps, private sea-view cabanas.', addons: ['Couple treatment', 'Post-spa brunch', 'Champagne upgrade'] },
      { id: 'op_yoga',      name: 'Lungomare Sunrise Yoga',    slot: 'morning',   fullDay: false, desc: 'Guided flow on the sea promenade as the morning light hits the Kvarner Gulf — peaceful, transformative.', addons: ['Meditation session', 'Healthy breakfast after'] },
    ],
    adventure: [
      { id: 'op_kayak',     name: 'Kvarner Coastal Kayak',     slot: 'morning',   fullDay: false, desc: 'Paddle the dramatic Liburnian coastline between hidden sea caves and coves accessible only by water.', addons: ['Snorkeling stop at cave', 'Photo package', 'GoPro rental'] },
      { id: 'op_bike',      name: 'Opatija–Lovran E-Bike',     slot: 'afternoon', fullDay: false, desc: 'Cycle the coastal trail through fishing villages, Habsburg gardens, and the walled old town of Lovran.', addons: ['Wine tasting in Lovran', 'Picnic stop at panorama', 'E-bike rental included'] },
    ],
    nautical: [
      { id: 'op_losinj',    name: 'Cres & Lošinj Islands Sail',slot: 'morning',  fullDay: true,  desc: 'Sail the open Kvarner Bay to the dolphin sanctuary of Lošinj and Cres\'s medieval old harbour.', addons: ['Onboard chef & lunch', 'Dolphin watching tour', 'Snorkeling gear'] },
      { id: 'op_speed',     name: 'Kvarner Speedboat Tour',    slot: 'afternoon', fullDay: false, desc: 'Race to Cres\'s blue lagoons and the Osor medieval bridge on a fast-boat afternoon escape.', addons: ['Snorkeling gear', 'Seafood lunch on the island'] },
    ],
    arts: [
      { id: 'op_concert',   name: 'Croatian Music Institute',  slot: 'evening',   fullDay: false, desc: 'Chamber music performed in the 1820 institute where Brahms, Mahler, and Liszt once played.', addons: ['VIP front row seats', 'Programme book & interval wine'] },
      { id: 'op_gallery',   name: 'Villa Angiolina Art Show',  slot: 'afternoon', fullDay: false, desc: 'Contemporary Croatian art in the conserved greenhouse and garden pavilions of the historic villa estate.', addons: ['Curator private tour', 'Art book & catalogue'] },
    ],
  },

  // ── Rovinj ────────────────────────────────────────────────────────────────
  rovinj: {
    historic: [
      { id: 'rv_euphemia',name: 'St. Euphemia Bell Tower',  slot: 'morning',   fullDay: false, desc: '60m baroque tower rising above the Old Town — climb for sweeping Adriatic sea views.',    addons: ['Church interior tour', 'Private evening climb'] },
      { id: 'rv_oldtown', name: "Rovinj Old Town Walk",      slot: 'afternoon', fullDay: false, desc: 'Labyrinthine cobblestone lanes, colourful facades, and medieval city walls above the sea.', addons: ['Guided storytelling walk', 'Sunset terrace drinks'] },
      { id: 'rv_batana',  name: 'Batana Boat Museum',        slot: 'afternoon', fullDay: false, desc: "The story of Rovinj's iconic flat-bottomed fishing boats and the families who built them.", addons: ['Traditional boat ride', 'Fisherman dinner after'] },
    ],
    culinary: [
      { id: 'rv_truffle', name: 'White Truffle Hunt & Dinner',slot: 'morning', fullDay: true,  desc: 'Istria is the world\'s truffle capital — hunt with dogs in ancient oak forests, feast at dusk.', addons: ['Wine pairing dinner', 'Truffle oil gift set', 'Private hunter guide'] },
      { id: 'rv_fish',    name: 'Fish Market Cook & Taste',  slot: 'morning',   fullDay: false, desc: "Shop Rovinj's dawn fish market then cook branzino, scampi, and black risotto with a chef.", addons: ['Market guided tour', 'Recipe cards', 'Wine pairing'] },
      { id: 'rv_wine',    name: 'Istrian Wine Road Tasting', slot: 'afternoon', fullDay: false, desc: 'Malvazija and Teran tasting at a hilltop winery overlooking the Adriatic.',                addons: ['Vineyard estate tour', 'Bottle to take home'] },
      { id: 'rv_harbor',  name: 'Harbor Seafood Dinner',     slot: 'evening',   fullDay: false, desc: 'Fresh catch on a waterside terrace as fishing boats bob and the Old Town glows.',          addons: ['Sommelier wine pairing', 'Private terrace table'] },
    ],
    nature: [
      { id: 'rv_golden',  name: 'Golden Cape Forest Park',   slot: 'morning',   fullDay: false, desc: 'Mediterranean pine forest walks, secluded rocky coves, and underwater sea grass meadows.', addons: ['Guided snorkeling', 'Kayak rental included'] },
      { id: 'rv_kamenjak',name: 'Cape Kamenjak Reserve',     slot: 'morning',   fullDay: true,  desc: 'Wild southern Istrian cape with 30km of untouched cliffs, coves, and turquoise water.',    addons: ['Scooter rental', 'Cliff-jump guide', 'Beach BBQ lunch'] },
      { id: 'rv_birdwatch',name:'Island Birdwatching Boat',  slot: 'afternoon', fullDay: false, desc: 'Guided ornithology boat around the Rovinj Archipelago — cormorants, herons, rare terns.', addons: ['Binoculars provided', 'Ornithologist guide'] },
    ],
    nightlife: [
      { id: 'rv_valentino',name:'Valentino Sunset Cocktails', slot: 'evening',  fullDay: false, desc: 'Rovinj\'s legendary cliff-edge cocktail bar — sit on sea cushions as the sun drops.',     addons: ['Reserved cushion spot', 'Cocktail pairing flight'] },
      { id: 'rv_nightbar', name: 'Old Town Bar Crawl',        slot: 'evening',   fullDay: false, desc: 'Winding through candlelit lanes to hidden wine bars and aperitivo terraces.',              addons: ['Local bar guide', 'Craft rakija tasting'] },
    ],
    serenity: [
      { id: 'rv_wellness', name: 'Lone Bay Wellness Retreat', slot: 'morning',  fullDay: false, desc: 'Award-winning spa in the pine forest — thalasso pool, sea-salt scrubs, and floating rooms.', addons: ['Couple treatment', 'Aromatherapy upgrade', 'Healthy brunch'] },
      { id: 'rv_beach',    name: 'Sunrise Beach Meditation',  slot: 'morning',  fullDay: false, desc: 'Guided mindfulness practice on a secluded rocky cove as morning mist lifts from the sea.',  addons: ['Yoga session after', 'Healthy breakfast box'] },
    ],
    adventure: [
      { id: 'rv_kayak',    name: 'Sea Kayak Cave Exploration',slot: 'morning',  fullDay: false, desc: 'Paddle into sea caves, beneath limestone arches, and around the archipelago\'s hidden coves.', addons: ['Snorkeling stop', 'Underwater camera rental'] },
      { id: 'rv_cliff',    name: 'Cliff Diving Adventure',    slot: 'afternoon', fullDay: false, desc: '3m to 8m platforms at Kurent beach — guided jumps, swim to sea cave, expert supervision.',   addons: ['GoPro package', 'Wetsuit rental'] },
    ],
    nautical: [
      { id: 'rv_sail',     name: 'Archipelago Sailing Charter',slot: 'morning', fullDay: true,  desc: '14 islands, secluded anchorages, snorkeling in crystal lagoons, and onboard lunch.',        addons: ['Onboard chef', 'Snorkeling gear', 'Sunset extension'] },
      { id: 'rv_island',   name: 'Island Hop Speedboat',      slot: 'morning',  fullDay: false, desc: 'Fast-boat to St. Andrew (Red Island) and Sveti Ivan — swimming, ruins, and sea views.',    addons: ['Snorkeling gear rental', 'Picnic lunch'] },
    ],
    arts: [
      { id: 'rv_museum',   name: 'Rovinj Heritage Museum',    slot: 'morning',  fullDay: false, desc: 'Baroque palace museum — Istrian art, Roman finds, and the story of Rovinj\'s fishermen.',   addons: ['Curator private tour', 'Illustrated heritage book'] },
      { id: 'rv_grisia',   name: 'Grisia Street Gallery Walk', slot: 'afternoon',fullDay: false, desc: "Every doorstep is an open-air gallery — local painters, sculptors, and ceramicists.",    addons: ['Artist studio visit', 'Artwork acquisition guide'] },
    ],
  },

  // ── Zadar ─────────────────────────────────────────────────────────────────
  zadar: {
    historic: [
      { id: 'zd_forum',    name: 'Roman Forum & St. Donatus', slot: 'morning',   fullDay: false, desc: 'The largest Roman forum on the eastern Adriatic — 2000-year-old columns still standing in the open city square.', addons: ['Archaeologist private guide', 'After-hours access', 'Audio tour device'] },
      { id: 'zd_cathedral',name: 'Cathedral of St. Anastasia',slot: 'morning',   fullDay: false, desc: '12th-century Romanesque masterpiece housing St. Anastasia\'s relics — climb the bell tower for Adriatic views.', addons: ['Bell tower access', 'Church treasury private viewing'] },
      { id: 'zd_walls',    name: 'Venetian Land Gate & Walls',slot: 'afternoon', fullDay: false, desc: '16th-century Venetian fortifications built to resist the Ottoman advance — the monumental Land Gate still stands.', addons: ['Guided heritage walk', 'City walls panorama tour'] },
    ],
    culinary: [
      { id: 'zd_maraschino',name: 'Maraschino Distillery Tour',slot: 'afternoon',fullDay: false, desc: "Zadar's legendary cherry liqueur since 1821 — distillery tour with tasting of original, aged, and cocktail variants.", addons: ['Full tasting flight (5 variants)', 'Bottle to take home', 'Cocktail mixing class'] },
      { id: 'zd_market',   name: 'Market, Cook & Feast',      slot: 'morning',   fullDay: false, desc: 'Shop Zadar\'s covered market with a chef — Dalmatian season produce, local cheeses, and olive oil tasting.', addons: ['Guided market tour', 'Wine pairing', 'Recipe cards'] },
      { id: 'zd_seafood',  name: 'Waterfront Seafood Dinner', slot: 'evening',   fullDay: false, desc: 'Freshest Adriatic catch — sea bass, scampi, and black cuttlefish risotto on the ancient sea walls terrace.', addons: ['Sommelier wine pairing', 'Private terrace reservation'] },
    ],
    nature: [
      { id: 'zd_kornati',  name: 'Kornati National Park Cruise',slot: 'morning', fullDay: true,  desc: '89 uninhabited limestone islands in the most transparent sea in Europe — the "crowns of the Adriatic".', addons: ['Onboard chef & fish lunch', 'Snorkeling gear', 'Marine biologist guide'] },
      { id: 'zd_telascica',name: 'Telašćica Nature Park',     slot: 'morning',   fullDay: true,  desc: 'Salt lake warmer than the sea, 160m cliffs, wild Dalmatian donkeys, and absolute silence.', addons: ['Private speedboat', 'Cliffside picnic', 'Snorkeling equipment'] },
    ],
    nightlife: [
      { id: 'zd_organ',    name: 'Sea Organ Sunset Ritual',   slot: 'evening',   fullDay: false, desc: "Zadar's sunset (Alfred Hitchcock's \"most beautiful in the world\") + the sea-organ plays as waves hit the pipes.", addons: ['Champagne at sunset', 'Guided philosophy of light walk', 'Late night bar circuit'] },
      { id: 'zd_oldnight', name: 'Roman Ruins Night Life',    slot: 'evening',   fullDay: false, desc: 'Cocktails among 2000-year-old Roman Forum columns — student energy and ancient atmosphere combined.', addons: ['Guided bar route', 'Craft cocktail masterclass'] },
    ],
    serenity: [
      { id: 'zd_ugljan',   name: 'Ugljan Island Day Retreat', slot: 'morning',   fullDay: true,  desc: '15 min ferry to the "Island Garden" — olive groves, no tourists, monastery ruins, and crystal swimming bays.', addons: ['Bicycle rental on island', 'Olive oil tasting at farm', 'Packed picnic'] },
      { id: 'zd_beach',    name: 'Borik Beach Morning',       slot: 'morning',   fullDay: false, desc: 'Pine-shaded lagoon beach near Zadar — calm, crystal-clear, and far from the tourist crowds.', addons: ['Sun lounger & umbrella', 'Morning yoga session', 'Healthy breakfast at beach café'] },
    ],
    adventure: [
      { id: 'zd_kayak',    name: 'Sea Kayak the City Walls',  slot: 'morning',   fullDay: false, desc: 'Paddle Zadar\'s ancient sea walls from the outside — Roman history viewed from the Adriatic.', addons: ['Snorkeling stop at old harbour', 'Underwater camera rental', 'History commentary'] },
      { id: 'zd_kite',     name: 'Kite Surfing at Nin Lagoon',slot: 'morning',   fullDay: false, desc: 'Europe\'s only fully accessible kite-surfing lagoon — crystal-clear shallow water, consistent Bora wind.', addons: ['Equipment rental included', 'Instructor for beginners', 'GoPro package'] },
    ],
    nautical: [
      { id: 'zd_archip',   name: 'Zadar Archipelago Sailing', slot: 'morning',   fullDay: true,  desc: 'Navigate through 300+ islands in the Zadar channel — pristine Silba, Olib, and Molat islands.', addons: ['Onboard chef & lunch', 'Snorkeling gear', 'Sunset anchorage'] },
      { id: 'zd_dugi',     name: 'Dugi Otok Blue Cave Boat',  slot: 'morning',   fullDay: false, desc: 'Race to Dugi Otok\'s famous blue cave, crystal Sakarun beach, and a lighthouse seafood lunch.', addons: ['Snorkeling gear', 'Lighthouse restaurant reservation', 'Photo package'] },
    ],
    arts: [
      { id: 'zd_seaorgan', name: 'Sea Organ & Sun Salutation',slot: 'morning',   fullDay: false, desc: "Nikola Bašić's world-famous sound installation powered by Adriatic waves — meditative, unique, unmissable.", addons: ['Architecture guided tour', 'Photography masterclass session'] },
      { id: 'zd_glass',    name: 'Museum of Ancient Glass',   slot: 'afternoon', fullDay: false, desc: '2000 years of glass-blowing on the Adriatic coast — Roman vessels, Venetian masterpieces, live demos.', addons: ['Private glassblowing lesson', 'Curator private tour', 'Glass souvenir to make'] },
    ],
  },

  // ── Split ─────────────────────────────────────────────────────────────────
  split: {
    historic: [
      { id: 'sp_palace',  name: "Diocletian's Palace Tour", slot: 'morning',   fullDay: false, desc: 'A living Roman palace — 1,700 years old and still home to 3,000 residents inside the walls.', addons: ['Private archaeologist guide', 'Underground cellars tour', 'Evening torchlight walk'] },
      { id: 'sp_gallery', name: 'Meštrović Gallery',        slot: 'afternoon', fullDay: false, desc: "Croatia's greatest sculptor's sumptuous villa — monumental bronzes overlooking the sea.",    addons: ['Curator tour', 'Print catalogue'] },
      { id: 'sp_walls',   name: 'Old Town Historic Walk',   slot: 'morning',   fullDay: false, desc: "Cathedral, Peristyle, Golden Gate, and the Palace's ancient spine — 2000 years in 2 hours.", addons: ['Licensed guide', 'Hidden alley route', 'Coffee at Peristyle'] },
    ],
    culinary: [
      { id: 'sp_peka',    name: 'Peka Cooking Class',       slot: 'morning',   fullDay: false, desc: 'Traditional Dalmatian slow-roasting under the bell — lamb, vegetables, and octopus peka.', addons: ['Market shopping before', 'Wine pairing', 'Recipe booklet'] },
      { id: 'sp_market',  name: 'Riva Fish Market & Feast', slot: 'morning',   fullDay: false, desc: 'Dawn market with local fishermen then branzino and scampi in a converted palace vault.',   addons: ['Chef-guided selection', 'Wine pairing', 'Market basket'] },
      { id: 'sp_wine',    name: 'Dalmatian Wine Cellar',    slot: 'afternoon', fullDay: false, desc: 'Plavac Mali, Pošip, and Prošek tasting in a cave cellar cut into the palace foundations.',  addons: ['Paired charcuterie board', 'Three bottles to take home'] },
      { id: 'sp_konoba',  name: 'Konoba Night Dinner',      slot: 'evening',   fullDay: false, desc: "Dalmatian home cooking — brodetto fish stew, prošek dessert wine, candlelit stone walls.",  addons: ['Live klapa music', 'Sommelier pairing'] },
    ],
    nature: [
      { id: 'sp_krka',    name: 'Krka Waterfalls Day Trip', slot: 'morning',   fullDay: true,  desc: 'UNESCO waterfalls — swim at the base of Skradinski Buk, ancient monastery on the island.', addons: ['Private boat tour', 'Packed gourmet lunch', 'Photography guide'] },
      { id: 'sp_cetina',  name: 'Cetina Canyon Hike',       slot: 'morning',   fullDay: false, desc: 'Dramatic canyon gorge walk from Omiš — turquoise river, pirate fortress, limestone cliffs.', addons: ['Fortress climb', 'Rafting combo', 'Packed lunch'] },
      { id: 'sp_marjan',  name: 'Marjan Hill Sunrise',      slot: 'morning',   fullDay: false, desc: 'Forest-covered peninsula above Split — trails, chapels, and the best city sunrise view.',    addons: ['Expert guide', 'Breakfast picnic on the summit'] },
    ],
    nightlife: [
      { id: 'sp_bacvice',  name: 'Bačvice Beach Club Night', slot: 'evening',  fullDay: false, desc: 'Split\'s famous shallow-water beach transforms at night — clubs, bars, picigin players.',   addons: ['VIP table', 'Bottle service'] },
      { id: 'sp_oldnight', name: 'Palace Old Town Night',   slot: 'evening',   fullDay: false, desc: "Bar hop through ancient Roman rooms, vaulted cellars, and candlelit Peristyle terraces.",   addons: ['Guided bar circuit', 'Cocktail masterclass'] },
    ],
    serenity: [
      { id: 'sp_beach',    name: 'Kaštelet Beach Morning',  slot: 'morning',   fullDay: false, desc: 'Private pebble beach at the foot of the Meštrović Gallery — calm, turquoise, unhurried.',  addons: ['Sun lounger & umbrella', 'Morning yoga session'] },
      { id: 'sp_spa',      name: 'Palace Wellness Spa',     slot: 'afternoon', fullDay: false, desc: 'Restored Roman vault spa — hot stone massage, salt room, and ancient thermal traditions.',   addons: ['Couple treatment', 'Post-spa brunch'] },
    ],
    adventure: [
      { id: 'sp_raft',     name: 'Cetina River Rafting',    slot: 'morning',   fullDay: false, desc: 'Class III Cetina rapids through a dramatic limestone canyon — swimming holes between runs.', addons: ['Cliff jumping stop', 'BBQ riverside lunch'] },
      { id: 'sp_zip',      name: 'Zipline over Cetina',     slot: 'afternoon', fullDay: false, desc: '8 lines above the canyon gorge — the longest zipline experience in Dalmatia.',              addons: ['GoPro rental', 'Canyon hike combo'] },
      { id: 'sp_hvar',     name: 'Hvar Island Adventure',   slot: 'morning',   fullDay: true,  desc: 'Fast boat to the lavender island — sea caves, cliff jumping, and Hvar town lunch.',         addons: ['Boat snorkeling', 'Hvar restaurant reservation'] },
    ],
    nautical: [
      { id: 'sp_bluecave', name: 'Blue Cave & Hvar Excursion',slot:'morning',  fullDay: true,  desc: 'Vis island\'s magical luminous cave + Pakleni island beach club + Hvar waterfront lunch.',  addons: ['Snorkeling gear', 'Champagne on board', 'Hvar restaurant'] },
      { id: 'sp_brac',     name: 'Brač Island Sailing Day', slot: 'morning',   fullDay: false, desc: 'Sail to Brač — Zlatni Rat golden beach, white stone villages, and olive groves.',          addons: ['Paddleboard rental', 'Olive oil tasting on island'] },
    ],
    arts: [
      { id: 'sp_mestrovic',name: 'Meštrović Gallery',       slot: 'morning',   fullDay: false, desc: "Croatia's greatest sculptor's personal villa — monumental biblical bronzes, sea terrace.",   addons: ['Curator private tour', 'Sculpture garden evening'] },
      { id: 'sp_artpalace',name: 'Palace Art Walk',         slot: 'afternoon', fullDay: false, desc: 'Contemporary galleries, ateliers, and pop-ups operating inside 2,000-year-old Roman rooms.', addons: ['Artist studio visit', 'Artwork acquisition'] },
    ],
  },

  // ── Orebić ────────────────────────────────────────────────────────────────
  orebic: {
    historic: [
      { id: 'or_franciscan',name: 'Franciscan Monastery Orebić',slot: 'morning', fullDay: false, desc: '15th-century monastery perched 160m above the sea — famous treasury of maritime ex-votos and paintings.', addons: ['Private guided tour', 'Bell tower access', 'Monastery wine tasting'] },
      { id: 'or_korcula',  name: 'Korčula Old Town Day Trip', slot: 'morning',   fullDay: true,  desc: 'Ferry to Marco Polo\'s birthplace — intact medieval walls, palaces, cathedral, and the Moreška sword dance.', addons: ['Marco Polo house visit', 'Moreška sword dance show', 'Seafood dinner in Korčula'] },
      { id: 'or_maritime', name: 'Maritime Museum Orebić',    slot: 'afternoon', fullDay: false, desc: 'The Pelješac peninsula bred Croatia\'s greatest sea captains — their ships, logbooks, and stories.', addons: ['Curator private tour', 'Captain\'s logbook replica gift'] },
    ],
    culinary: [
      { id: 'or_dingac',   name: 'Dingač Wine Road Tour',     slot: 'morning',   fullDay: true,  desc: 'The king of Croatian reds harvested on near-vertical slopes — vineyard walk, 3 estate tastings, winemaker lunch.', addons: ['Wine case to take home', 'Winemaker lunch included', 'Vineyard overnight option'] },
      { id: 'or_oysters',  name: 'Mali Ston Oyster Farm',     slot: 'morning',   fullDay: false, desc: 'Pull live oysters and mussels from Europe\'s cleanest shellfish farm, then eat them on the boat with white wine.', addons: ['White wine pairing', 'Mussel chowder included', 'Optional cooking class'] },
      { id: 'or_dinner',   name: 'Pelješac Seafood Konoba',   slot: 'evening',   fullDay: false, desc: 'Freshest fish, Pelješac wines, and traditional peka under the stars at a family konoba above the sea.', addons: ['Sommelier pairing', 'Private terrace', 'Klapa music performance'] },
    ],
    nature: [
      { id: 'or_beach',    name: 'Trstenica Beach',           slot: 'morning',   fullDay: false, desc: 'The finest beach on Pelješac — 1km of clear turquoise water, pine shade, and views across to Korčula island.', addons: ['Sun lounger & umbrella', 'Paddleboard rental', 'Snorkeling gear'] },
      { id: 'or_mljet',    name: 'Mljet National Park Day',   slot: 'morning',   fullDay: true,  desc: 'Croatia\'s "greenest island" — the two saltwater lakes, a 12th-century Benedictine island monastery, and ancient forest.', addons: ['Bike rental on island', 'Monastery boat tour', 'Picnic lunch'] },
    ],
    nightlife: [
      { id: 'or_sunset',   name: 'Orebić Sunset Terrace Bar', slot: 'evening',   fullDay: false, desc: 'The most dramatic sunset in Dalmatia — the narrow channel between Pelješac and Korčula turns deep gold.', addons: ['Reserved terrace table', 'Champagne sunset package'] },
      { id: 'or_klapa',    name: 'Klapa Evening at the Harbour',slot: 'evening', fullDay: false, desc: 'Traditional Dalmatian a cappella polyphonic singing by the sea — deeply Croatian and unforgettable.', addons: ['VIP front row seats', 'Post-concert wine with performers'] },
    ],
    serenity: [
      { id: 'or_yoga',     name: 'Sunrise Yoga at Trstenica', slot: 'morning',   fullDay: false, desc: 'Guided flow on the quiet beach facing Korčula as the sun rises over the Pelješac mountains.', addons: ['Meditation session after', 'Healthy breakfast', 'Private session option'] },
      { id: 'or_spa',      name: 'Aminess Grand Azur Spa',    slot: 'afternoon', fullDay: false, desc: 'Sea-view treatment rooms — signature Dingač wine body treatment and thalassotherapy pools.', addons: ['Couple treatment', 'Post-spa wine tasting', 'Private pool access'] },
    ],
    adventure: [
      { id: 'or_kayak',    name: 'Kayak to Korčula',          slot: 'morning',   fullDay: false, desc: 'Paddle the narrow blue channel between Orebić and Korčula island — Croatia\'s most scenic kayak crossing.', addons: ['History commentary', 'Snorkeling at sea cave', 'Photo package'] },
      { id: 'or_kite',     name: 'Kite Surfing at Viganj',    slot: 'morning',   fullDay: false, desc: 'Europe\'s top kite spot — the Maestral wind blows every afternoon, crystal-clear shallow water.', addons: ['Equipment rental included', 'Instructor for beginners', 'Advanced freestyle lesson'] },
    ],
    nautical: [
      { id: 'or_sail',     name: 'Pelješac & Korčula Sailing',slot: 'morning',  fullDay: true,  desc: 'Sail from Orebić through the archipelago to Korčula, Badija island monastery, and hidden anchorages.', addons: ['Onboard chef & lunch', 'Snorkeling gear', 'Sunset anchorage option'] },
      { id: 'or_hvar',     name: 'Hvar & Vis Speedboat Day',  slot: 'morning',   fullDay: true,  desc: 'Race to Hvar\'s lavender hills and Vis island\'s Blue Cave — the ultimate Dalmatian island circuit.', addons: ['Blue Cave entry', 'Hvar restaurant reservation', 'Snorkeling gear'] },
    ],
    arts: [
      { id: 'or_klapa_c',  name: 'Klapa Festival Performance',slot: 'evening',  fullDay: false, desc: 'Professional Dalmatian klapa ensemble performs polyphonic a cappella on the waterfront.', addons: ['Pre-concert wine reception', 'Meet the performers', 'Programme book'] },
      { id: 'or_wine_art', name: 'Dingač Cellar Art Experience',slot: 'afternoon',fullDay: false, desc: 'Contemporary Croatian art exhibited inside a working Dingač wine cellar — a unique fusion of art and viticulture.', addons: ['Private tasting flight', 'Art purchase option', 'Winemaker\'s talk'] },
    ],
  },

  // ── Dubrovnik ─────────────────────────────────────────────────────────────
  dubrovnik: {
    historic: [
      { id: 'db_walls',    name: 'City Walls Walk',          slot: 'morning',   fullDay: false, desc: '2km walk atop the medieval walls — turquoise sea on one side, terracotta Old Town on the other.', addons: ['Private guide', 'Sunrise early-access', 'Photo spots tour'] },
      { id: 'db_rector',   name: "Rector's Palace",          slot: 'afternoon', fullDay: false, desc: 'Gothic–Renaissance palace of Dubrovnik\'s Republic — 600 years of independence on display.', addons: ['Curator private tour', 'Period costume photo'] },
      { id: 'db_franciscan',name:'Franciscan Monastery',     slot: 'morning',   fullDay: false, desc: 'One of Europe\'s oldest pharmacies (1317), Gothic cloister garden, and medieval frescoes.',  addons: ['Cloisters evening visit', 'Pharmacy products as gifts'] },
    ],
    culinary: [
      { id: 'db_seafood',  name: 'Konoba Maritime Seafood',  slot: 'evening',   fullDay: false, desc: 'Dalmatian oysters, black risotto, and grilled sea bass on a terrace inside the old walls.',  addons: ['Wine pairing by sommelière', 'Private terrace booking'] },
      { id: 'db_peljesac', name: 'Pelješac Wine Road',       slot: 'morning',   fullDay: true,  desc: 'Drive the Pelješac peninsula — Dingač and Mali Ston oysters at three family estates.',       addons: ['Private transport', 'Oyster farm visit', 'Dalmatian lunch'] },
      { id: 'db_cooking',  name: 'Old Town Cooking Class',   slot: 'morning',   fullDay: false, desc: 'Learn buzara, prstaci clams, and rozata dessert in a stone-walled Old Town kitchen.',        addons: ['Market tour before', 'Recipe cards', 'Wine pairing'] },
    ],
    nature: [
      { id: 'db_lokrum',   name: 'Lokrum Island Day',        slot: 'morning',   fullDay: true,  desc: 'Monastery ruins, peacocks, botanical garden, Dead Sea lake, and Game of Thrones sets.',     addons: ['Boat to island', 'Guided heritage walk', 'Snorkeling gear'] },
      { id: 'db_srd',      name: 'Mount Srđ Sunrise Hike',   slot: 'morning',   fullDay: false, desc: 'Hike through scrub above the city — fortress ruins and the most dramatic Old Town view.',    addons: ['Cable car return', 'Breakfast at fortress café'] },
      { id: 'db_cave',     name: 'Betina Cave Snorkeling',   slot: 'afternoon', fullDay: false, desc: 'Boat to a hidden sea cave with crystal-clear water, stalactites, and colourful fish.',       addons: ['Snorkeling gear', 'Guide included', 'Picnic on boat'] },
    ],
    nightlife: [
      { id: 'db_buza',     name: 'Buža Bar Cliff Cocktails', slot: 'evening',   fullDay: false, desc: 'Iconic bar hewn into the city walls — dive off the cliffs at sunset, cocktails in hand.',   addons: ['Reserved cliff spot', 'Cocktail pairing flight'] },
      { id: 'db_oldbar',   name: 'Old Town Bar Night',       slot: 'evening',   fullDay: false, desc: 'Stradun cocktails, Gradska Kavana, and hidden wine cellars in the car-free old city.',       addons: ['Guided bar circuit', 'Champagne on the walls'] },
    ],
    serenity: [
      { id: 'db_lapad',    name: 'Lapad Bay Beach Morning',  slot: 'morning',   fullDay: false, desc: 'Quiet pine-shaded bay west of the city — clear water, no crowds, morning swim and coffee.',  addons: ['Sun lounger & umbrella', 'Morning yoga on the beach'] },
      { id: 'db_spa',      name: 'Bellevue Hotel Spa',       slot: 'afternoon', fullDay: false, desc: 'Cliff-edge five-star spa above the Adriatic — sea-view treatment rooms and infinity pool.',   addons: ['Couple treatment', 'Champagne after'] },
    ],
    adventure: [
      { id: 'db_kayak',    name: 'Kayak Around the Walls',   slot: 'morning',   fullDay: false, desc: 'Sea kayak beneath the medieval walls, into sea caves, and around the old city sea gate.',    addons: ['Snorkeling stop', 'Photo package', 'Sunrise option'] },
      { id: 'db_zipline',  name: 'Zipline Mount Srđ',        slot: 'morning',   fullDay: false, desc: '150m drop from the mountain fortress over the city rooftops to the sea below.',              addons: ['GoPro rental', 'Tandem option'] },
    ],
    nautical: [
      { id: 'db_elaphiti', name: 'Elaphiti Islands Sailing', slot: 'morning',   fullDay: true,  desc: 'Three uninhabited islands by sail — Koločep, Lopud, Šipan — beaches, ruins, and fish lunch.', addons: ['Onboard chef & lunch', 'Snorkeling gear', 'Sunset extension'] },
      { id: 'db_cavekayak',name: 'Blue Cave Kayak Tour',     slot: 'morning',   fullDay: false, desc: 'Paddle into luminous sea caves along the Dubrovnik coast — guide, photos, and history.',     addons: ['Underwater camera rental', 'Snorkeling stop'] },
    ],
    arts: [
      { id: 'db_warphotos',name: 'War Photo Limited',        slot: 'afternoon', fullDay: false, desc: 'Devastating and beautiful photojournalism documenting modern conflict — a must-see gallery.', addons: ['Curator talk', 'Print purchase option'] },
      { id: 'db_got',      name: 'Game of Thrones Locations',slot: 'afternoon', fullDay: false, desc: "King's Landing in real life — Lovrijenac, Minčeta Tower, the Blackwater Bay scenes.",      addons: ['Costume photo package', 'Private guide', 'Dinner at filming site'] },
    ],
  },
};

// ─── AI Suggestions ───────────────────────────────────────────────────────────
export const AI_SUGGESTIONS = {
  historic_culinary: {
    destination: 'Rovinj (Istria)',
    copy: "Based on your Culinary & Historic vibes, a 3-hour drive to Rovinj, Istria is the perfect next stop — medieval hilltop streets, black truffle country, and Adriatic seafood. Shall we?",
  },
  historic_nature: {
    destination: 'Plitvice Region',
    copy: "Your Historic & Nature combination points straight to Plitvice — ancient forests, UNESCO lakes, and Roman-era roads nearby. A 2-hour drive to paradise. Shall we?",
  },
  culinary_nature: {
    destination: 'Rovinj (Istria)',
    copy: "Culinary & Nature? Istria is calling — truffle forests, organic vineyards, and the cleanest Adriatic swimming. Rovinj in 3 hours. Shall we?",
  },
  default: {
    destination: 'Rovinj (Istria)',
    copy: "Based on your selected vibes, a 3-hour drive to Rovinj (Istria) is the perfect next chapter — intimate streets, world-class cuisine, and golden sunsets. Shall we?",
  },
};

export function getAISuggestionKey(selectedVibes) {
  if (!selectedVibes || selectedVibes.length < 2) return 'default';
  const sorted = [...selectedVibes].sort();
  const key = `${sorted[0]}_${sorted[1]}`;
  return key in AI_SUGGESTIONS ? key : 'default';
}
