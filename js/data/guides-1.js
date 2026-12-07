/* Side-mission guides, batch 1: Shirley, Kenton, Cal, Kirk, Kyle.
   Fields: id, n (name), alt (other names), ct (contact char id), pt/of (part x of y), rg, pl (place ids), ch (chapter),
   who, blurb (spoiler-free), kw (extra search words), go{lead,spot,dir}, pre[{t,sp}], start{do,cue},
   steps[{t,tip,dec{q,o[{l,c}]},id}], wont[{t,tag}], fin{know,get,next,out[{l,c}]}, st (complete|partial|stub),
   miss[] (what is missing), pp (PowerPyx slug), extra[{l,u}], tr[] trick ids, delay, solo, fun, nameSpoil.
   Every guide was last checked on LF.CHECKED. */
window.LF = window.LF || {};
LF.guides = LF.guides || [];
(function () {
  const g = (o) => LF.guides.push(o);

  g({
    id: 'sm-shirley-rum', n: "Get Shirley's Rum", alt: ['Shirley rum errand'], ct: 'ch-shirley', pt: 1, of: 2,
    rg: 'mariana', pl: ['pl-key-lento'], ch: '1', who: 'Jason only',
    blurb: "A neighbour in Key Lento wants a bottle of rum from the corner store.",
    kw: 'neighbor neighbour liquor store drink favor favour key lento chapter 1 early',
    go: {
      lead: "Chance encounter. Shirley calls out when you walk past her place. She first shows up while you head to a Chapter 1 story job.",
      spot: "Key Lento, Mariana County. Shirley is Jason's neighbour. The store you need is Three Sheets Liquor, south of her place.",
      dir: "Stay near Jason's house in Key Lento and approach Shirley when she calls to you."
    },
    pre: [
      { t: 'Playing as Jason.' },
      { t: 'Chapter 1 only. Missable.' },
      { t: 'Chapter 1 story progress: you must have finished four early missions and unlocked the job where Shirley first appears.', sp: 1 }
    ],
    start: { do: 'Walk up to Shirley, interact, and agree to get her rum.', cue: 'Three Sheets Liquor gets marked on your map.' },
    steps: [
      { t: 'Talk to Shirley and agree to the rum run.' },
      { t: 'Go to Three Sheets Liquor, south of Shirley.' },
      { t: 'Look at the clerk with LT, then press A to ask for her rum.', tip: 'Also ask about the bird noises from the back. It marks an "Exotic Animals Front" at the rear of the store that you can do later.' },
      { t: 'Bring the rum back to Shirley.' }
    ],
    wont: [
      { t: 'Chapter 1 only: once the Chapter 1 job "Tourist Trap" starts, both Shirley missions disappear for good.', tag: 'documented' },
      { t: 'Check your character. PowerPyx lists Jason as the only character who can start it.', tag: 'documented' }
    ],
    fin: {
      know: 'Handing Shirley the rum ends the mission.',
      get: 'A Focus increase and a Professional criminal-rating increase. No trophy.',
      next: "\"Steal the Scooter\" follows about a day later when Shirley calls you over again."
    },
    st: 'complete', miss: [], pp: 'gta-6-get-shirleys-rum-walkthrough',
    extra: [{ l: 'GTA Corner side-mission index', u: 'https://www.gtacorner.com/side-missions' }], tr: [], delay: 0
  });

  g({
    id: 'sm-shirley-scooter', n: 'Steal the Scooter', alt: ["Shirley's scooter", "Peggy's scooter"], ct: 'ch-shirley', pt: 2, of: 2,
    rg: 'mariana', pl: ['pl-key-lento'], ch: '1', who: 'Jason only',
    blurb: "Shirley asks for a favour involving a neighbour's mobility scooter.",
    kw: 'neighbor neighbour motorized wheelchair scooter steal peggy key lento',
    go: {
      lead: "Call-out. About a day after the rum errand, Shirley calls you over from her place, the same way as before.",
      spot: "Key Lento, Mariana County. The scooter sits in the driveway of a house behind Shirley's, across the water.",
      dir: "Swim across or walk the road around to the house behind Shirley's."
    },
    pre: [{ t: 'Finished "Get Shirley\'s Rum".' }, { t: 'Playing as Jason. Chapter 1 only.' }],
    start: { do: 'Agree to help Shirley when she calls to you.', cue: "Your objective changes to stealing the neighbour's scooter." },
    steps: [
      { t: "Cross to the neighbour's house behind Shirley's (swim or take the road)." },
      { t: "Walk to the scooter parked in the driveway beside the stairs.", dec: { q: "The neighbour comes out to shout at you.", o: [{ l: 'Lie about why you are taking it', c: 'PowerPyx says she has poor eyesight and does not recognise Jason, so either choice lets you ride off. No different reward is listed.' }, { l: 'Ignore her and hop on', c: 'Same result as lying.' }] } },
      { t: "Ride the scooter back to Shirley's house." },
      { t: "Park it inside Shirley's house." }
    ],
    wont: [{ t: 'Gone after "Tourist Trap" starts. Chapter 1 only.', tag: 'documented' }],
    fin: { know: 'The scooter is parked inside Shirley\'s house.', get: 'No reward listed.', next: 'Nothing. Shirley has two missions.' },
    st: 'partial', miss: ['Last two steps follow the objective list; dialogue detail not captured.'],
    pp: 'gta-6-steal-the-scooter-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-kenton-dive-sites', n: 'Search the Dive Sites', alt: ['Kenton Sets', 'Shipwrecks', 'Dive sites', 'Treasure diving'], ct: 'ch-kenton', pt: 1, of: 3,
    rg: 'mariana', pl: ['pl-key-lento', 'pl-gambit-bay'], ch: '1', who: 'Jason (source does not state otherwise)',
    blurb: 'Dive to marked shipwrecks with a metal detector and collect treasure.',
    kw: 'scuba metal detector treasure chest shipwreck underwater purple chest icons boat dive',
    go: {
      lead: "Map markers. Purple chest icons appear on the map after Kenton's first dive job in Chapter 1.",
      spot: 'Open water off the Leonida Keys (Mariana County). Each purple chest icon is one dive site.',
      dir: 'Take a boat to an icon, change into the scuba gear on the boat, and drop in.'
    },
    pre: [
      { t: 'Chapter 1 story progress: Kenton\'s first dive job is done.', sp: 1 },
      { t: 'The first wreck you visit in that story job does not count toward the 7 sets.' }
    ],
    start: { do: 'Drive a boat to a purple chest icon, put on the scuba gear and dive.', cue: 'A pink search area appears and the metal detector can find treasure.' },
    steps: [
      { t: 'Open the map and pick a purple chest icon. Hovering shows how many treasures you have found there.' },
      { t: 'Boat to the icon and use the scuba gear on the back of the boat.' },
      { t: 'Dive: hold RB to descend. (The source names X, the PlayStation button, to surface. Xbox equivalent not confirmed.)', tip: 'Studying fish while diving counts toward the animal database: hold RB near them (source shows the R1 prompt).' },
      { t: 'Open the weapon wheel and pick the metal detector (bottom right). Aim with LT and swim inside the pink area until the light turns green.' },
      { t: 'Look at the sea floor for a golden chest icon and interact. Repeat until every treasure at that site is found.' },
      { t: 'After three sites, Kenton calls you to his shop. See "Check in with Kenton".' },
      { t: 'Track progress in the Progress menu: Contacts, then Kenton Rees, then Shipwrecks Cleared.' }
    ],
    wont: [
      { t: "After Chapter 1 Kenton is unavailable for a while. He calls Jason again around late Chapter 2 or early Chapter 3. Advance the story.", tag: 'documented' },
      { t: 'You do not need Kenton to call you first. You can visit the sites on your own.', tag: 'documented' }
    ],
    fin: { know: 'All 7 sets cleared, or at least 5 of 7 for the 100% checklist.', get: 'Not captured per site.', next: 'More sites get marked after each batch of three.' },
    st: 'partial', miss: ['Location and reward of each of the 7 sites', 'Whether Lucia can dive'],
    pp: 'gta-6-all-kenton-sets-locations-search-the-dive-sites', tr: ['tr-hold-up-waink'], delay: 1
  });

  g({
    id: 'sm-kenton-check-in', n: 'Check in with Kenton', alt: ['Kenton shop visit'], ct: 'ch-kenton', pt: 2, of: 3,
    rg: 'mariana', pl: ['pl-key-lento'], ch: '1', who: 'Jason',
    blurb: "A short visit to Kenton's shop that is mostly a cutscene.",
    kw: 'kenton shop island dreams cutscene todd',
    go: { lead: 'Phone call. Kenton asks you to come by after your first three dive sites.', spot: "Kenton's shop in Key Lento, Mariana County.", dir: 'Go to the shop where you first met Kenton.' },
    pre: [{ t: 'Three dive sites cleared.' }],
    start: { do: "Walk into Kenton's shop.", cue: 'A cutscene starts.' },
    steps: [{ t: "Enter Kenton's shop and watch the scene." }],
    wont: [{ t: 'Clear 3 full dive sites first. Partially searched sites may not count.', tag: 'unverified inference' }],
    fin: { know: 'Cutscene ends.', get: 'More dive sites marked on the map.', next: 'Kenton\'s next job opens later in the story.' },
    st: 'complete', miss: [], pp: 'gta-6-check-in-with-kenton-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-kenton-maritime-dispute', n: 'Maritime Dispute', alt: ['Kenton cargo ship', 'This Was No Boat Accident'], ct: 'ch-kenton', pt: 3, of: 3,
    rg: 'mariana', pl: ['pl-key-lento', 'pl-gambit-bay'], ch: '3', who: 'Jason',
    blurb: 'A boat trip into Gambit Bay to find a cargo ship and a wreck.',
    kw: 'cargo ship gambit bay scuba plane crates spear gun medallions trophy',
    go: { lead: 'Phone call. Kenton contacts Jason around Chapter 3 after being unavailable.', spot: "Kenton's shop in Key Lento, then Gambit Bay by boat.", dir: 'Visit the shop, then ride the boat to the marked point in Gambit Bay.' },
    pre: [
      { t: 'At least 3 dive sites done plus "Check in with Kenton".' },
      { t: 'Reach Chapter 3. Kenton is unavailable in Chapter 2.' }
    ],
    start: { do: "Visit Kenton's shop after his Chapter 3 call.", cue: 'Cutscene, then you drive the boat toward Gambit Bay.' },
    steps: [
      { t: 'Drive the boat toward the marked spot in Gambit Bay. About halfway it moves on by itself.' },
      { t: 'Use the binoculars to spot the cargo ship while Todd drives.' },
      { t: 'Climb the ladder to board the cargo ship.' },
      { t: 'After the scene, climb down, use the scuba gear on the platform and jump in.' },
      { t: 'Head straight down and south to the valley on the sea floor to find the sunken plane. The metal detector helps point the way.' },
      { t: 'Recover the crates and return to the cargo ship, then board it again.' },
      { t: 'Find a way into cargo bay D, enter it, and rescue Kenton.' },
      { t: 'In the ship\'s explosion scene, press X (PS: Square) to take out a gang member and grab the spear gun. Source shows the PlayStation prompt only.' },
      { t: 'Reach the exit and hold A to swim to the surface.' }
    ],
    wont: [{ t: 'Kenton only reappears in Chapter 3. Keep advancing the story.', tag: 'documented' }],
    fin: { know: 'A cutscene plays and you are back on land.', get: '"This Was No Boat Accident" trophy/achievement.', next: 'Ends Kenton\'s questline.' },
    st: 'partial', miss: ['Detail between "Recover the crates" and "Reach the exit" follows the objective list only'],
    pp: 'gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-cal-bigger-fish', n: 'Catch a Bigger Fish', alt: ['Cal fishing challenge', 'Stoplight parrotfish', 'Baited My Tackle'], ct: 'ch-cal', pt: 1, of: 1,
    rg: 'mariana', pl: ['pl-gambit-bay'], ch: '1', who: 'Jason only',
    blurb: 'A rival challenges you to land a bigger parrotfish than his.',
    kw: 'fishing rod lure boat parrotfish 2 lb trophy cal hampton',
    go: {
      lead: 'Text message. Cal texts Jason after a Chapter 1 story job and names a spot.',
      spot: 'Gambit Bay, Mariana County.',
      dir: 'After Chapter 1 you lose the boat at Jason\'s house. Steal or borrow one. PowerPyx suggests the docks near The Rusty Anchor, which normally have a couple of fishing boats.'
    },
    pre: [{ t: 'Chapter 1 story progress: the job "Feng Shui" is done.', sp: 1 }, { t: 'Playing as Jason.' }],
    start: { do: "Reach the fishing spot Cal's text marks.", cue: 'A "Catch a bigger fish" objective appears.' },
    steps: [
      { t: 'Boat out to the marked spot in Gambit Bay.' },
      { t: 'Hold D-pad Left for the vehicle menu and choose Anchor so the boat stops drifting. (A second prompt in the source did not survive my read. Check the source page.)' },
      { t: 'Open the weapon wheel and pick the fishing rod from the bottom-right slot.' },
      { t: 'Use the basic Small Saltwater Lure, cast, and wait for a bite.' },
      { t: 'Land a stoplight parrotfish heavier than 2 lb.' },
      { t: 'Press A to send the fish to Cal.' }
    ],
    wont: [{ t: 'No boat? You lose Jason\'s boat after Chapter 1. Take one from the docks.', tag: 'documented' }],
    fin: { know: 'Sending the fish to Cal ends the mission.', get: 'Focus increase and the "Baited My Tackle" trophy/achievement.', next: 'One-part questline.' },
    st: 'complete', miss: [], pp: 'gta-6-catch-a-bigger-fish-walkthrough', tr: ['tr-cal-anchor'], delay: 0
  });

  g({
    id: 'sm-kirk-skunk-ape', n: 'Search for the Skunk Ape', alt: ['Skunk Apeology 101', 'Mr. Mangrove', 'Bigfoot flyer'], ct: 'ch-kirk', pt: 1, of: 3,
    rg: 'mariana', pl: ['pl-hamlet', 'pl-pelican-valley'], ch: '1', who: 'Jason or Lucia, at night',
    blurb: 'A flyer about a skunk ape leads to a night hunt in the swamps.',
    kw: 'bigfoot sasquatch cryptid drone flashlight boar swamp flyer skeeters bar night',
    go: {
      lead: "Flyer, then phone call. Read one of Kirk's skunk ape flyers, then call Kirk from your contacts.",
      spot: "A flyer is at Skeeter's bar in Hamlet. The mission opens in the swamps of Mariana County, near Pelican River.",
      dir: "Find the flyer at Skeeter's bar. After you call Kirk, drive to the marker in the swamps."
    },
    pre: [
      { t: 'Chapter 1 or later.' },
      { t: 'PowerPyx lists this as Night Only. I found no source that tested a daytime attempt, so treat "night only" as the source\'s claim, not a confirmed rule.', tag: 'disputed' }
    ],
    start: { do: 'Read the flyer to add Kirk as a contact, call him, then go to the marker at night.', cue: "The quest is marked in the swamps. At night you find Kirk standing by his truck." },
    steps: [
      { t: 'Read the flyer at Skeeter\'s bar. It adds Kirk to your phone.' },
      { t: 'Call Kirk. The quest gets marked in the swamps.' },
      { t: 'Wait for night if needed. Sleep in your bed to skip ahead.' },
      { t: 'Follow Kirk through the woods. Equip the flashlight from the weapon wheel (bottom-right slot).' },
      { t: 'At the nesting site you can run through his dialogue options for lore.' },
      { t: 'Keep following to the circular search area. Check the feeding site in the middle and the claw marks on a tree slightly east of it.' },
      { t: 'Chase the creature to the woods\' edge and inspect the tree effigy. Zoom in with RT, then back out.' },
      { t: 'A huge boar appears. Run back to Kirk\'s truck (pink dot on the compass).', dec: { q: 'The boar rams you near the truck.', o: [{ l: 'Reach the truck', c: 'The source says the boar always rams you, Kirk rescues you, and the boar leaves. You survive either way.' }] } }
    ],
    wont: [
      { t: 'Did you call Kirk after reading the flyer? Reading alone does not mark the quest.', tag: 'documented' },
      { t: 'Wait for night. Sleep in a safehouse bed and set an alarm for the hour you want.', tag: 'documented' }
    ],
    fin: { know: 'Kirk sends you money after the boar scene.', get: '$1,000.', next: 'Kirk texts later for "Search for Tree Effigies".' },
    st: 'complete', miss: [], pp: 'gta-6-search-for-the-skunk-ape-walkthrough',
    extra: [{ l: 'GTA6 Community Wiki: locations table', u: 'https://gta6communitywiki.com/story/side-missions' }],
    tr: ['tr-skip-time', 'tr-focus-highlight'], delay: 0, fun: 1
  });

  g({
    id: 'sm-kirk-effigies', n: 'Search for Tree Effigies', alt: ['Tree effigy locations'], ct: 'ch-kirk', pt: 2, of: 3,
    rg: 'mariana', pl: ['pl-pelican-valley'], ch: '1', who: 'Jason or Lucia',
    blurb: 'Find three carved effigies in the swamp and inspect each one.',
    kw: 'effigy effigies trees search area triangulate swamp',
    go: { lead: 'Text message from Kirk some time after the first mission.', spot: 'A big search area in the swamps around Pelican Valley, Mariana County.', dir: 'Head into the marked search area and look for carved figures on trees.' },
    pre: [{ t: 'Finished "Search for the Skunk Ape".' }],
    start: { do: "Enter the marked swamp area after Kirk's text.", cue: 'Objective: find 3 tree effigies.' },
    steps: [
      { t: 'Wait for Kirk\'s text. Do other tasks to pass time.' },
      { t: 'Enter the marked search area.' },
      { t: 'Inspect three tree effigies in any order.' },
      { t: 'The mission completes by itself after the third.' }
    ],
    wont: [{ t: 'The text can take a while. Play on or sleep.', tag: 'documented' }],
    fin: { know: 'The quest ends after the third effigy.', get: 'No reward listed.', next: "Kirk's last mission comes after a few days." },
    st: 'partial', miss: ['Exact location of each of the 3 effigies (they are on a separate PowerPyx page section)'],
    pp: 'gta-6-search-for-tree-effigies-locations-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-kirk-mangrove', n: 'Help Kirk Find Mr. Mangrove', alt: ['Advanced Skunk Apeonomics'], ct: 'ch-kirk', pt: 3, of: 3,
    rg: 'mariana', pl: ['pl-cottonmouth-lake'], ch: '2', who: 'Disputed: Lucia only, or whoever did the earlier parts',
    blurb: 'A night helicopter hunt that ends with a choice about who to shoot.',
    kw: 'helicopter tranquilizer rifle shack frog fly swamp cottonmouth lake choice',
    go: { lead: "Text from Kirk a few days after the effigy mission. It marks the quest near Cottonmouth Lake.", spot: 'Cottonmouth Lake, Mariana County. Night only per PowerPyx.', dir: 'Meet Kirk at the marked spot near the lake after dark.' },
    pre: [
      { t: 'Finished "Search for Tree Effigies".' },
      { t: 'Story far enough along that you can play Lucia (Chapter 2 on).' },
      { t: 'Who can start it is disputed. PowerPyx text says both "Lucia only" and "the character who did the earlier parts". The community wiki table says Lucia, at night, from Chapter 2.', tag: 'disputed' }
    ],
    start: { do: 'Go to the marker near Cottonmouth Lake at night after Kirk\'s text.', cue: 'Kirk\'s helicopter is waiting and you get a unique tranquilizer rifle.' },
    steps: [
      { t: "Get in Kirk's helicopter. He hands you the rifle automatically." },
      { t: 'Watch where the spotlight points. Whether you hit the creature does not matter. It always runs to a shack.' },
      { t: 'Land and walk into the shack on the right of the search area.' },
      { t: 'Pick up the creature\'s body from the floor.' },
      { t: 'While you are out, play through swamp animals. Frog first: jump out and eat flies over the dead boar, then flies under a lantern, then flies near a carcass below the docks.' },
      { t: 'Then play a fly: fly east to land on Kirk\'s helicopter. The map marks it after a few seconds.' },
      { t: 'You overhear Kirk. Then you wake up and face a choice.', dec: { q: 'Shoot the creature, shoot Kirk, or shoot nobody.', o: [{ l: 'Shoot the creature', c: 'You carry it to the helicopter. Kirk pays $10,000 by BuckMe. The helicopter later goes down and everyone aboard dies.' }, { l: 'Shoot Kirk', c: 'The creature carries him off without killing him that way. No $10,000.' }, { l: 'Shoot nobody', c: 'The creature kills Kirk and carries the body off. No $10,000.' }] } }
    ],
    wont: [
      { t: 'It is night only per the source. Sleep to move the clock.', tag: 'documented' },
      { t: 'Play the character the source says you need. The sources disagree, so try Lucia first, then the character you used for the earlier Kirk missions.', tag: 'unverified inference' }
    ],
    fin: { know: 'Any of the three choices completes it and counts toward Strangers & Freaks (per PowerPyx).', get: 'Unique rifle "Mister Mangrove Laird 350". $10,000 only if you shoot the creature.', next: 'Ends the Kirk questline.', out: [{ l: 'What happens to Kirk', c: 'See the decision in the walkthrough. Both non-shoot outcomes end with the creature taking him.' }] },
    st: 'complete', miss: [], pp: 'gta-6-help-kirk-find-mr-mangrove-walkthrough', tr: ['tr-skip-time'], delay: 1, nameSpoil: 0
  });

  g({
    id: 'sm-kyle-farm', n: 'Check Out McKittrick Farm', alt: ['Pilot Wanted flyer', 'Crop duster', 'Kyle first mission'], ct: 'ch-kyle', pt: 1, of: 3,
    rg: 'kelly', pl: ['pl-port-gellhorn', 'pl-mckittrick-farm'], ch: '2', who: 'Jason or Lucia',
    blurb: 'A flyer outside a motel leads to a crop-dusting job.',
    kw: 'flyer pilot wanted starlet motel plane spray chemicals airstrip port gellhorn',
    go: {
      lead: 'Flyer on a wall. Read the Pilot Wanted flyer outside the reception of Starlet Motel.',
      spot: 'Starlet Motel, Port Gellhorn, Kelly County. The farm airstrip is slightly east of the motel. The map marker is a pink KM.',
      dir: 'Read the flyer, then drive east to the airstrip.'
    },
    pre: [{ t: 'Chapter 2.' }, { t: 'Find and read one of Kyle\'s flyers.' }],
    start: { do: 'Read the flyer at Starlet Motel.', cue: 'The quest is marked on the map.' },
    steps: [
      { t: 'Read the flyer on the wall outside the motel reception.' },
      { t: 'Go to the airstrip east of the motel. Kyle lands as you arrive. Talk to him and choose accept.' },
      { t: 'Get into the crop duster and take off straight down the strip, pulling back on the left stick.' },
      { t: 'Hold LB for the weapon wheel and equip "Spray Chemicals" on the left side. (Source shows PlayStation L1.) Then hold RB (source shows R1) to spray over Kyle. He drives to the right field and it is marked.' },
      { t: 'Land on the airstrip and park the plane where you found it.' },
      { t: 'Talk to Kyle. He is added to your contacts.' }
    ],
    wont: [{ t: 'No flyer found? Look at the wall outside the reception of Starlet Motel. It is a Chapter 2 location.', tag: 'documented' }],
    fin: { know: 'Talking to Kyle at the end adds him to your phone.', get: '$400.', next: 'Kyle texts about a day later with the next job.' },
    st: 'complete', miss: [], pp: 'gta-6-check-out-mckittrick-farm-walkthrough',
    extra: [{ l: 'GTA6 Community Wiki: Kyle section', u: 'https://gta6communitywiki.com/story/side-missions' }], tr: [], delay: 0
  });

  g({
    id: 'sm-kyle-chemicals', n: 'Collect Chemicals for Kyle', alt: ['Kyle chemicals van', 'Final Chapter gang compound'], ct: 'ch-kyle', pt: 2, of: 3,
    rg: 'leonard', pl: ['pl-mckittrick-farm'], ch: '2', who: 'Jason or Lucia',
    blurb: 'Fetch a van of chemicals from a compound, with a pay-or-fight option.',
    kw: 'compound van gate gang shoot steal $5000 mutated strawberry wanted',
    go: { lead: "Text from Kyle about a day after the first mission. It marks a warehouse compound.", spot: 'A compound in Leonard County. The source gives no neighbourhood.', dir: 'Follow the marker.' },
    pre: [{ t: 'Finished "Check Out McKittrick Farm".' }],
    start: { do: 'Walk up to the compound gate and talk to the woman there.', cue: 'She lets you in.' },
    steps: [
      { t: 'Talk to the woman at the gate. She lets you in.' },
      { t: 'Walk to the back to the white van and talk to the Final Chapter gang members.', dec: { q: 'They ask $5,000 for the chemicals.', o: [{ l: 'Pay $5,000', c: 'Nothing special. PowerPyx calls it a waste of money.' }, { l: 'Refuse or haggle too hard', c: 'They open fire and you can steal the van. You get a 2-star wanted level and the gang chases you.' }] } },
      { t: "Drive the van to the front gate. If it won't open, step out and it should open when you are on foot. Park another car in the gateway to keep it open." },
      { t: "Drive back to Kyle's farm and park the van in the barn." },
      { t: 'Kyle inspects the chemicals. He offers a mutated strawberry. Eating it temporarily buffs your stats with no downside, but it does not matter if you decline.' }
    ],
    wont: [{ t: 'Kyle\'s text comes about 1 in-game day after the first mission. Sleep or do other tasks.', tag: 'documented' }],
    fin: { know: 'You park the van in the barn and talk to Kyle.', get: '$1,000 and access to mutated strawberries on the farm.', next: 'A third mission arrives after a long delay.' },
    st: 'complete', miss: ['Which county/neighbourhood the compound is in beyond "Leonard County"'],
    pp: 'gta-6-collect-chemicals-for-kyle-walkthrough', tr: ['tr-kyle-steal-van'], delay: 1
  });

  g({
    id: 'sm-kyle-buddy', n: 'Buddy? (Check on Kyle)', alt: ['Kyle mutant barn', 'Check on Kyle'], ct: 'ch-kyle', pt: 3, of: 3,
    rg: 'kelly', pl: ['pl-mckittrick-farm'], ch: '2', who: 'Jason or Lucia',
    blurb: "A strange text sends you back to Kyle's farm, where the police have locked it down.",
    kw: 'farm police hazmat barn mutant police chief mutandis agent binoculars',
    go: { lead: 'Text from Kyle after a long delay. It marks the farm.', spot: 'McKittrick Farm, Kelly County.', dir: 'Drive to the farm when the quest marks.' },
    pre: [{ t: 'Finished "Collect Chemicals for Kyle".' }, { t: 'Long delay. PowerPyx saw it halfway through Chapter 3 after several in-game weeks, though it can trigger in Chapter 2.' }],
    start: { do: 'Drive to McKittrick Farm after the text.', cue: 'Police have the area locked down.' },
    steps: [
      { t: 'Arrive at the farm. Police have it sealed.' },
      { t: 'Pick your approach.', dec: { q: 'Let the police face Kyle, or step in?', o: [{ l: 'Stay hidden and watch', c: 'Hide near the farm and do not talk to the police chief. You can watch through binoculars from a distance. After a rampage Kyle sits by the barn. Talk to him. A hug costs a little health (not fatal at full health). He then leaves for good.' }, { l: 'Talk to the police: "Kyle\'s Friend" then "I\'m fine"', c: 'Put on a hazmat suit and follow the agent to the barn. Kill Kyle before he kills the police for a $5,000 BuckMe reward. PowerPyx adds that trying to pick up his corpse crushes you.' }] } }
    ],
    wont: [{ t: 'If it hasn\'t triggered, keep doing other tasks. After the story it triggers sooner but still needs some tasks in between.', tag: 'documented' }],
    fin: { know: 'Either ending finishes the questline and it counts toward Strangers & Freaks (PowerPyx).', get: '$5,000 only if you help the police and kill Kyle in time.', next: 'Ends Kyle\'s questline.', out: [{ l: 'Who survives', c: 'Details are in the decision in the walkthrough.' }] },
    st: 'complete', miss: [], pp: 'gta-6-buddy-check-on-kyle-walkthrough', tr: [], delay: 1, fun: 0
  });
})();
