/* Side-mission guides, batch 3: Yago, Andy, Yasmani. See guides-1.js for field notes. */
window.LF = window.LF || {};
LF.guides = LF.guides || [];
(function () {
  const g = (o) => LF.guides.push(o);

  g({
    id: 'sm-yago-race', n: 'Join a Street Race', alt: ['Hit n Run VC', 'Salton street race', 'Yago first race'], ct: 'ch-yago', pt: 1, of: 4,
    rg: 'vice', pl: ['pl-salton'], ch: '3', who: 'Jason only',
    blurb: 'A first street race in Salton that introduces the questline.',
    kw: 'street race rent car salton manuel group chat racing crew',
    go: { lead: 'Text message. A few minutes after a Chapter 3 story job, Manuel adds you to a group chat and the race is marked.', spot: 'Salton, Vice City.', dir: 'Go to the marker in Salton.' },
    pre: [{ t: 'Chapter 3 story progress: the job "Dealer\'s Choice" is the trigger.', sp: 1 }, { t: 'Playing as Jason.' }],
    start: { do: 'Go to the race meetup after the text.', cue: 'You can pick a rental vehicle.' },
    steps: [
      { t: 'Rent one of the 3 vehicles ($600 to $900). The priciest has the best stats.' },
      { t: 'Finish the race. First place pays $3,000.' },
      { t: 'You meet Yago at the start of the race and he talks to you after.' }
    ],
    wont: [{ t: 'Check that you are Jason.', tag: 'documented' }],
    fin: { know: 'Yago talks to you after the race.', get: 'Prize money by finish. $3,000 for first.', next: 'Three follow-up missions arrive later with long delays.' },
    st: 'complete', miss: [], pp: 'gta-6-join-a-street-race-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-yago-bumper', n: 'Bumper to Bumper (Mentor Yago)', alt: ['Yago mentor', 'Custom street racing build'], ct: 'ch-yago', pt: 2, of: 4,
    rg: 'vice', pl: ['pl-little-cuba', 'pl-salton'], ch: '3', who: 'Jason only',
    blurb: 'Help Yago build a car, race, then lose the cops.',
    kw: 'mod shop nitrous pro build race cops escape lock icon wait',
    go: { lead: 'Phone message from Yago. It marks the quest after a delay of a few in-game days.', spot: "Little Cuba, Vice City. The street shop meetup, then the same racing spot as Yago's first race.", dir: 'Follow the marker.' },
    pre: [{ t: 'Finished "Join a Street Race".' }],
    start: { do: 'Go to the street shop and meet Yago.', cue: 'Yago shows you his car.' },
    steps: [
      { t: 'Drive to the nearby mod shop. Yago pays for the upgrades.' },
      { t: 'Pick Pro Builds, then Full Kits, then Custom Street Racing Build.' },
      { t: 'Pick Performance, then Boost, then Nitrous Boost.' },
      { t: 'Press B to leave the shop.' },
      { t: 'Drive to the race crew spot, park, and follow Yago on foot.' },
      { t: 'Run the race. It pays nothing.' },
      { t: 'After the race the police chase you. Escape the search radius.' },
      { t: 'Drive to the meetup in north Vice City and talk to Yago.' }
    ],
    wont: [
      { t: 'A lock icon on the quest marker means Yago is unavailable. Go to your apartment and sleep. Afternoon and evening alarms work.', tag: 'documented' },
      { t: 'It takes a few in-game days to mark. Do other missions.', tag: 'documented' }
    ],
    fin: { know: 'Yago drives away after the meetup.', get: '$500.', next: 'Watch for a phone message about "Race Against Yago". It is time-limited.' },
    st: 'complete', miss: [], pp: 'gta-6-bumper-to-bumper-mentor-yago-walkthrough', tr: ['tr-skip-time'], delay: 1
  });

  g({
    id: 'sm-yago-race-against', n: 'Race Against Yago', alt: ['Freeway Run', 'Yago time-limited race'], ct: 'ch-yago', pt: 3, of: 4,
    rg: 'vice', pl: ['pl-salton'], ch: '3', who: 'Jason only',
    blurb: 'A race against Yago himself. It has a time limit.',
    kw: 'freeway run santiago hourglass limited time missable race',
    go: { lead: 'Phone message from Yago after several in-game days. It shows as a pink optional marker with a Limited Time hourglass.', spot: 'Salton, Vice City.', dir: 'Go to the race meetup. Do it as soon as it appears.' },
    pre: [{ t: 'Finished "Bumper to Bumper".' }, { t: 'Time-limited. Missable. Does not count toward trophies or 100% (PowerPyx).' }],
    start: { do: 'Talk to Santiago at the race meetup.', cue: 'Race options appear.' },
    steps: [{ t: 'Talk to Santiago and pick the second race, "Freeway Run".' }, { t: 'Rent a car and finish the race.' }],
    wont: [{ t: 'Hourglass icon means it expires. Don\'t sleep through it if you want it.', tag: 'documented' }],
    fin: { know: 'You finish the race.', get: '$3,800 for first.', next: 'The next job arrives by phone after a long delay.' },
    st: 'complete', miss: [], pp: 'gta-6-race-against-yago-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yago-brother', n: 'Brother to Brother (Back Up Yago)', alt: ['Yago drug deal', 'El Rincon Notorio'], ct: 'ch-yago', pt: 4, of: 4,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '3', who: 'Jason only',
    blurb: "Yago needs backup at a meeting.", kw: 'restaurant backdoor deal car chase bag qte yago car',
    go: { lead: "Phone message from Yago after a long delay (a few in-game days).", spot: "El Rincon Notorio restaurant, Little Cuba. Use the back door.", dir: 'Interact with the restaurant\'s back door.' },
    pre: [{ t: 'Finished "Bumper to Bumper" and "Race Against Yago". The second race may be skipped if it expired.' }],
    start: { do: 'Interact with the back door of El Rincon Notorio.', cue: 'The mission begins.' },
    steps: [
      { t: 'Drive to the deal in west Vice City and park next to the race car.' },
      { t: 'Follow Yago, then follow Manuel to the deal.' },
      { t: 'Pick up the bag after the shoot-out begins and fight your way back to the car. Many enemies, and a good spot to loot weapons for your Progress menu.' },
      { t: 'Follow Yago in his car.' },
      { t: 'Go to Yago when his car stops.', dec: { q: 'A choice: save Yago or leave him.', o: [{ l: 'Save Yago', c: 'PowerPyx says it makes no difference: you win the quick-time event but Yago still dies.' }, { l: 'Leave Yago', c: 'Same result per PowerPyx.' }] } }
    ],
    wont: [{ t: 'Long delay. Do other jobs.', tag: 'documented' }],
    fin: { know: 'Yago\'s car is available afterward.', get: "Yago's car (store in a garage or sell at Pay 'n' Spray). Counts toward Strangers & Freaks.", next: 'Ends the questline.', out: [{ l: "Yago's fate", c: 'He always dies, per PowerPyx. He is an undercover cop who didn\'t go through with the bust.' }] },
    st: 'complete', miss: [], pp: 'gta-6-brother-to-brother-back-up-yago-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-andy-cellerichain', n: 'Climbing the Cellerichain', alt: ['Cellerica deliveries', 'Andy deliveries', 'Manifesticks'], ct: 'ch-andy', pt: 1, of: 5,
    rg: 'leonard', pl: ['pl-belville', 'pl-waning-sands', 'pl-ambrosia'], ch: '3', who: 'Lucia only',
    blurb: 'Make three package deliveries for an acquaintance who joined a wellness group.',
    kw: 'vape sticks cult essentials kit welcome package delivery junkie garage market stall belville',
    go: {
      lead: "Call, then text. Playing as Lucia, you get a call from Andy, then a text with her home address.",
      spot: "Andy's house in Belville, Leonard County.",
      dir: 'Go to her house. You return there after each delivery.'
    },
    pre: [{ t: 'Playing as Lucia. Chapter 3. PowerPyx got the call after two Lucia story jobs.', sp: 1 }],
    start: { do: "Drive to Andy's house in Belville.", cue: 'Andy gives you a welcome kit and a package.' },
    steps: [
      { t: 'Delivery 1: grab the welcome kit from the kitchen counter (it holds a cap and a vape stick). Drive to Waning Sands, enter the backyard and put the package on the table.' },
      { t: 'Andy calls you back. First take a photo of her with your phone.' },
      { t: 'Delivery 2: take the package to the market stall in north Vice City and set it on the table.' },
      { t: "Delivery 3: grab the package from Andy's garage (a collectible magazine sits next to it). Take it to a house in Ambrosia and knock on the front door.", dec: { q: 'A man pretends to own the house and asks for the package.', o: [{ l: 'Give it to him', c: 'He runs off with it. Chase and push him to get it back.' }, { l: 'Refuse', c: 'He walks away. PowerPyx calls this easier.' }] } },
      { t: 'The real homeowner opens the garage. Put the package in the garage.' }
    ],
    wont: [{ t: 'Call came to Jason? Switch to Lucia. Only Lucia receives it.', tag: 'documented' }],
    fin: { know: 'Package left in the garage at Ambrosia.', get: 'A welcome kit with a "Pure Manifestick" and Cellerica Cap.', next: 'Andy calls for the initiation fee.' },
    st: 'complete', miss: [], pp: 'gta-6-climbing-the-cellerichain-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-andy-fee', n: 'Pay the Cellerica Fee', alt: ['Cellerica initiation fee'], ct: 'ch-andy', pt: 2, of: 5,
    rg: 'any', pl: [], ch: '3', who: 'Lucia only',
    blurb: 'Pay a fee from your phone.', kw: 'buckme app pay $5000 initiation',
    go: { lead: 'Phone call from Andy as Lucia. Find the task under Map, Story.', spot: 'Anywhere. No location.', dir: 'Open your phone.' },
    pre: [{ t: 'Finished "Climbing the Cellerichain". Wait for Andy to call.' }],
    start: { do: 'Open the BuckMe app.', cue: 'A payment request is waiting.' },
    steps: [{ t: 'Open BuckMe and pay the $5,000 fee to Andy.' }],
    wont: [{ t: 'Call missing? Play as Lucia and wait. Look under Map, Story.', tag: 'documented' }],
    fin: { know: 'Payment sent.', get: 'Costs $5,000.', next: 'Wait for the next initiation text.' },
    st: 'complete', miss: [], pp: 'gta-6-pay-the-cellerica-fee-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-andy-peach', n: 'Peach! (Join the Cellerica Initiation)', alt: ['Cellerica initiation'], ct: 'ch-andy', pt: 3, of: 5,
    rg: 'leonard', pl: ['pl-belville'], ch: '3', who: 'Lucia only',
    blurb: 'An initiation at the Cellerica campus.', kw: 'campus bench changing room vape sofa mansion cecilia',
    go: { lead: 'Text from Andy once she is ready.', spot: 'Cellerica campus in Belville, Leonard County.', dir: 'Interact with the bench at the start marker.' },
    pre: [{ t: 'Paid the fee.' }],
    start: { do: 'Interact with the bench.', cue: 'Andy appears.' },
    steps: [
      { t: 'Follow Andy around the compound.' },
      { t: 'In the yoga room take the white side door to the changing room and interact with the box of clothes.' },
      { t: 'The initiation runs by itself. You may use the vape sticks or defuse the situation. PowerPyx says it makes no difference to progress.' },
      { t: 'Drive to Cecilia\'s mansion, enter, and sit on the sofa.' },
      { t: 'Return to Andy.' }
    ],
    wont: [{ t: 'Needs a text first. Play on.', tag: 'documented' }],
    fin: { know: 'You return to Andy.', get: 'Lucia becomes a Cellerica member. No cash.', next: 'Cecilia reaches out later.' },
    st: 'partial', miss: ['Mansion and sofa steps follow the objective list'], pp: 'gta-6-peach-join-the-cellerica-initiation-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-andy-label', n: 'Read the Label (Retrieve the Cellerica Van)', alt: ['Cellerica van'], ct: 'ch-andy', pt: 4, of: 5,
    rg: 'vice', pl: ['pl-belville'], ch: '3', who: 'Lucia only',
    blurb: 'Pick up a stolen van and drop it at a warehouse.', kw: 'van junkies warehouse yellow parking spot belville',
    go: { lead: 'Cecilia reaches out after a while. Marks the job in north Vice City.', spot: 'North Vice City, then a warehouse in Belville.', dir: 'Follow the marker.' },
    pre: [{ t: 'Finished the initiation.' }],
    start: { do: 'Go to the marker.', cue: 'A van and two junkies.' },
    steps: [{ t: 'Knock out the two junkies and get in the van.' }, { t: 'Drive to the warehouse in Belville and park in the yellow spot.' }],
    wont: [{ t: 'Takes a while to trigger. Play on as Lucia.', tag: 'documented' }],
    fin: { know: 'Van is parked.', get: '$1,800 from Cecilia.', next: 'Andy\'s final job arrives later.' },
    st: 'complete', miss: [], pp: 'gta-6-read-the-label-retrieve-the-cellerica-van-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-andy-puff', n: 'Puff Puff Pass (Meet at the Warehouse)', alt: ['Road to Rehabilitation'], ct: 'ch-andy', pt: 5, of: 5,
    rg: 'leonard', pl: ['pl-belville'], ch: '3', who: 'Lucia only',
    blurb: "The final Cellerica job.", kw: 'warehouse mansion cecilia felix trophy',
    go: { lead: 'Cecilia reaches out after a long wait.', spot: 'A warehouse in Belville. Cecilia\'s mansion is also in Leonard County.', dir: 'Go to the warehouse.' },
    pre: [{ t: 'Finished "Read the Label". Playing as Lucia.' }],
    start: { do: 'Meet Felix at the warehouse.', cue: 'You walk through the warehouse with him.' },
    steps: [
      { t: 'Follow Felix through the warehouse.' },
      { t: 'Enter the room upstairs.' },
      { t: 'Fight your way out of the warehouse, defending Andy.' },
      { t: 'Take a vehicle outside and drive to Cecilia\'s mansion.' },
      { t: 'In the lobby, take the right door, go upstairs, and enter the door at the end of the hallway.' }
    ],
    wont: [{ t: 'Takes a long time. Play on as Lucia.', tag: 'documented' }],
    fin: { know: 'You meet Cecilia.', get: '$10,000 and the "Road to Rehabilitation" trophy/achievement.', next: 'Ends the questline.', out: [{ l: 'What is going on', c: 'The warehouse makes the vape sticks. The ingredient is secretly crack. Cecilia is a user herself.' }] },
    st: 'partial', miss: ['Fight and escape details'], pp: 'gta-6-puff-puff-pass-meet-at-the-warehouse-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yasmani-jewelry', n: "Yasmani's Jewelry Jobs", alt: ['Snap Gun', 'Casa de Empeno', 'Richardson Jewelry', 'Donovan Banks'], ct: 'ch-yasmani', pt: 1, of: 7,
    rg: 'vice', pl: ['pl-little-cuba', 'pl-ocean-beach'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Three robberies for specific items stored in safes.',
    kw: 'robbery jewelry store bank safe pawn snap gun alarm police fence',
    go: { lead: 'Phone call from Yasmani after a Chapter 3 story job.', spot: 'Banks and jewellery stores in Vice City and Ocean Beach.', dir: 'Follow each marker.' },
    pre: [{ t: 'Chapter 3 story progress: the job "Boobie Time" unlocks it.', sp: 1 }],
    start: { do: 'Take his call, then go to a marked store.', cue: 'Three stores are marked.' },
    steps: [
      { t: 'Hit Casa de Empeno first. It is the smallest, with no back door for the Snap Gun. Target: a buffalo skull chain in a safe.' },
      { t: 'Hit Richardson Jewelry.' },
      { t: 'Hit Donovan Banks & Co.' },
      { t: 'Deliver the jewelry to Yasmani after the first hit. He gives you the Snap Gun, which opens doors without an alarm so police take longer.' }
    ],
    wont: [], fin: { know: 'Items delivered.', get: 'Snap Gun, garage pickups from Yasmani, and $20,000 from the objective items, plus whatever else you steal.', next: 'Yasmani offers paid robbery tips.' },
    st: 'partial', miss: ['Where the other two items sit in each store'], pp: 'gta-6-yasmanis-jewelry-jobs-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yasmani-atm', n: "Yasmani's ATM Jobs", alt: ['ATM winch jobs', 'Megamart ATM', 'Xero Gas ATM'], ct: 'ch-yasmani', pt: 2, of: 7,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Rip ATMs out with a winch. They are only full for one day.',
    kw: 'atm winch tow truck megamart casino xero gas marked bills missable',
    go: { lead: 'Phone call. Yasmani gives the first tip free and marks three ATMs.', spot: 'ATMs at the Megamart, a casino and a Xero Gas.', dir: 'Follow the markers.' },
    pre: [{ t: 'Finished the jewellery jobs and the story job "Credit Check".', sp: 1 }, { t: 'Missable: the ATMs are only full for 1 in-game day. It does not lock out later jobs.' }],
    start: { do: 'Go to a marked ATM with a winch vehicle.', cue: 'Instructions to rip it out.' },
    steps: [
      { t: 'Get a truck with a winch: steal a tow truck or customise a truck\'s rear bumper.' },
      { t: 'Hook the ATM, drive to drag it until it breaks open, then take the marked bills.' },
      { t: 'Unhook the ATM with D-pad Right.' },
      { t: 'Hit the casino and Xero Gas ATMs the same way.' }
    ],
    wont: [{ t: 'ATMs refill after a day. Skip it and pay Yasmani for the next tip if you missed them.', tag: 'documented' }],
    fin: { know: 'All three ATMs robbed.', get: 'Around $30,000 to $40,000 for all three.', next: 'Payday loan tips.' },
    st: 'partial', miss: ['How to customise a truck for the winch'], pp: 'gta-6-yasmanis-atm-jobs-walkthrough', tr: ['tr-atm-winch'], delay: 1
  });

  g({
    id: 'sm-yasmani-payday', n: "Yasmani's Payday Loan Jobs", alt: ['Payday loan robbery'], ct: 'ch-yasmani', pt: 3, of: 7,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Pay for a tip and rob two payday-loan stores.', kw: 'payday loan store safe tip $1000',
    go: { lead: 'Pay Yasmani $1,000 for a tip after ATMs.', spot: 'Two payday-loan stores marked by Yasmani.', dir: 'Follow the markers.' },
    pre: [{ t: 'Finished the jewellery jobs and "Credit Check". ATM jobs can be skipped.' }],
    start: { do: 'Ask Yasmani for a tip and pay $1,000.', cue: 'Two stores are marked.' },
    steps: [{ t: 'Check for security inside. Use the back door with the Snap Gun if there is one.' }, { t: 'Break into the safe. The first ones are small.' }],
    wont: [], fin: { know: 'Both stores robbed.', get: 'About $12,000 per safe.', next: 'More tips.' },
    st: 'partial', miss: ['Which stores and how the safe puzzle works'], pp: 'gta-6-yasmanis-payday-loan-jobs-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yasmani-blammer', n: 'Steal the Gold Blammer', alt: ['Rockridge necklace'], ct: 'ch-yasmani', pt: 4, of: 7,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '3', who: 'Jason or Lucia',
    blurb: 'Find a specific necklace in one of four stores. Skippable.', kw: 'necklace rockridge stores sell',
    go: { lead: 'Ask Yasmani for more tips after a payday loan job. He may mention it.', spot: 'Four businesses in Rockridge.', dir: 'Check each one.' },
    pre: [{ t: 'Done the payday loan jobs at least once.' }],
    start: { do: 'Ask Yasmani for tips.', cue: 'He names the necklace.' },
    steps: [{ t: 'Check the 4 stores for the Gold Blammer.' }, { t: 'Steal the necklace.' }, { t: 'Sell it.' }],
    wont: [{ t: 'May skip straight to the last job if you complete "That\'s Where the Money Is…" first. Not a progress blocker.', tag: 'documented' }],
    fin: { know: 'Necklace sold.', get: '$15,000.', next: 'Bank jobs.' },
    st: 'partial', miss: ['Which store holds it'], pp: 'gta-6-yasmani-steal-the-gold-blammer-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yasmani-bank', n: "Yasmani's Bank Jobs", alt: ['Small bank robbery'], ct: 'ch-yasmani', pt: 5, of: 7,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Pay for tips on small banks with marked bills.', kw: 'bank safe code dye pack jammer',
    go: { lead: 'Yasmani tells you about small-bank tips in Chapter 4.', spot: 'Small banks across Vice City.', dir: 'Follow his markers.' },
    pre: [{ t: 'Chapter 4. Pay Yasmani for a tip.' }],
    start: { do: 'Pay for the tip.', cue: 'He gives you a safe code.' },
    steps: [{ t: 'Pay him for a tip and rob the small banks.' }],
    wont: [{ t: 'May skip if you finish "That\'s Where the Money Is…" first.', tag: 'documented' }],
    fin: { know: 'Safes emptied.', get: 'About $20,000 per safe.', next: 'The Security Van tip.' },
    st: 'stub', miss: ['Steps', 'Bank locations'], pp: 'gta-6-yasmanis-bank-jobs-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-yasmani-money', n: "That's Where the Money Is… (Wait at the Cafe)", alt: ['Cafe Orquidea', 'A Classic Blitz Play'], ct: 'ch-yasmani', pt: 6, of: 7,
    rg: 'vice', pl: ['pl-ocean-beach'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Tail a security van from a cafe to a bank vault.', kw: 'cafe orquidea van tail bank vault disguise explosives marked bills trophy',
    go: { lead: 'Yasmani contacts you after a Chapter 4 story job.', spot: 'Cafe Orquidea, Ocean Beach.', dir: 'Sit at the window seats inside.' },
    pre: [{ t: 'Chapter 4 story progress: the job "VCIA Takedown".', sp: 1 }],
    start: { do: 'Sit at the window seats in the cafe.', cue: 'The van drives by.' },
    steps: [
      { t: 'When the van passes, tail it at a distance.' },
      { t: 'Park near the bank and follow the guard inside.' },
      { t: 'Put on a disguise, pull your gun, and plant explosives on the doorway at the back to open it. Deal with the guards.' },
      { t: 'Take the marked bills. Hold D-pad Right and press B to hand a bag to your partner, or switch to them.' },
      { t: 'Escape the cops.' }
    ],
    wont: [], fin: { know: 'You escape the cops.', get: 'About $80,000 if you take all marked bills. Yasmani sells security-van tips. "A Classic Blitz Play" trophy if not already earned.', next: 'Security van tips.' },
    st: 'partial', miss: ['Escape route'], pp: 'gta-6-thats-where-the-money-is-wait-at-the-cafe-walkthrough', tr: ['tr-hand-bag'], delay: 0
  });

  g({
    id: 'sm-yasmani-van', n: 'Tail the Security Van', alt: ['Yasmani security van tip'], ct: 'ch-yasmani', pt: 7, of: 7,
    rg: 'vice', pl: ['pl-little-cuba'], ch: '4', who: 'Jason or Lucia',
    blurb: 'Repeatable bank-vault job. Pay Yasmani $10,000 for each tip.', kw: 'security van tip vault bank',
    go: { lead: 'Pay Yasmani $10,000 for a tip.', spot: 'A marked security van.', dir: 'Follow the marker.' },
    pre: [{ t: 'Finished "That\'s Where the Money Is…". Pay $10,000.' }],
    start: { do: 'Buy the tip and find the van.', cue: 'Van marked.' },
    steps: [
      { t: 'Follow the van from a distance. If you get too close you spook the driver and it won\'t stop at the bank.' },
      { t: 'When the guard goes in, enter yourself to rob the vault.' },
      { t: 'Open the keypad door, avoid guards, and take the marked bills on the cart. You can also rob the back-room safe.' },
      { t: 'Escape the cops.' }
    ],
    wont: [], fin: { know: 'You escape.', get: 'Typically about $100,000.', next: 'Pay for more tips.' },
    st: 'partial', miss: ['Guard positions'], pp: 'gta-6-yasmani-tail-the-security-van-walkthrough', tr: ['tr-hand-bag'], delay: 0
  });
})();
