/* The Leonida Files — shared metadata.
   IDs are permanent. Never rename or reuse one. To retire an id, add it to LF.aliases
   (old id -> new id) so bookmarks, notes and progress keep working. */
window.LF = window.LF || {};
LF.CHECKED = '2026-12-07';
LF.aliases = {};

LF.regions = [
  { id: 'mariana', name: 'Mariana County', sub: 'Leonida Keys, Key Lento, swamps' },
  { id: 'kelly', name: 'Kelly County', sub: 'Port Gellhorn, Thrillbilly Mud Club' },
  { id: 'lummox', name: 'Lummox County', sub: 'Grayson, Mount Kalaga, far north' },
  { id: 'leonard', name: 'Leonard County', sub: 'Belville, Lake Leonida, Waning Sands' },
  { id: 'vicedale', name: 'Vice-Dale County', sub: 'Hamlet' },
  { id: 'vice', name: 'Vice City & Vice Beach', sub: 'Little Cuba, Ocean Beach, Balsero, Tequesta' },
  { id: 'any', name: 'Anywhere / varies', sub: 'Phone, app or open-world triggers' }
];

/* Places = neighbourhoods and landmarks. Pages list missions automatically from guide.pl */
LF.places = [
  { id: 'pl-key-lento', n: 'Key Lento', rg: 'mariana', note: "Jason's neighbourhood early on. Shirley lives next door and Kenton runs his dive shop here (PowerPyx)." },
  { id: 'pl-gambit-bay', n: 'Gambit Bay', rg: 'mariana', note: "Open water used for Cal's fishing challenge and Kenton's cargo-ship dive (PowerPyx)." },
  { id: 'pl-pelican-valley', n: 'Pelican Valley', rg: 'mariana', note: 'Swamp area where the tree-effigy search runs (PowerPyx).' },
  { id: 'pl-cottonmouth-lake', n: 'Cottonmouth Lake', rg: 'mariana', note: "Swamp area where Kirk's helicopter hunt starts (PowerPyx)." },
  { id: 'pl-watson-bay', n: 'Watson Bay', rg: 'mariana', note: 'Fracking site sits southeast of it. A campground on its east side has a No Flusher poster (PowerPyx).' },
  { id: 'pl-southpoint-airfield', n: 'Southpoint Airfield', rg: 'mariana', note: "One of Pilot Pete's delivery start points. PowerPyx spells it both Southpoint and Southport." },
  { id: 'pl-hamlet', n: 'Hamlet', rg: 'vicedale', note: "Skeeter's bar has one of Kirk's flyers. Driving near Hamlet as Lucia can trigger a message from Shayna (PowerPyx)." },
  { id: 'pl-port-gellhorn', n: 'Port Gellhorn', rg: 'kelly', note: "Moses' shop, Starlet Motel (Kyle's flyer, missing-persons poster) and the missing-tourist clue sites (PowerPyx, GTA6 Community Wiki)." },
  { id: 'pl-mckittrick-farm', n: 'McKittrick Farm', rg: 'kelly', note: "Kyle's airstrip, just east of Starlet Motel (PowerPyx)." },
  { id: 'pl-thrillbilly-mud-club', n: 'Thrillbilly Mud Club', rg: 'kelly', note: "Dirt-bike race venue and Billy's crew hangout (PowerPyx)." },
  { id: 'pl-ambrosia', n: 'Ambrosia', rg: 'kelly', note: 'Police impound for the Impaler job. PowerPyx files it under Kelly County; Andy\'s third delivery also goes to a house here.' },
  { id: 'pl-emerald-springs', n: 'Emerald Springs', rg: 'kelly', note: 'Park where the last Dodos Rising job begins (PowerPyx).' },
  { id: 'pl-wild-hog-airfield', n: 'Wild Hog Airfield', rg: 'kelly', note: "Pilot Pete's second delivery job starts here (PowerPyx)." },
  { id: 'pl-grayson', n: 'Grayson', rg: 'lummox', note: 'Town with Scarlet on the main road and the diner where Tyrone\'s big lab job starts (PowerPyx).' },
  { id: 'pl-mount-kalaga', n: 'Mount Kalaga', rg: 'lummox', note: "Bret Vogel's hunting area, far north. A mine at Kalaga Reservoir is used in the missing-persons chain (PowerPyx, GTA6 Community Wiki)." },
  { id: 'pl-belville', n: 'Belville', rg: 'leonard', note: "Andy's house, the Cellerica campus and the warehouse (PowerPyx)." },
  { id: 'pl-waning-sands', n: 'Waning Sands', rg: 'leonard', note: 'Sundown Airfield sits here, the base for Papa Audacity\'s flight job (PowerPyx).' },
  { id: 'pl-sundown-airfield', n: 'Sundown Airfield', rg: 'leonard', note: "Pilot Pete's plane hangar and Papa Audacity's flight mission start (PowerPyx)." },
  { id: 'pl-north-leonard', n: 'North Leonard County (Lake Leonida)', rg: 'leonard', note: "Freddie's bunker compound sits on the north side of Lake Leonida (PowerPyx)." },
  { id: 'pl-little-cuba', n: 'Little Cuba', rg: 'vice', note: "Yago's restaurant and Yasmani's contact point (PowerPyx)." },
  { id: 'pl-salton', n: 'Salton', rg: 'vice', note: 'Meet-up spot for street races (PowerPyx).' },
  { id: 'pl-ocean-beach', n: 'Ocean Beach', rg: 'vice', note: 'Y Hotel, the Papa Audacity park, stunt locations and the Mall Rats meet-up behind the Malibu (PowerPyx).' },
  { id: 'pl-balsero', n: 'Balsero', rg: 'vice', note: "Randy's showroom and the garage that holds his final reward (PowerPyx)." },
  { id: 'pl-la-perle', n: 'La Perle', rg: 'vice', note: 'Tyrone\'s apartment complex and the AudaCity trial garage (PowerPyx).' },
  { id: 'pl-southside', n: 'Southside', rg: 'vice', note: 'Chimp sanctuary meet-up sits in its northwest corner. Chimp-job protesters stand south of the airport (PowerPyx).' },
  { id: 'pl-catalan-key', n: 'Catalan Key', rg: 'vice', note: 'Vice City Oceanarium, where the orca job begins (PowerPyx).' },
  { id: 'pl-peacock-bay', n: 'Peacock Bay', rg: 'vice', note: "Peacock Bay Condominiums, start of one Papa Audacity job (PowerPyx)." },
  { id: 'pl-tequesta', n: 'Tequesta', rg: 'vice', note: 'Frank\'s Waffles (No Flusher job) and Neo Paloma Apartments (AudaCity launch party) (PowerPyx).' },
  { id: 'pl-heathcliff-heights', n: 'Heathcliff Heights', rg: 'vice', note: "Eddie Acosta's party building, central Vice City (PowerPyx, GTA6 Community Wiki)." },
  { id: 'pl-waxman-island', n: 'Waxman Island', rg: 'vice', note: 'Robbery site with the gold Coquette D10 for Randy (PowerPyx).' },
  { id: 'pl-dalton-island', n: 'Dalton Island', rg: 'vice', note: 'No road link. Reach it by ferry, boat or helicopter. Hosts the Thrax job and one stunt jump (PowerPyx).' },
  { id: 'pl-leaf-links', n: 'Leaf Links', rg: 'vice', note: 'Golf course area with the Mamba GT mansion at its south end (PowerPyx).' }
];

/* Characters. g = ids of side-mission guides filled automatically from guide.ct */
LF.characters = [
  { id: 'ch-jason', n: 'Jason Duval', play: true, role: 'Playable protagonist. Some side missions only start as him.' },
  { id: 'ch-lucia', n: 'Lucia Caminos', play: true, role: 'Playable protagonist. Some side missions only start as her.' },
  { id: 'ch-shirley', n: 'Shirley', role: "Jason's neighbour in Key Lento who sends him on small favours (GTA Corner)." },
  { id: 'ch-kenton', n: 'Kenton Rees', role: 'Treasure hunter who runs the Island Dreams dive shop in Key Lento.' },
  { id: 'ch-cal', n: 'Cal', role: "Fishing rival who texts Jason a challenge." },
  { id: 'ch-kirk', n: 'Kirk', role: 'Swamp cryptid hunter who chases a bigfoot-like creature he calls the Skunk Ape or Mr. Mangrove.' },
  { id: 'ch-kyle', n: 'Kyle McKittrick', role: 'Injured crop-duster pilot who runs McKittrick Farm.' },
  { id: 'ch-alvan', n: 'Alvan West', role: 'Runs a tip line about missing tourists around Port Gellhorn.' },
  { id: 'ch-moses', n: 'Moses Watkins', role: 'Owns an auto shop in Port Gellhorn and buys stolen cars.' },
  { id: 'ch-bret', n: 'Bret Vogel', role: "Jason's old army friend who runs a hunting business called Killtelligence." },
  { id: 'ch-billy', n: 'Billy', role: 'Dirt-bike racer who leads a crew (Ricky, Brittney, Wyman) that races and robs.' },
  { id: 'ch-wyman', n: 'Wyman', role: "Member of Billy's crew who rebuilds old cars. His mission is Ultimate Edition only." },
  { id: 'ch-yago', n: 'Yago', role: 'Vice City street racer.' },
  { id: 'ch-andy', n: 'Andy', role: 'Acquaintance who joins the Cellerica wellness group and tries to recruit Lucia.' },
  { id: 'ch-yasmani', n: 'Yasmani', role: 'Vice City fence who sells robbery tips.' },
  { id: 'ch-randy', n: 'Randy Kozlov', role: 'Car buyer with a showroom in Balsero who pays for a wish list of stolen cars.' },
  { id: 'ch-tyrone', n: 'Tyrone Russo', role: 'Contact who wants a synthetic drug operation (Kitty Litter) shut down lab by lab.' },
  { id: 'ch-dunk', n: 'Dunk Porter', role: 'Fence you meet in Chapter 2 who later passes on robbery targets.' },
  { id: 'ch-papa', n: 'Papa Audacity', role: 'Stuntman who promotes the AudaCity crypto coin. Pays in DacityCoin.' },
  { id: 'ch-eddie', n: 'Eddie Acosta', role: 'Crypto enthusiast you meet at a bar.' },
  { id: 'ch-pete', n: 'Pilot Pete (Pete Wozniak)', role: 'Pilot who hands his package flights to Jason.' },
  { id: 'ch-merle', n: 'Dr. Merle', role: 'Contact from the No Flusher movement.' },
  { id: 'ch-freddie', n: 'Freddie', role: 'Doomsday prepper with a booby-trapped compound above Lake Leonida.' },
  { id: 'ch-dodos', n: 'Dodos Rising', role: 'Protest group. Contacts: Noah, Rosebud, Tyler, Yvonne and Jeff.' },
  { id: 'ch-scarlet', n: 'Scarlet', role: 'Spirit medium who gives aura readings in Grayson.' },
  { id: 'ch-shayna', n: 'Shayna', role: "Lucia's friend from prison." }
];

/* Game versions, oldest first. Xbox numbering only where a source states it. */
LF.versions = [
  { id: '01.002.001', label: '01.002.001 (day one, Nov 19, 2026)', xbox: null },
  { id: '01.002.002', label: '01.002.002 (Xbox 1.0.2.2, Nov 23, 2026)', xbox: '1.0.2.2' },
  { id: '01.003.000', label: '01.003.000 (Xbox 1.0.3.0, Nov 30, 2026, Title Update 930.087.001)', xbox: '1.0.3.0' }
];

/* Official videos. Only links that appeared on Rockstar's own site or on the community wiki's clip list. */
LF.videos = [
  { id: 'vd-launch', n: 'Launch Trailer', dur: '1:31', yt: 'rz1B4B2yBZY', src: 'Rockstar Games YouTube channel, as listed on the GTA6 Community Wiki clips page (checked 2026-12-07).' },
  { id: 'vd-extended', n: 'An Extended Look', dur: 'not stated', yt: 'tJbzMqJGH4k', src: "YouTube link published on rockstargames.com/VI (checked 2026-12-07)." },
  { id: 'vd-trailer2', n: 'Trailer 2', dur: 'not stated', yt: null, page: 'https://www.rockstargames.com/VI', src: 'Plays on rockstargames.com/VI. I did not capture a YouTube ID for it.' },
  { id: 'vd-trailer1', n: 'Trailer 1', dur: 'not stated', yt: null, page: 'https://www.rockstargames.com/VI', src: 'Plays on rockstargames.com/VI. I did not capture a YouTube ID for it.' }
];

LF.coverage = {
  sourcesRead: [
    { l: 'Rockstar Games: Grand Theft Auto VI', u: 'https://www.rockstargames.com/VI', use: 'Release status, official video links' },
    { l: 'PowerPyx: All Strangers & Freaks side missions', u: 'https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/', use: 'Master index (page dated Nov 18, 2026), 16 contacts' },
    { l: 'PowerPyx: per-mission walkthroughs (70 pages)', u: 'https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/', use: 'Triggers, requirements, objectives, rewards' },
    { l: 'GTA6 Community Wiki: side missions', u: 'https://gta6communitywiki.com/story/side-missions', use: 'Start-location table, trophy notes, second opinion on prerequisites' },
    { l: 'GTA6 Community Wiki: glitches list and known issues', u: 'https://gta6communitywiki.com/glitches/glitches-list', use: 'Glitch entries and clip links' },
    { l: 'GTA6 Community Wiki: updates and patches', u: 'https://gta6communitywiki.com/tech/updates-and-patches', use: 'Version numbers and dates' },
    { l: 'GTA6 Community Wiki: first person, skip time', u: 'https://gta6communitywiki.com/tips/first-person', use: 'Camera tricks, sleeping to skip time' },
    { l: 'GTA Corner: side missions', u: 'https://www.gtacorner.com/side-missions', use: 'Second index (15 questlines), character blurbs' },
    { l: 'PowerPyx: All cheats', u: 'https://www.powerpyx.com/gta-6-all-cheats/', use: 'Cheat list (unverified here)' },
    { l: 'PlanetGTA6, Yahoo Tech, The Financial', u: 'https://www.planetgta6.com/en/news/gta-6-xbox-series-x-smoother-than-ps5-30-fps/', use: 'Xbox Quick Resume frame-rate glitch and the Nov 30 patch' }
  ],
  blocked: [
    'GameSpot, TrueAchievements, Pure Xbox, Red Bull, GamesRadar, Sportskeeda and games.gg refused automated reads (HTTP 403 or not on the network allowlist). I only saw search-result summaries of them and I say so wherever I cite them.',
    'Original Reddit posts, YouTube demonstrations and TikToks were not opened. Where a link exists I took it from the GTA6 Community Wiki, which collected it.',
    'No GTA VI code, glitch or trigger in this app was tested by me on an Xbox.'
  ]
};
