/* Side-mission guides, batch 2: Alvan, Moses, Bret, Billy, Wyman. See guides-1.js for field notes. */
window.LF = window.LF || {};
LF.guides = LF.guides || [];
(function () {
  const g = (o) => LF.guides.push(o);

  g({
    id: 'sm-alvan-tourists', n: "Gellhorn's Missing Tourists", alt: ['Missing persons posters', 'Missing tourists', 'Tip line'], ct: 'ch-alvan', pt: 1, of: 2,
    rg: 'kelly', pl: ['pl-port-gellhorn'], ch: '2', who: 'Jason or Lucia',
    blurb: 'Missing persons posters lead you to three photo clues around Port Gellhorn.',
    kw: 'poster missing person tourists photo tip line junkyard pond trailer park locker hank\'s waffles pay n spray',
    go: {
      lead: 'Poster. Inspect any missing-persons poster in Port Gellhorn. One hangs inside the Starlet Motel office in Chapter 2. Others are around town, for example on the wall outside 247 Port Gellhorn, directly south of Delights.',
      spot: 'Port Gellhorn, Kelly County.',
      dir: 'Find a poster, inspect it, then follow the objective to the long building directly north of Moses\' shop.'
    },
    pre: [{ t: 'Chapter 2.' }, { t: 'Inspect any set of missing-persons posters.' }],
    start: { do: 'Inspect a missing-persons poster.', cue: 'An objective is added to your map.' },
    steps: [
      { t: "Go to the long building directly north of Moses' shop. Break open the shutter door on the front. If it won't open, crawl through the hole on the right side." },
      { t: 'In the room on the left, inspect the pictures in the three lockers. Each hints at a location.' },
      { t: 'Leave by the hole in the northeast corner. That is also how you get back in. The front shutter stays locked.' },
      { t: 'Tree photo: go to the small C-shaped pond between the airstrip and Port Gellhorn. Interact with the half-submerged car in the middle, then interact again to report it to the tip line.' },
      { t: 'Junkyard photo: go to the unmarked junkyard directly east of Pay \'n\' Spray in Port Gellhorn. Climb the fence, open the pink car\'s trunk, then interact again to report.' },
      { t: 'Trailer park photo: go to the abandoned trailer park by the water tower, west of Hank\'s Waffles. Go inside the trailer, interact with the floorboards, then report.' },
      { t: 'After all three reports, the abandoned building gets marked again as "Return to the trophy room". That starts the next mission.' }
    ],
    wont: [
      { t: 'Front shutter won\'t open from inside or outside? Use the hole in the northeast corner (inside) or the right-hand side hole (outside).', tag: 'documented' },
      { t: 'Poster missing from the motel? Try the other posters around town, for example outside 247 Port Gellhorn.', tag: 'documented' }
    ],
    fin: { know: 'The objective "Return to the trophy room" appears.', get: 'No direct reward. The whole questline counts toward Strangers & Freaks (PowerPyx).', next: '"Missing Person" starts at the same building.' },
    st: 'complete', miss: [], pp: 'gta-6-gellhorns-missing-tourists-walkthrough',
    extra: [{ l: 'GTA6 Community Wiki: missing persons', u: 'https://gta6communitywiki.com/tips/missing-persons' }], tr: [], delay: 0
  });

  g({
    id: 'sm-alvan-missing-person', n: 'Missing Person (Return to the Trophy Room)', alt: ['Trophy room', 'Alvan mine'], ct: 'ch-alvan', pt: 2, of: 2,
    rg: 'kelly', pl: ['pl-port-gellhorn', 'pl-mount-kalaga'], ch: '2', who: 'Jason or Lucia, solo',
    blurb: 'Meet the tip-line contact, then switch characters for a trip to a mine.',
    kw: 'mine kalaga reservoir lummox coffin rocks listen voice tunnel switch character',
    go: {
      lead: 'Marker. After all three clues, the building where you found them is marked again.',
      spot: 'The abandoned building north of Moses\' shop in Port Gellhorn. Crawl through the hole in the wall, then go to the locker room.',
      dir: 'Go alone. If both Jason and Lucia arrive together the mission ends at once.'
    },
    pre: [{ t: 'Finished "Gellhorn\'s Missing Tourists".' }, { t: 'Arrive solo, not with your partner.' }],
    start: { do: 'Enter the locker room alone.', cue: 'You switch to the other character, who gets a text about a mine.' },
    steps: [
      { t: 'Travel to the mine at Kalaga Reservoir in Lummox County as the other character.' },
      { t: 'At the car near the mine entrance, go in and follow the path until you find your partner.' },
      { t: 'In the larger room, interact with the spot on the floor to move the rocks and free your partner.' },
      { t: 'Continue deeper to find Alvan. He attacks twice in the tunnel.' },
      { t: 'Listen for his voice. He may be ahead or appear behind you in a side tunnel. Kill him.' },
      { t: 'Help your partner out.' }
    ],
    wont: [{ t: 'Mission ended immediately? You arrived with your partner. Return alone to see the rest.', tag: 'documented' }],
    fin: { know: 'You finish helping your partner out of the mine.', get: 'Jason and Lucia relationship increase. Counts toward Strangers & Freaks (PowerPyx).', next: 'Ends the questline.' },
    st: 'partial', miss: ['Final steps follow the objective list; exact tunnel layout not captured'],
    pp: 'gta-6-missing-person-return-to-the-trophy-room-walkthrough', tr: ['tr-go-solo'], delay: 0
  });

  g({
    id: 'sm-moses-vehicles', n: 'Steal Vehicles for Moses', alt: ['Moses car list', 'Moses wish list', 'Moses stolen cars'], ct: 'ch-moses', pt: 1, of: 2,
    rg: 'kelly', pl: ['pl-port-gellhorn'], ch: '2', who: 'Jason or Lucia',
    blurb: 'Steal a list of specific vehicles and deliver them to a shop in Port Gellhorn.',
    kw: 'steal cars yosemite futo hellion bandito vamos nightblade tracker tow truck delivery',
    go: {
      lead: 'Text and call. Moses sends the next vehicle after you finish the one before it. Locations are given in the order below.',
      spot: "Deliver everything to Moses' shop in Port Gellhorn, Kelly County.",
      dir: 'Wait for his message with the next target, then go to the marked search area.'
    },
    pre: [{ t: 'Chapter 2 story progress: Moses\' two earlier jobs ("Daily Jobs") are done.', sp: 1 }],
    start: { do: 'Take the next vehicle Moses names.', cue: 'A search area appears for that vehicle.' },
    steps: [
      { t: 'Declasse Yosemite 1500 ($1,850): in a southwest Port Gellhorn neighbourhood on Bastion St. It is being towed from a driveway. Melee the tow driver, then interact with the back of the truck to lower it.' },
      { t: 'Karin Futo: stored in a lock-up (source detail cut off in my read).' },
      { t: 'Annis Hellion: location not captured.' },
      { t: 'BF Bandito: location not captured.' },
      { t: 'Declasse Vamos: location not captured.' },
      { t: 'Western Nightblade: location not captured.' },
      { t: "Deliver each vehicle to Moses' shop. You get the listed payout plus a bonus for good condition." }
    ],
    wont: [{ t: 'You must steal the first vehicles before Moses sends more locations.', tag: 'documented' }],
    fin: { know: 'Moses texts once all are delivered.', get: 'A per-car payout plus condition bonus.', next: 'He texts you to collect a gift at his shop.' },
    st: 'partial', miss: ['Locations for 5 of 6 vehicles', 'Payout for 5 of 6 vehicles'],
    pp: 'gta-6-steal-vehicles-for-moses-walkthrough', tr: ['tr-hold-up-waink', 'tr-slim-jim'], delay: 1
  });

  g({
    id: 'sm-moses-gift', n: "Collect Moses' Gift", alt: ["Moses' Sultan", 'Moses reward car'], ct: 'ch-moses', pt: 2, of: 2,
    rg: 'kelly', pl: ['pl-port-gellhorn'], ch: '2', who: 'Jason or Lucia',
    blurb: "Moses leaves you a reward car at his shop.", kw: 'sultan street racer reward garage',
    go: { lead: "Text from Moses once every requested vehicle is delivered.", spot: "Moses' shop, Port Gellhorn.", dir: 'Open the door of the smaller garage beside the main one.' },
    pre: [{ t: 'Delivered every vehicle in "Steal Vehicles for Moses".' }],
    start: { do: "Go to Moses' shop and open the smaller garage.", cue: "You find Moses' unique Sultan." },
    steps: [{ t: 'Open the door of the smaller garage next to his main one.' }, { t: 'Sell the Sultan or register it to keep it.' }],
    wont: [], fin: { know: 'The Sultan is in the garage.', get: "Moses' Sultan (unique Street Racer).", next: 'Ends the questline.' },
    st: 'complete', miss: [], pp: 'gta-6-collect-moses-gift-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-bret-veteran', n: 'Veteran Hunted (Meet Bret)', alt: ['Bret Vogel hunting tutorial', 'Killtelligence'], ct: 'ch-bret', pt: 1, of: 2,
    rg: 'lummox', pl: ['pl-mount-kalaga'], ch: '2', who: 'Jason only, alone',
    blurb: 'An old friend teaches you to hunt in the far north.',
    kw: 'hunting deer rifle sniper binoculars scent trail army friend mount kalaga truck carcass',
    go: {
      lead: 'Text message from Bret Vogel, sent to Jason only.',
      spot: 'Far north of Leonida in Lummox County, near Mount Kalaga.',
      dir: 'Go to the map marker alone. You cannot start it if Lucia is with you.'
    },
    pre: [
      { t: 'Chapter 2 story progress: after "Coffee Break", while you save $15,000 for the next story job.', sp: 1 },
      { t: 'Playing as Jason, separated from Lucia.' }
    ],
    start: { do: 'Drive to the marker as Jason alone and talk to Bret.', cue: 'Bret gives you a hunting rifle and you climb into his truck.' },
    steps: [
      { t: 'Get into the truck and drive to the marked target in the woods.' },
      { t: 'On foot, click both sticks (LS + RS) to see a white scent line. Follow it. It turns yellow as you near the deer.' },
      { t: 'Equip the sniper rifle or binoculars and hold RB to study the deer. (Source shows R1.)' },
      { t: 'Shoot the deer with the hunting rifle.' },
      { t: 'Pick up the carcass and stow it in Bret\'s truck.' },
      { t: 'Drive back to the cabin and drop the deer in the processing area.' }
    ],
    wont: [
      { t: 'Playing as Jason? Only Jason gets the text.', tag: 'documented' },
      { t: 'Lucia with you? Split up and go alone.', tag: 'documented' }
    ],
    fin: { know: 'The carcass is dropped in the processing area.', get: '$500 via BuckMe and the unique rifle "Killtelligence SM-69".', next: 'Bret texts later about his Target Decks hunts.' },
    st: 'partial', miss: ['Last two steps follow the objective list'], pp: 'gta-6-veteran-hunted-meet-bret-walkthrough',
    extra: [{ l: 'GTA Corner side-mission index', u: 'https://www.gtacorner.com/side-missions' }], tr: ['tr-focus-highlight', 'tr-go-solo'], delay: 1
  });

  g({
    id: 'sm-bret-decks', n: "Bret's Target Decks", alt: ["Bret's Hunts", 'Hunting decks'], ct: 'ch-bret', pt: 2, of: 2,
    rg: 'lummox', pl: ['pl-mount-kalaga'], ch: '2', who: 'Jason only, solo',
    blurb: '15 hunting contracts with specific animals and body parts.',
    kw: 'hunting decks pristine carcass boar gator croc snake rabbit w-22 snapmatic panther coyote fox deck',
    go: { lead: 'Text from Bret after you finish "Veteran Hunted".', spot: 'Varies by deck.', dir: 'Follow each deck on the map.' },
    pre: [{ t: 'Finished "Veteran Hunted".' }, { t: 'Playing as Jason, alone.' }],
    start: { do: 'Accept a deck from Bret\'s text.', cue: 'A hunt is marked.' },
    steps: [
      { t: 'Check what each deck wants. Each carcass must be Good or Pristine.' },
      { t: 'For Pristine, kill with the weapon shown when you inspect the target and hit the red spots visible in Focus.' },
      { t: 'You cannot pick up wild boar. Take a photo with D-pad Up at the prompt and Bret collects it.' },
      { t: 'The snake and rabbit use the W-22. Rabbits are hardest. Check areas near water but avoid the crocodiles.' }
    ],
    wont: [
      { t: 'Bret doesn\'t text. Make sure you are Jason and apart from Lucia.', tag: 'documented' },
      { t: 'Still nothing? Save while playing solo as Jason and reload the save. Another step: drive away solo and take the Killtelligence SM-69 Bret gave you. PowerPyx says the game seems to treat Jason and Lucia as together even after you split.', tag: 'player-reported' }
    ],
    fin: { know: 'All 15 decks done.', get: 'Depends on deck and animal condition. All 15 are needed for the 100% checklist (PowerPyx).', next: 'Ends the questline. Has its own trophy.' },
    st: 'partial', miss: ['Location detail for each deck beyond the list', 'Rewards per deck'], pp: 'gta-6-all-brets-target-decks-locations-brets-hunts',
    tr: ['tr-boar-photo', 'tr-bret-text-workaround'], delay: 1
  });

  g({
    id: 'sm-billy-mud-club', n: 'Thrillbillies (Check Out the Mud Club)', alt: ['Mud club race', 'Thrillbilly Mud Club', 'Billy first mission', 'Dirt bike race'], ct: 'ch-billy', pt: 1, of: 5,
    rg: 'kelly', pl: ['pl-thrillbilly-mud-club'], ch: '2', who: 'Jason or Lucia',
    blurb: 'Try a dirt-bike race at a mud club and meet a crew.',
    kw: 'dirt bike race merch stall outfit rental roostere manchez sanchez wyman scarlet motel cafeteria',
    go: {
      lead: 'Automatic. A Chapter 2 story job has you bump into Wyman at the cafeteria of Scarlet Motel. When you sit down for coffee, the mud club is marked along with several other optional jobs.',
      spot: 'Thrillbilly Mud Club, Kelly County.',
      dir: 'Follow the map marker to the mud club entrance.'
    },
    pre: [{ t: 'Chapter 2 story progress: the job "Coffee Break" is the trigger.', sp: 1 }],
    start: { do: 'Go to the club entrance.', cue: 'You meet Billy and his crew in a cutscene after you leave the merch shop.' },
    steps: [
      { t: 'Buy a new outfit for both Lucia and Jason at the souvenir shop by the entrance.' },
      { t: 'Leave the store and watch the cutscene.' },
      { t: 'Rent a bike at Roostere\'s Rentals. You can rent a Manchez or a Sanchez. The Sanchez costs more but is faster, and PowerPyx recommends it.' },
      { t: 'Talk to the race organiser.' },
      { t: 'Race and beat a member of Billy\'s crew.' }
    ],
    wont: [], fin: { know: 'You finish the race against Billy\'s crew.', get: 'Prize money by placement, up to $2,500 for first.', next: 'Billy texts a few in-game hours later with the next job.' },
    st: 'partial', miss: ['Exact rental prices', 'Race routes'], pp: 'gta-6-thrillbillies-check-out-the-mud-club-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-billy-twist-wrist', n: 'Twist Wrist, Smash, Grab', alt: ['Billy armored truck', 'Billy job 2'], ct: 'ch-billy', pt: 2, of: 5,
    rg: 'kelly', pl: ['pl-port-gellhorn'], ch: '2', who: 'Jason or Lucia',
    blurb: 'Join a dirt-bike crew in chasing an armored truck.',
    kw: 'armored truck bike explosive charge bench port gellhorn security guard',
    go: { lead: 'Text from Billy a few in-game hours after the mud club.', spot: 'A bench in Port Gellhorn, Kelly County, marked on the map.', dir: 'Go to the bench. Interact with it and Billy arrives.' },
    pre: [{ t: 'Finished "Thrillbillies".' }],
    start: { do: 'Interact with the bench at the start marker.', cue: 'Billy arrives with a bike for you.' },
    steps: [
      { t: 'Get on the dirt bike Billy brings (Highwayman Sanchez).' },
      { t: 'Follow Billy to the armored truck.' },
      { t: 'Chase the truck with the crew. It crashes on its own. Just drive and stay on the bike.' },
      { t: 'Walk to the rear doors, press Y to plant a charge (PS: Triangle), then D-pad Right to detonate.' },
      { t: 'Handle the security guard.' },
      { t: 'Follow Billy away.' }
    ],
    wont: [{ t: 'Waiting for Billy\'s text? A few in-game hours. Play or sleep.', tag: 'documented' }],
    fin: { know: 'You ride away with the crew.', get: '$2,000.', next: 'Billy calls during Chapter 3.' },
    st: 'partial', miss: ['Guard-handling details'], pp: 'gta-6-twist-wrist-smash-grab-join-billy-on-a-job-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-billy-mall-rats', n: 'Mall Rats', alt: ['Billy jewelry store job', 'Billy job 3'], ct: 'ch-billy', pt: 3, of: 5,
    rg: 'vice', pl: ['pl-ocean-beach'], ch: '3', who: 'Jason or Lucia, solo',
    blurb: 'Ride bikes through a shopping mall to hit a jewelry store.',
    kw: 'mall bikes jewelry store van parking garage malibu ocean beach heavily armed',
    go: { lead: "Text from Billy after a long delay in Chapter 3. PowerPyx got it halfway through the chapter.", spot: 'Behind the Malibu in Ocean Beach, Vice City.', dir: 'Go to the marker alone.' },
    pre: [{ t: 'Finished "Twist Wrist, Smash, Grab".' }, { t: 'Solo only. Partner can\'t join.' }],
    start: { do: 'Walk up to the marker behind the Malibu.', cue: 'You get on a dirt bike automatically.' },
    steps: [
      { t: 'Ride with Billy and the crew to a parking garage, then through a shopping mall.' },
      { t: 'Enter the jewelry store, then rob it.' },
      { t: 'Follow Billy out.' },
      { t: 'Get into the back of the van.' }
    ],
    wont: [{ t: 'Partner with you? Go alone.', tag: 'documented' }, { t: 'Long delay. Play other jobs.', tag: 'documented' }],
    fin: { know: 'You get in the van.', get: '$12,000.', next: 'Billy calls and Wyman texts you a few days later.' },
    st: 'partial', miss: ['Mid-mission steps follow the objective list'], pp: 'gta-6-mall-rats-walkthrough', tr: ['tr-go-solo'], delay: 1
  });

  g({
    id: 'sm-billy-impaler', n: 'The Impaler (Steal the Impaler)', alt: ['Steal police Impaler', 'Billy police car'], ct: 'ch-billy', pt: 4, of: 5,
    rg: 'kelly', pl: ['pl-ambrosia'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Steal an impounded police car from a lot guarded by cops.',
    kw: 'police impound ambrosia train tunnel wanted level stealth fence',
    go: { lead: "Call from Billy, then a text from Wyman. Reply to Wyman's text and the quest is marked.", spot: 'Police impound in Ambrosia (Kelly County per PowerPyx).', dir: 'Climb the fence of the impound.' },
    pre: [{ t: 'Finished "Mall Rats". Then a few in-game days.' }],
    start: { do: "Reply to Wyman's text, then go to the impound.", cue: 'The mission is marked at the impound.' },
    steps: [
      { t: 'Climb the fence. The target is the only black-and-white police car, at the back. Two cops stand in front.' },
      { t: 'Knock out or shoot the cops.' },
      { t: 'Get in, press the button to the left of the front gate to open it, then drive out. You get a 3-star wanted level.' },
      { t: 'Escape the cops. Following the train tracks through the tunnel works. Zoom the map to see the tracks. The police do not follow.' },
      { t: 'Drive to the drop-off or leave the car in the tunnel.' }
    ],
    wont: [{ t: 'Reply to Wyman\'s text. The quest doesn\'t mark otherwise.', tag: 'documented' }],
    fin: { know: 'You leave the car at the drop-off.', get: 'No reward.', next: 'Billy\'s final mission comes after a few in-game days.' },
    st: 'partial', miss: ['Drop-off location'], pp: 'gta-6-the-impaler-steal-the-impaler-walkthrough', tr: ['tr-impaler-tunnel'], delay: 1
  });

  g({
    id: 'sm-billy-hometown', n: 'Hometown Heroes', alt: ['Billy sugar factory', 'The Lone Rider', 'Billy final job'], ct: 'ch-billy', pt: 5, of: 5,
    rg: 'kelly', pl: ['pl-thrillbilly-mud-club'], ch: '3', who: 'Both characters',
    blurb: 'Billy\'s big job. It uses both protagonists.',
    kw: 'raceway safe sugar factory escape hostage lone rider trophy both characters',
    go: { lead: "Text from Billy after a few in-game days.", spot: 'Thrillbilly Mud Club, Kelly County.', dir: 'Go to the club. If you arrive alone, your partner is called in during the cutscene.' },
    pre: [{ t: 'Finished "The Impaler".' }],
    start: { do: 'Go to the mud club.', cue: 'Cutscene with the crew.' },
    steps: [
      { t: 'Follow Billy to the race track in the police car he modified.' },
      { t: 'Drive onto the track and ram other racers until the game switches to Lucia.' },
      { t: 'As Lucia on a dirt bike, follow Billy, then loot the open safe in the track office.' },
      { t: 'Return to your bike. A cutscene plays. Shoot the enemies.' },
      { t: 'Ride with Billy. Defend him when he stops.' },
      { t: 'Back as Jason, drive the police car to the sugar factory. Go upstairs to Lucia, shooting along the way.' },
      { t: 'Shoot your way out and drive away. A cutscene triggers when you are far enough.' }
    ],
    wont: [], fin: { know: 'A cutscene at a gas station.', get: '$10,000 and "The Lone Rider" trophy/achievement. It does not count toward Strangers & Freaks.', next: 'Ends Billy\'s questline.', out: [{ l: 'Who survives', c: 'PowerPyx says only Billy and you survive the factory.' }] },
    st: 'complete', miss: [], pp: 'gta-6-hometown-heroes-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-wyman-cars', n: 'Find Cars for Wyman', alt: ['Wyman car locations', 'Ultimate Edition mission'], ct: 'ch-wyman', pt: 1, of: 1,
    rg: 'any', pl: [], ch: '2', who: 'Jason or Lucia (Ultimate Edition)',
    blurb: 'Scan old cars with your phone and send Wyman money to rebuild them.',
    kw: 'waink scan transgressor riata mamba gt kit car deviant ultimate edition rebuild',
    go: { lead: 'Phone call from Wyman after "Collect the Dominator Buggy".', spot: 'Varies by car.', dir: 'Use the WAiNK app to scan cars.' },
    pre: [{ t: 'Ultimate Edition only. Standard Edition owners are not prompted.' }, { t: 'Finish "Collect the Dominator Buggy" (Chapter 2).' }],
    start: { do: 'Wait for Wyman\'s call, then scan cars.', cue: 'Wyman lists cars to find.' },
    steps: [
      { t: "Find: '67 Transgressor, '70 Riata, '64 Mamba GT, Reynolds Kit Car, '72 Deviant." },
      { t: 'Scan each with WAiNK. Hold D-pad Up for the app instantly.' },
      { t: 'Send Wyman money to collect each car.' }
    ],
    wont: [{ t: 'Starting this in Chapter 4 or later may break the money-sending step. No fix known. Finish it in late Chapter 2 or Chapter 3.', tag: 'player-reported' }],
    fin: { know: 'Wyman has rebuilt cars for you.', get: 'Rebuilt cars.', next: 'None listed.' },
    st: 'partial', miss: ['Where each car is', 'Amounts to send Wyman'], pp: 'gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations', tr: ['tr-hold-up-waink', 'gl-wyman-late'], delay: 1
  });
})();
