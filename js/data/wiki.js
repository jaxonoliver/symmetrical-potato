/* Wiki pages: vehicles, activities, collectibles, music, theories, trailer moments.
   Everything here comes from pages I read (PowerPyx, GTA6 Community Wiki, Rockstar's site) or is marked as not captured.
   Names keep the source spelling. g: = guide id, m: = place id. */
window.LF = window.LF || {};

LF.vehicles = [
  { id: 'vg-moses', n: "Moses' steal list", g: 'sm-moses-vehicles', note: 'Bring each to Moses\' shop in Port Gellhorn. Pay depends on the car and its condition. Order is the order Moses gives them.',
    items: ['Declasse Yosemite 1500 ($1,850, per PowerPyx)', 'Karin Futo ($1,500)', 'Annis Hellion', 'BF Bandito', 'Declasse Vamos', 'Western Nightblade'], src: 'steal-vehicles-for-moses' },
  { id: 'vg-randy', n: "Randy's wish list (16 cars)", g: 'sm-randy-wishlist', note: 'Starts in Balsero, Vice City after Chapter 3. Pay depends on the car plus a condition bonus. PowerPyx\'s objective list spells #8 "Jagular"; its numbered list spells it "Jugular". I use the numbered list.',
    items: ['Granforma Zorrusso', 'Pegassi Vitello', 'Pegassi Infernus', 'Buckingham Windsor Drop', 'Pegassi Toros', 'Pegassi Tempesta', 'Ascot Paragon', 'Ocelot Jugular', 'Buckingham Jubilee', 'Grotti Itali RSX', 'Pfister Growler', 'Bravado Gauntlet Hellfire', 'Piccia Furia', 'Benefactor Dubsta', 'Bravado Banshee', 'Gallivanter Baller ST-D'], src: 'randys-wish-list-car-locations' },
  { id: 'vg-randy-story', n: "Randy's named jobs", g: 'sm-randy-coquette', note: 'Questline order per PowerPyx: Randy\'s Wish List, Steal the Coquette D10, Dale Mamba, Mansion Thrax, Delivery Day, Collect the Tempesta.',
    items: ['Coquette D10', 'Declasse Mamba GT', 'Truffade Thrax', 'Tempesta'], src: 'randys-wish-list-car-locations' },
  { id: 'vg-wyman', n: "Wyman's rebuilds (5 cars, Ultimate Edition)", g: 'sm-wyman-cars', note: 'You find wrecks, scan them with WAiNK, then pay Wyman to rebuild. Collect at his scrapyard east of Capri. Registering costs a small fee. Warning: the mission can break if you start it in Chapter 4 or later.',
    items: ["'67 Transgressor", "'70 Riata", "'64 Mamba GT", 'Reynolds Kit Car', "'72 Deviant"], src: 'find-cars-for-wyman' },
  { id: 'vg-rewards', n: 'Vehicles and tools you get as rewards', g: 'sm-moses-vehicles', note: 'Reward text from the PowerPyx Moses page.',
    items: ['Moses job: Slim Jim, the Scooter Bros app (call your own vehicle anywhere), a free registered car for Lucia, and the right to sell untracked cars and register vehicles at his garage'], src: 'moses-take-a-vehicle-to-moses' },
  { id: 'vg-trackers', n: 'Tracker rules (stealing)', g: 'sm-moses-vehicles', note: 'PowerPyx: low-end cars usually have no tracker, mid-tier have a standard tracker, supercars have an advanced one. A standard tracker alerts police where you stole the car. An advanced tracker calls police to you if you drive too slow, and needs the Key Cloner (Chapter 3 story). Scan with WAiNK.',
    items: [], tr: ['tr-hold-up-waink', 'tr-slim-jim'], src: 'moses-take-a-vehicle-to-moses' }
];

LF.activities = [
  { id: 'ac-fishing', n: 'Fishing', g: ['sm-cal-bigger-fish'], tr: ['tr-cal-anchor'], note: 'Cal\'s fishing job. Anchor the boat so it stays on the spot.' },
  { id: 'ac-diving', n: 'Treasure diving and shipwrecks', g: ['sm-kenton-dive-sites', 'sm-kenton-check-in'], tr: ['tr-hold-up-waink'], note: 'Seven Kenton sets. Boat, scuba gear, metal detector from the item wheel.' },
  { id: 'ac-hunting', n: 'Hunting', g: ['sm-bret-veteran', 'sm-bret-decks'], tr: ['tr-focus-highlight', 'tr-boar-photo', 'tr-bret-text-workaround'], note: 'Bret\'s target decks. Carcasses must be Good or Pristine. Solo as Jason only.' },
  { id: 'ac-racing', n: 'Street racing', g: ['sm-yago-race', 'sm-yago-race-against'], tr: [], note: 'Yago\'s race jobs. PowerPyx lists them as separate missions.' },
  { id: 'ac-dirt', n: 'Mud Club and dirt racing', g: ['sm-billy-mud-club', 'sm-billy-twist-wrist'], tr: [], note: 'Billy\'s Thrillbilly Mud Club jobs.' },
  { id: 'ac-stunts', n: 'Stunts and stunt jumps', g: ['sm-papa-stunts', 'sm-papa-stuntman'], tr: ['tr-stunt-reset'], note: 'Papa Audacity\'s stunt jobs.' },
  { id: 'ac-robbery', n: 'Robberies and tips', g: ['sm-yasmani-atm', 'sm-yasmani-jewelry', 'sm-yasmani-bank', 'sm-dunk-tips'], tr: ['tr-atm-winch', 'tr-hand-bag'], note: 'Yasmani\'s jobs and Dunk\'s tips. Dunk\'s guide is a stub: I read no source for it.' },
  { id: 'ac-hunt-animals', n: 'Animal rescue and dodos', g: ['sm-dodos-chimp', 'sm-dodos-orca', 'sm-dodos-dodo', 'sm-dodos-fracking'], tr: ['tr-focus-highlight', 'tr-go-solo'], note: 'The Dodos questline.' }
];

LF.collectibles = [
  { id: 'co-kenton', n: 'Kenton sets (shipwrecks)', total: 7, g: 'sm-kenton-dive-sites', note: 'PowerPyx says at least 5 of 7 count toward 100%. Each set has several treasures. Names below are the sets.',
    items: ['Nuestra Senora De La Etica Laxa', 'Nuestra Senora De La Noche', 'Urca De Cinco Torres', 'Nuestra Senora Lujuriosa', 'Urca De Santa Sierra', 'Bobcat Dive Site', 'Belpoint Strait'] },
  { id: 'co-bret', n: "Bret's target decks", total: 15, g: 'sm-bret-decks', note: 'PowerPyx lists 12 animal decks and 3 Snapmatic decks.',
    items: ['Adrenal Glands and Venison', 'Hog Endocrine Glands', 'Cane Toad Venom Glands', 'Rattlesnake Venom and an Armadillo Shell', 'Black Fur and Predator Glands', 'Crocodile Meat and Cottonmouth Glands', 'White Fur and Feathers', 'Boar Meat and Bear Meat', 'Turtle Shells and Iguana Genes', 'Musk Glands and Gator Skin', 'Iguana Glands and Turtle Meat', 'Rare Pelts and Rarer Glands', 'Snapmatic Panther', 'Snapmatic Coyote', 'Snapmatic White Fox'] },
  { id: 'co-randy', n: "Randy's wish list cars", total: 16, g: 'sm-randy-wishlist', note: 'Full list on the Vehicles page.', items: [] },
  { id: 'co-moses', n: "Moses' cars", total: 6, g: 'sm-moses-vehicles', note: 'Full list on the Vehicles page.', items: [] },
  { id: 'co-wyman', n: "Wyman's cars", total: 5, g: 'sm-wyman-cars', note: 'Ultimate Edition only.', items: [] },
  { id: 'co-labs', n: 'Kitty Litter labs', total: 14, g: 'sm-tyrone-labs', note: 'PowerPyx says 14. I counted 13 "Location" entries in the page text I saved, so one may be missing from my copy. Recheck on the source. Destroying labs pays $2,000 or $2,500 each by BuckMe. Labs are not missable and stay destroyed. Required for Tyrone\'s "Spin on This" trophy/achievement.',
    items: ['Story lab (1)', 'Balsero (3)', 'Crosstown (3)', 'Tequesta (2)', 'Salton (1)', 'Little Cuba (1)', 'Central Rockridge (1)', 'Decor District (1)'], count_note: '13 counted' },
  { id: 'co-effigies', n: 'Tree effigies', total: 3, g: 'sm-kirk-effigies', note: 'Kirk\'s second job.', items: [] }
];

LF.music = {
  status: 'stub',
  note: 'I could not capture the radio station list or track listing. What I have comes from Rockstar\'s site and one retailer note.',
  facts: [
    'Rockstar\'s site mentions an official score, soundtrack and in-game radio.',
    '"The Album (Deluxe Edition)" is listed with a Nov 23, 2026 date in my notes.'
  ],
  missing: ['Station names and hosts', 'Track list per station', 'Which stations unlock when'],
  src: [{ l: 'Rockstar Games: Grand Theft Auto VI', u: 'https://www.rockstargames.com/VI' }]
};

LF.theories = [
  { id: 'th-star-chart', n: 'Star-chart markings: a new Mount Chiliad?', label: 'Fan theory', spoiler: 0,
    claim: 'Statues at the Monument of Leonidan Supremacy, north of Port Gellhorn, carry markings that look like an alien star chart. Some fans think it points to a puzzle like GTA V\'s Mount Chiliad.',
    evidence: ['IGN reports markings found by Redditor u/akspree: horse statues wear metal sculptures that look like a star chart, and the stone base has carved stars and shapes.', 'One statue has a traffic cone on its head, which IGN reads as a nod to the Wellington statue in Glasgow.', 'Nobody has said what the markings mean (per the wiki).'],
    against: ['No game text or developer statement links the markings to a puzzle.'],
    src: [{ l: 'GTA6 Community Wiki: Easter eggs (cites IGN on X and an r/GTA6 post)', u: 'https://gta6communitywiki.com/secrets/easter-eggs', note: 'I did not open the IGN post or the Reddit thread.' }], attach: [] },
  { id: 'th-reverse-trailer', n: 'Trailer order is reversed', label: 'Fan theory', spoiler: 0, outdated: 1,
    claim: 'Some fans said the trailers show the story in reverse order.',
    evidence: ['Evidence not captured. I only saw this in search listings and did not open the original post.'],
    against: ['Not tested against the released game.'],
    src: [], missing: 'Original source link and its evidence.', attach: [] },
  { id: 'th-date-dec27', n: 'A trailer drop on Dec 27', label: 'Fan theory', spoiler: 0, outdated: 1,
    claim: 'A pre-launch date guess for a new trailer.',
    evidence: ['Evidence not captured. Search listing only.'],
    against: ['The game is out, so this is outdated. Kept so you can find it.'],
    src: [], missing: 'Original source link and its evidence.', attach: [] },
  { id: 'th-jason-cop', n: 'Jason is secretly a cop', label: 'Fan theory', spoiler: 1,
    claim: 'A theory about Jason\'s true role. Hidden because it touches the story.',
    evidence: ['Evidence not captured. Search listing only.'],
    against: ['PowerPyx\'s "Brother to Brother" guide says a different character is the undercover cop. I have not checked whether the theory is about that character.'],
    src: [], missing: 'Original source link and its evidence.', attach: [] }
];

/* Trailer Detective. ts = seconds into the video, or null when no source states one. */
LF.moments = [
  { id: 'tm-cone', video: 'vd-extended', ts: null, n: 'A grey pickup hits a traffic cone and brakes hard', note: 'Jason and Lucia drive through an intersection. Fan observation.', kind: 'Player report',
    src: [{ l: 'GTA6 Community Wiki: small details from the extended look', u: 'https://gta6communitywiki.com/secrets/extended-look-details', note: 'Cites r/GTA6. No timestamp stated.' }], attach: [] },
  { id: 'tm-signals', video: 'vd-extended', ts: null, n: 'Cars use turn signals', note: 'One player hopes signals and road signs let you navigate without the minimap. Fan observation, not a confirmed feature.', kind: 'Player report',
    src: [{ l: 'GTA6 Community Wiki: small details from the extended look', u: 'https://gta6communitywiki.com/secrets/extended-look-details', note: 'Cites r/GTAVI and r/GTA6. No timestamp stated.' }], attach: [] }
];
