/* Side-mission guides, batch 4: Randy, Tyrone, Dunk, Papa Audacity, Eddie. See guides-1.js for field notes.
   Note on chapters: PowerPyx's index files Randy's whole chain under Chapter 3, but its individual pages say the four
   special jobs open in Chapter 4. Each guide shows the chapter its own page states. */
window.LF = window.LF || {};
LF.guides = LF.guides || [];
(function () {
  const g = (o) => LF.guides.push(o);

  g({
    id: 'sm-randy-wishlist', n: "Randy's Wish List", alt: ['Randy car list', 'Randy export list', 'Leonida Auto World'], ct: 'ch-randy', pt: 1, of: 6,
    rg: 'vice', pl: ['pl-balsero'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Steal 16 high-end cars and deliver them to a showroom.',
    kw: 'steal cars supercar tracker advanced tracker showroom export list zorrusso vitello infernus tempesta banshee',
    go: { lead: "Phone call. After a Chapter 3 story job Randy introduces the wish list. It lives on the map under Robberies (money bag icon), then Randy's Wish List.", spot: "Randy's showroom in Balsero, Vice City.", dir: 'Open the map and check Robberies.' },
    pre: [{ t: 'Chapter 3 story progress: the job "Clonin\' Keys, Makin\' Gs".', sp: 1 }],
    start: { do: 'Open the wish list and steal a listed car.', cue: 'You can ask Randy for locations, one at a time.' },
    steps: [
      { t: 'The 16 cars: Granforma Zorrusso, Pegassi Vitello, Pegassi Infernus, Buckingham Windsor Drop, Pegassi Toros, Pegassi Tempesta, Ascot Paragon, Ocelot Jagular, Buckingham Jubilee, Grotti Itali RSX, Pfister Growler, Bravado Gauntlet Hellfire, Piccia Furia, Benefactor Dubsta, Bravado Banshee, Gallivanter Baller ST-D.' },
      { t: 'You may grab any of them off the street. Most turn up in Ocean Beach. The spots Randy texts spawn the car only after he sends them.' },
      { t: 'Wanted cars usually carry Advanced Trackers, so deliver quickly.' },
      { t: 'A Bravado Banshee sits inside the middle of three hexagonal showroom buildings in the northeast corner of Southside. Stealing it also unlocks the "Capitol Offense" trophy/achievement.' },
      { t: "Deliver each car to Randy's showroom." }
    ],
    wont: [{ t: 'Ask Randy for locations. He gives one at a time.', tag: 'documented' }],
    fin: { know: 'Delivered cars tick off the list.', get: 'Payment depends on the car and its condition.', next: 'After about 5 cars and Chapter 4, Randy calls with the Mamba job.' },
    st: 'partial', miss: ['Open-world spawn spot for each car (PowerPyx page has them; I read only the intro)'], pp: 'gta-6-randys-wish-list-car-locations-walkthrough',
    extra: [{ l: 'GTA6 Community Wiki: Randy wish list', u: 'https://gta6communitywiki.com/vehicles/randy-wish-list' }], tr: ['tr-hold-up-waink'], delay: 1
  });

  g({
    id: 'sm-randy-coquette', n: 'Steal the Coquette D10', alt: ['Waxman Island gold car', 'Chatfield Storage'], ct: 'ch-randy', pt: 2, of: 6,
    rg: 'vice', pl: ['pl-waxman-island'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Steal a gold car from a robbery site full of armed men.', kw: 'gold car shipping containers waxman island gate button venezuelans chatfield',
    go: { lead: 'Call from Randy in Chapter 4 after you deliver a few cars.', spot: 'Chatfield Storage & Logistics robbery site, Waxman Island.', dir: 'Go to the site marked on the map.' },
    pre: [{ t: 'Chapter 4. Deliver a few wish-list cars first.' }],
    start: { do: 'Go to Waxman Island.', cue: 'You are inside a robbery area.' },
    steps: [
      { t: 'Enter the area. Enemies attack on sight. Sneak in from the sides or water, or go in the front.' },
      { t: 'The D10 is the gold car beside the open row of shipping containers by the water.' },
      { t: 'Press the button on the booth near the gate to open it.' },
      { t: "Drive it to Randy's showroom." }
    ],
    wont: [], fin: { know: 'Delivered.', get: '$8,500 plus condition bonus.', next: 'Mamba job.' },
    st: 'complete', miss: [], pp: 'gta-6-steal-the-coquette-d10-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-randy-mamba', n: 'Dale Mamba (Steal the Declasse Mamba GT)', alt: ['Mamba GT key', 'Leaf Links mansion'], ct: 'ch-randy', pt: 3, of: 6,
    rg: 'vice', pl: ['pl-leaf-links'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Get a car key from inside a guarded mansion.', kw: 'mansion key tray couch driveway guards stealth golf',
    go: { lead: 'Call from Randy after about 5 deliveries and Chapter 4.', spot: 'A mansion on the side of Leaf Links golf course. It sits at the south end of the area.', dir: 'Go to the marker.' },
    pre: [{ t: 'About 5 wish-list cars delivered. Chapter 4.' }],
    start: { do: 'Go to the mansion.', cue: 'Objective: find the key.' },
    steps: [
      { t: "The car is in the driveway to the right before the main house. You need its key to take it." },
      { t: 'The key is in a red tray behind the couch, near where the owner sits in the living room.' },
      { t: 'Guards patrol. Grab or melee them to stay quiet.' },
      { t: 'Grab the car quickly and take it to Leonida Auto World.' }
    ],
    wont: [], fin: { know: 'Delivered.', get: '$12,110 plus condition bonus. Advanced Tracker cars can now be registered and sold.', next: 'Thrax job.' },
    st: 'complete', miss: [], pp: 'gta-6-dale-mamba-steal-the-declasse-mamba-gt-walkthrough', tr: ['tr-mamba-key'], delay: 1
  });

  g({
    id: 'sm-randy-thrax', n: 'Mansion Thrax (Steal the Truffade Thrax)', alt: ['Dalton Island Thrax', 'Spa Splendido'], ct: 'ch-randy', pt: 4, of: 6,
    rg: 'vice', pl: ['pl-dalton-island'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Steal a Thrax from a club on an island without roads.', kw: 'ferry club island guards police roadblock dalton',
    go: { lead: 'Call from Randy about a day after the Mamba is delivered.', spot: 'A large club on Dalton Island. It has no road link, so take the ferry, a boat or a helicopter.', dir: 'The car is on the western side inside the SPA SPLENDIDO arch area.' },
    pre: [{ t: 'Finished "Randy\'s Wish List" and the Mamba job.' }],
    start: { do: 'Reach Dalton Island.', cue: 'Randy sends a photo and the club area is marked.' },
    steps: [
      { t: 'Find the car in the nearby parking lot on the western side.' },
      { t: 'Men in black suits are security. If they spot you they report you. Knock out the ones near the car first.' },
      { t: 'Drive to the ferry on the north of the island. If you were spotted, a roadblock and gunmen are on the way. Ignore them.' },
      { t: 'Drive across the city to the marked garage. Police may wait at the ferry if you were spotted.' }
    ],
    wont: [], fin: { know: 'Delivered to the garage.', get: '$31,510.', next: 'Delivery Day.' },
    st: 'complete', miss: [], pp: 'gta-6-mansion-thrax-steal-the-truffade-thrax-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-randy-delivery', n: 'Delivery Day (Meet Randy)', alt: ['Supply & Demand trophy', 'Randy showroom escort'], ct: 'ch-randy', pt: 5, of: 6,
    rg: 'vice', pl: ['pl-balsero'], ch: '4', who: 'Jason or Lucia',
    blurb: 'An escort drive that ends Randy\'s main chain.', kw: 'escort cars gang smg port trophy supply demand',
    go: { lead: 'Call from Randy within about a day of "Mansion Thrax".', spot: "Randy's showroom, Balsero.", dir: 'Go to the showroom.' },
    pre: [{ t: 'Finished the Wish List, Mamba and Thrax jobs.' }],
    start: { do: 'Go to the showroom.', cue: 'You get a choice of cars.' },
    steps: [
      { t: 'Follow Randy out and pick the Mamba or the Thrax. Your partner rides with Randy in the other.' },
      { t: 'Follow Randy. Hold full acceleration and you keep pace on their own.' },
      { t: 'Gang members attack. The game puts you with your partner in Randy\'s car. Shoot enemy vehicles. You carry an SMG automatically.' },
      { t: 'Randy drives to the port to finish.' }
    ],
    wont: [], fin: { know: 'Cutscene at the port.', get: '$25,000 and the "Supply & Demand" trophy/achievement.', next: 'Randy leaves one more reward.' },
    st: 'complete', miss: [], pp: 'gta-6-delivery-day-meet-randy-walkthrough', tr: ['tr-delivery-gas'], delay: 1
  });

  g({
    id: 'sm-randy-tempesta', n: 'Collect the Tempesta', alt: ["Raul's Tempesta", 'Domestic Timbers Garage'], ct: 'ch-randy', pt: 6, of: 6,
    rg: 'vice', pl: ['pl-balsero'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Pick up a gift car at a garage.', kw: 'gift garage reward tempesta sell register',
    go: { lead: 'Call from Randy shortly after the previous job.', spot: 'A garage in Balsero.', dir: 'Go to the marked garage.' },
    pre: [{ t: 'Finished "Delivery Day".' }],
    start: { do: 'Go to the garage.', cue: 'The Tempesta is inside.' },
    steps: [{ t: 'Go to the marked garage.' }, { t: 'Sell the Tempesta (about $27,150 in good condition) or register it ($11,600).' }],
    wont: [], fin: { know: 'You own the car.', get: 'A Pegassi Tempesta and the Domestic Timbers garage with 1 parking space.', next: 'Ends the chain.' },
    st: 'complete', miss: [], pp: 'gta-6-collect-the-tempesta-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-tyrone-labs', n: 'Kitty Litter Labs (Take Out Kitty Litter)', alt: ['Kitty Litter lab locations', 'Tyrone labs'], ct: 'ch-tyrone', pt: 1, of: 2,
    rg: 'vice', pl: ['pl-la-perle'], ch: '3', who: 'Jason only',
    blurb: 'Hunt down 14 drug labs across Vice City and destroy them.', kw: 'drug lab pink gas destroy explosives fire purple search area dook buckme',
    go: { lead: 'Tyrone introduces himself in story missions. Purple search areas on the map hold the labs.', spot: 'Search areas around Vice City. Tyrone\'s own flat is in La Perle.', dir: 'Go to a purple search area and find the building leaking pink gas.' },
    pre: [{ t: 'Chapter 3: Tyrone is introduced in two story jobs ("Tyrone" and "Here, Kitty Kitty").', sp: 1 }, { t: 'Jason only.' }],
    start: { do: 'Enter a purple search area.', cue: 'You can find a lab by the pink gas coming from a building.' },
    steps: [
      { t: 'Get lab locations from Tyrone or Dook, or just walk to the search areas.' },
      { t: 'Find the building with pink gas.' },
      { t: 'Destroy the lab equipment with explosives or fire. Some labs have people inside who attack on sight.' },
      { t: 'Collect your payment from Tyrone via BuckMe.' }
    ],
    wont: [{ t: 'Labs are not missable and you do not need Tyrone\'s tips first.', tag: 'documented' }],
    fin: { know: 'Enough labs are destroyed to start the main job.', get: '$2,000 or $2,500 per lab.', next: '"Spin On This" starts.' },
    st: 'partial', miss: ['Location of each of the 14 labs'], pp: 'gta-6-all-kitty-litter-lab-locations', tr: [], delay: 0
  });

  g({
    id: 'sm-tyrone-spin', n: 'Spin On This (Shut Down the Labs)', alt: ['Spin On This!', 'Grayson diner'], ct: 'ch-tyrone', pt: 2, of: 2,
    rg: 'lummox', pl: ['pl-grayson'], ch: '3', who: 'Jason only',
    blurb: 'Shut down the main synthetics lab in a motel.', kw: 'motel lab diner grayson explosives vats clerk trophy chase',
    go: { lead: 'Prompt. After you destroy enough labs and learn enough, the mission is offered.', spot: 'A diner outside Grayson, Lummox County.', dir: 'Approach the diner at the marker.' },
    pre: [{ t: 'Enough Kitty Litter labs destroyed.' }, { t: 'Jason only.' }],
    start: { do: 'Walk or drive up to the diner.', cue: 'You get in a car with Tyrone and Dook automatically.' },
    steps: [
      { t: 'Gear up first: put on armour and a long gun before you approach the diner.' },
      { t: 'Head to the motel to the east.' },
      { t: 'Find the lab entrance. Go down the stairs on the left to a green door. Take out the person outside quietly or they open fire.' },
      { t: 'Inside, investigate the large wooden door on the floor.' },
      { t: 'If stealthy, go back to Tyrone first. If you shot or were shot at, he takes out the clerk upstairs.' },
      { t: 'Break in, clear the lab, plant explosives on the vats, then regroup with Tyrone.' },
      { t: 'Chase Rocky, then regroup with Tyrone again.' }
    ],
    wont: [], fin: { know: 'You regroup with Tyrone.', get: '$10,000 and the "Spin On This!" trophy/achievement.', next: 'Ends the questline.' },
    st: 'partial', miss: ['The plant-and-escape section and the chase follow the objective list'], pp: 'gta-6-spin-on-this-shut-down-the-labs-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-dunk-tips', n: "Dunk's Robbery Tips", alt: ['Dunk Porter tips', 'Fence tips'], ct: 'ch-dunk', pt: 1, of: 1,
    rg: 'kelly', pl: ['pl-port-gellhorn'], ch: '3', who: 'Not stated',
    blurb: 'A fence you meet in Chapter 2 passes on robbery targets.', kw: 'fence robbery tips port gellhorn gellhorn raceway',
    go: { lead: 'Not documented in the pages I read.', spot: 'GTA6Gang pins starts in Port Gellhorn and near Gellhorn Raceway (via the GTA6 Community Wiki).', dir: 'Not captured.' },
    pre: [], start: { do: 'Not captured.', cue: 'Not captured.' }, steps: [],
    wont: [], fin: { know: 'Not captured.', get: 'Not captured.', next: 'Not captured.' },
    st: 'stub', miss: ['Trigger', 'Steps', 'Rewards', 'Whether it counts for the trophy (PowerPyx text unclear)'], pp: null,
    extra: [{ l: 'GTA6 Community Wiki: robbery opportunities', u: 'https://gta6communitywiki.com/tips/robbery-opportunities' }, { l: 'PowerPyx side-mission index', u: 'https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/' }], tr: [], delay: 0
  });

  g({
    id: 'sm-papa-stuntman', n: 'The Unknown Stuntman', alt: ['Papa Audacity first meeting', 'AudaCity stunt ramp'], ct: 'ch-papa', pt: 1, of: 6,
    rg: 'vice', pl: ['pl-ocean-beach'], ch: '3', who: 'Jason or Lucia',
    blurb: 'A man in a white outfit pitches a crypto coin and a stunt.', kw: 'stuntman papa audacity park ramp fuse bike crypto dacitycoin bulletin board poster',
    go: { lead: 'Poster. A poster in the lobby of Bayside Apartment points you to it.', spot: 'The park at the south end of Ocean Beach.', dir: 'Speak to the stuntman in the white outfit.' },
    pre: [{ t: 'Chapter 3. No other requirement listed.' }],
    start: { do: 'Talk to the man in the white outfit at the park.', cue: 'He pitches his crypto coin.' },
    steps: [
      { t: 'Listen to the pitch.' },
      { t: 'Walk to the end of the track and interact with the gas canister on the side of the ramp.' },
      { t: 'Go back to the start of the ramp.' },
      { t: 'Interact with the front of the bike to light the fuse.' },
      { t: 'Talk to the AudaCity engineer and agree to give your details.' }
    ],
    wont: [], fin: { know: 'You give your details to the engineer.', get: 'No reward. The whole questline counts toward Strangers & Freaks.', next: '"Trial by Tire" arrives after a few days.' },
    st: 'complete', miss: [], pp: 'gta-6-the-unknown-stuntman-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-papa-trial', n: 'Trial by Tire (Meet the AudaCity Engineer)', alt: ['AudaCity trial'], ct: 'ch-papa', pt: 2, of: 6,
    rg: 'vice', pl: ['pl-la-perle'], ch: '3', who: 'Same character as the first mission',
    blurb: 'A dirt-bike test in a parking garage.', kw: 'dirt bike parking garage course trial leap of faith',
    go: { lead: 'Call a few in-game days after the first mission.', spot: 'La Perle, Vice City.', dir: 'Meet the engineer at the marker.' },
    pre: [{ t: 'Finished "The Unknown Stuntman".' }, { t: 'You must use the same character as the first mission.' }],
    start: { do: 'Meet the engineer.', cue: 'A dirt bike waits for you.' },
    steps: [
      { t: 'Get on the dirt bike and race through the course on the lower floor. Avoid the stacks of pink boxes.' },
      { t: 'Return to the engineer.' },
      { t: 'Go to the next trial and complete it.' },
      { t: 'Return to the engineer and complete the leap of faith.' },
      { t: 'Go to the engineer.' }
    ],
    wont: [{ t: 'You can\'t switch characters between these missions.', tag: 'documented' }],
    fin: { know: 'You meet the engineer again.', get: 'No reward.', next: 'Papa calls for the next job.' },
    st: 'partial', miss: ['Details of trials 2 and the leap'], pp: 'gta-6-trial-by-tire-meet-the-audacity-engineer-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-papa-quit', n: 'Quit Your Job, Sell Your House', alt: ['Papa Audacity helicopter jump', 'AudaCity Sandking'], ct: 'ch-papa', pt: 3, of: 6,
    rg: 'vice', pl: ['pl-peacock-bay'], ch: '3', who: 'Both characters',
    blurb: 'A helicopter, a parachute and a stadium stunt.', kw: 'helicopter parachute stadium stunt sandking truck medical center',
    go: { lead: 'Call from Papa Audacity after "Trial by Tire".', spot: 'Peacock Bay Condominiums.', dir: 'Bring both characters.' },
    pre: [{ t: 'Finished "Trial by Tire".' }],
    start: { do: 'Go to the building lobby and take the elevator to the roof.', cue: 'Roof cutscene.' },
    steps: [
      { t: 'Ride the elevator to the roof.' },
      { t: 'Follow Lucia and Papa up to the helipad.' },
      { t: 'While the pilot is distracted, hop in the helicopter and take off.' },
      { t: 'Fly high enough over Catalan Key to reach the jump spot.' },
      { t: 'Jump, wait for Papa\'s call, then open your parachute. Hold A for a smoke trail if you like.' },
      { t: 'Follow him through the stadium, then watch him from below when he stands on the purple awning.' },
      { t: 'Pick Papa up when he asks and carry him to his truck. Drive to the medical center.' }
    ],
    wont: [], fin: { know: 'You reach the medical center.', get: 'An AudaCity Sandking truck (sell or keep).', next: 'AudaCity Stunts.' },
    st: 'partial', miss: ['Final drive details'], pp: 'gta-6-quit-your-job-sell-your-house-help-papa-audacity-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-papa-stunts', n: 'AudaCity Stunts', alt: ['AudaCity stunt jumps'], ct: 'ch-papa', pt: 4, of: 6,
    rg: 'vice', pl: ['pl-ocean-beach', 'pl-dalton-island'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Seven stunt jumps around Vice City on a dirt bike, plus a parachute stunt.', kw: 'stunt jump dirt bike parachute dalton island statue ocean beach parking vcia sand mill',
    go: { lead: 'Phone message soon after the previous job, with the 5 jump locations.', spot: 'Dalton Island Statue, Leonida Power and Light, Ocean Beach Parking, St. Vitus Medical Center, Mastadon Sand Mill. Then Downtown and VCIA.', dir: 'Use the markers.' },
    pre: [{ t: 'Finished "Quit Your Job, Sell Your House".' }],
    start: { do: 'Go to a marked jump.', cue: 'A provided dirt bike waits.' },
    steps: [
      { t: 'Dalton Island Statue: no road link. Take the ferry, a boat or a helicopter. Jump onto the back of the gold statue. If you hit something, reset and retry.' },
      { t: 'Leonida Power and Light: ride north to the dirt ramp and jump the river. A reset despawns road traffic, which helps.' },
      { t: 'Ocean Beach Parking: take the elevator to the roof. Jump from the south end into the alley without touching the walls. Stay centred.' },
      { t: 'St. Vitus Medical Center: take the elevator by the road. Follow the rooftop road and hit the northeast jump heading north.' },
      { t: 'Mastadon Sand Mill: builders report trespassing if you linger. Hit the northeast dirt ramp and go through the hole in the sign to land on the highway.' },
      { t: 'Downtown: take the elevator to the roof, grab the parachute, jump, open it, follow the markers, aim for the circle near the crowd.' },
      { t: 'VCIA: west side. Jump across the boats, then the big jump over the VICE CITY sign.' }
    ],
    wont: [], fin: { know: 'All stunts done.', get: 'No reward.', next: '"Catching a Whale".' },
    st: 'complete', miss: [], pp: 'gta-6-audacity-stunts-walkthrough', tr: ['tr-stunt-reset'], delay: 1
  });

  g({
    id: 'sm-papa-whale', n: 'Catching a Whale (Help Papa Audacity)', alt: ['Papa Audacity plane stunt'], ct: 'ch-papa', pt: 5, of: 6,
    rg: 'leonard', pl: ['pl-waning-sands', 'pl-sundown-airfield'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Fly a stunt plane around Vice City and parachute onto a yacht.', kw: 'plane fly golf course harbor cruise ship beach parachute yacht',
    go: { lead: 'Call after the stunts.', spot: 'Sundown Airfield in Waning Sands, Leonard County.', dir: 'Go to the airfield.' },
    pre: [{ t: 'Finished "AudaCity Stunts".' }],
    start: { do: 'Go to Sundown Airfield.', cue: 'A plane waits.' },
    steps: [
      { t: 'Fly around Leaf Links golf course.' },
      { t: 'Fly to the harbour. Papa asks for stunts. Don\'t hit the ground.' },
      { t: 'Loop around Tequesta Retreat.' },
      { t: 'Fly near the courthouse for a moment.' },
      { t: 'Fly around the cruise ship docked in the harbour.' },
      { t: 'Fly level north along the beach from the south end of Ocean Beach.' },
      { t: 'Gain altitude. Papa takes over. Jump near the yacht, open the parachute and glide. You land automatically.' }
    ],
    wont: [], fin: { know: 'Cutscene on the yacht.', get: 'No reward.', next: 'The launch party.' },
    st: 'complete', miss: [], pp: 'gta-6-catching-a-whale-help-papa-audacity-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-papa-launch', n: 'The Audacity (Attend the Launch Party)', alt: ['AudaCity launch party', 'DacityCoin sell'], ct: 'ch-papa', pt: 6, of: 6,
    rg: 'vice', pl: ['pl-tequesta'], ch: '3', who: 'Jason or Lucia',
    blurb: 'A launch party for the coin. Sell your coins before it ends.', kw: 'dacitycoin crypto sell rooftop pool party escape cops neo paloma apartments',
    go: { lead: 'Call from Papa about a day after "Catching a Whale".', spot: 'Neo Paloma Apartments, Tequesta.', dir: 'Meet the engineers at the back of the lobby near the elevator.' },
    pre: [{ t: 'Finished "Catching a Whale".' }],
    start: { do: 'Go to the lobby.', cue: 'You can now sell your DacityCoin in the app.' },
    steps: [
      { t: 'Meet the engineers near the elevator and ride up to the party.' },
      { t: 'Sell your DacityCoin through the app. Waiting for the later price spike gains only about $3,000.' },
      { t: 'Follow Papa. After the helicopter ride, go up to the top.' },
      { t: 'Ride the bike off the jump. Hold LS-click to boost (PS: L3) and land in the hotel rooftop pool.' },
      { t: 'Escape the party and lose the cops.' },
      { t: 'Call Papa Audacity.' }
    ],
    wont: [], fin: { know: 'You call Papa.', get: 'About $25,000 if you sell your DacityCoin before the end. Counts toward Strangers & Freaks.', next: 'Ends the chain.' },
    st: 'partial', miss: ['Escape section'], pp: 'gta-6-the-audacity-attend-the-launch-party-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-eddie-party', n: "Attend Eddie Acosta's Party", alt: ['Eddie Acosta crypto scam', 'Heathcliff Heights party'], ct: 'ch-eddie', pt: 1, of: 1,
    rg: 'vice', pl: ['pl-heathcliff-heights', 'pl-ocean-beach'], ch: '4', who: 'Jason or Lucia, solo',
    blurb: 'A party invitation from a crypto fan.', kw: 'crypto nft scam rooftop bike jump solar panels invitation y hotel pool',
    go: { lead: 'Chance encounter, then text. A crypto fan talks to you at a bar while you fetch a drink in a Chapter 4 story scene. A few days later he texts the invite.', spot: 'Heathcliff Heights, central Vice City.', dir: 'Go alone. As you enter the lobby you call Eddie automatically.' },
    pre: [{ t: 'Chapter 4 story progress: the pool-day job at the hotel.', sp: 1 }, { t: 'Solo only.' }],
    start: { do: 'Enter the lobby alone.', cue: 'You call Eddie automatically.' },
    steps: [
      { t: 'Meet Eddie at the elevator in the lobby.' },
      { t: 'On the rooftop he locks you out.', dec: { q: 'Eddie asks for $50,000 to "invest".', o: [{ l: 'Pay $50,000', c: 'He opens the door and you get a worthless NFT picture on your phone.' }, { l: 'Refuse or shoot at him', c: 'He is behind a bulletproof door. You escape by riding the bike over the solar panels at full speed as a ramp, then taking the elevator from the next roof.' }] } },
      { t: 'If you did not shoot at him, he walks onto the roof after you jump. If you did, he runs.' },
      { t: 'In the lobby you can find him again and intimidate him.' }
    ],
    wont: [{ t: 'Arrive alone. Both characters in the party will not start it.', tag: 'documented' }],
    fin: { know: 'You leave the building.', get: 'No reward. -$50,000 if you pay. Does not count toward Strangers & Freaks.', next: 'None. Eddie has only this mission.' },
    st: 'complete', miss: [], pp: 'gta-6-attend-eddie-acostas-party-walkthrough', tr: ['tr-eddie-escape', 'tr-go-solo'], delay: 1, fun: 1
  });
})();
