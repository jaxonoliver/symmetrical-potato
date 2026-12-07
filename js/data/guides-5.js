/* Side-mission guides, batch 5: Pilot Pete, Dr. Merle, Freddie, Dodos Rising, Scarlet, Shayna. See guides-1.js for field notes. */
window.LF = window.LF || {};
LF.guides = LF.guides || [];
(function () {
  const g = (o) => LF.guides.push(o);

  g({
    id: 'sm-pete-torch', n: "The Last Mile: Passing the Torch (Recover Pete's Plane)", alt: ['Pilot Pete first mission', "Pete's KZ-59", 'Pete hangar safe'], ct: 'ch-pete', pt: 1, of: 4,
    rg: 'leonard', pl: ['pl-sundown-airfield'], ch: '4', who: 'Jason only',
    blurb: "A pilot hands you his plane and his package drops.", kw: 'plane hangar safe code stash package drop airfield cocaine unique weapon',
    go: { lead: 'Phone call from Pilot Pete early in Chapter 4.', spot: 'Sundown Private Airfield, Leonard County.', dir: 'Go to the marked airfield.' },
    pre: [{ t: 'Chapter 4 story progress: shortly after the pool-day job.', sp: 1 }, { t: 'Playing as Jason.' }],
    start: { do: 'Go to the hangar.', cue: 'Objective: search the hangar for Pete\'s stash.' },
    steps: [
      { t: 'Enter the hangar backroom through the red door.' },
      { t: 'Pick up the collectible weapon on the table, "Pete\'s KZ-59 Assault Rifle".' },
      { t: 'Open the safe with code 3718 and loot it. (PowerPyx gives this code. I could not check it in game.)' },
      { t: 'Get in the plane.' },
      { t: 'Fly over the three marked drop sites and press A (PS: X) to drop each package.' },
      { t: 'Land at the airstrip south of Port Gellhorn and park near the hangar.' }
    ],
    wont: [{ t: 'Call only comes to Jason.', tag: 'documented' }],
    fin: { know: 'You park the plane and exit.', get: '$12,000 and Pete\'s KZ-59.', next: 'Pete texts roughly half a day later with deliveries.' },
    st: 'partial', miss: ['The three drop-off locations are on the page but I did not capture them'], pp: 'gta-6-the-last-mile-passing-the-torch-recover-petes-plane-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-pete-backseat', n: 'The Last Mile: Backseat Pilot (Deliver Packages)', alt: ['Pilot Pete delivery 1', 'Wild Hog Airfield'], ct: 'ch-pete', pt: 2, of: 4,
    rg: 'kelly', pl: ['pl-wild-hog-airfield'], ch: '4', who: 'Jason only',
    blurb: 'A timed seaplane delivery with seven drops.', kw: 'seaplane time limit 7 deliveries red circle wanted level hangar',
    go: { lead: "Text from Pete about half a day after the first mission.", spot: 'Wild Hog Airfield, Kelly County. PowerPyx also says to return to the Gellhorn airfield to pick up the plane.', dir: 'Go to the airfield.' },
    pre: [{ t: 'Finished "Passing the Torch".' }],
    start: { do: 'Go to the airfield.', cue: 'The plane and a 2-hour limit.' },
    steps: [
      { t: 'You have a 2 hour in-game limit for 7 deliveries.' },
      { t: 'Avoid the big red circles. They give a wanted level.' },
      { t: 'Fly to the supplier and land the seaplane in the water near him.' },
      { t: 'Fly over all 7 delivery points and drop the packages.' },
      { t: 'Fly back to the hangar where you picked up the plane.' }
    ],
    wont: [], fin: { know: 'You land at the hangar.', get: '$20,000 if you deliver all in time.', next: 'Two more jobs, marked together.' },
    st: 'complete', miss: [], pp: 'gta-6-the-last-mile-backseat-pilot-deliver-packages-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-pete-deliveries', n: "Pete's Deliveries (Southpoint Airfield and Avery Allen & Co.)", alt: ['Pete deliveries 2 and 3', 'Southport Airfield'], ct: 'ch-pete', pt: 3, of: 4,
    rg: 'mariana', pl: ['pl-southpoint-airfield'], ch: '4', who: 'Jason only',
    blurb: 'Two more timed delivery flights. Do them in either order.', kw: 'avery allen seaplane 7 packages deadline 20:00 14:00 southpoint airfield',
    go: { lead: 'Phone call from Pete after the previous delivery. Both missions are marked at the same time.', spot: 'Southpoint Airfield in Mariana County and Avery Allen & Co. airstrip in Kelly County.', dir: 'Pick either.' },
    pre: [{ t: 'Finished "Backseat Pilot". Wait for Pete\'s call.' }],
    start: { do: 'Go to either airfield.', cue: 'A supplier and a plane.' },
    steps: [
      { t: 'Southpoint: fly to the supplier and land on the field. There is a gunfight. Grab the bag fast, whether or not you win. Deliver all 7 packages by 20:00 (about 2 hours).' },
      { t: 'Avery Allen & Co.: go to the airstrip in Kelly County. Land the seaplane in the water near the supplier. Deliver all 7 by 14:00.' }
    ],
    wont: [], fin: { know: 'Delivered all packages.', get: '$20,000 per mission if you meet the time.', next: 'The final delivery arrives a couple of days later.' },
    st: 'complete', miss: [], pp: 'gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-pete-final', n: 'Deliver Packages (final)', alt: ["Pilot Pete's last delivery"], ct: 'ch-pete', pt: 4, of: 4,
    rg: 'leonard', pl: ['pl-sundown-airfield'], ch: '4', who: 'Jason only',
    blurb: "Pete's last delivery flight.", kw: 'final delivery leonard county 08:00',
    go: { lead: 'Phone message from Pete a couple of days after the last two.', spot: 'Leonard County.', dir: 'Follow the marker.' },
    pre: [{ t: 'Finished both previous deliveries.' }],
    start: { do: 'Go to the supplier.', cue: 'Land in the field near him.' },
    steps: [{ t: 'Fly to the supplier and land.' }, { t: 'Deliver all 7 packages before 08:00 (about 2 hours).' }],
    wont: [], fin: { know: 'Delivered all packages.', get: 'About $20,000 per PowerPyx\'s earlier pages. Counts toward Strangers & Freaks.', next: 'Ends the chain.' },
    st: 'partial', miss: ['This guide is a short note on the shared PowerPyx page. The reward is not restated for this part.'], pp: 'gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-merle-flush', n: 'The Final Flush (Meet at Frank\'s Waffles)', alt: ['No Flusher', 'No Flushers', 'No Flusher poster', 'Dr. Merle'], ct: 'ch-merle', pt: 1, of: 1,
    rg: 'vice', pl: ['pl-tequesta', 'pl-watson-bay'], ch: 'Any', who: 'Jason or Lucia, solo',
    blurb: 'Scan a No Flusher poster, text back, then meet a stranger at a waffle house.', kw: 'poster scan waink text truth van facility tracker stamina bathroom',
    go: { lead: 'Phone scan, then text. Scan a No Flusher poster with your phone. Someone texts you. Reply "TRUTH" and the mission is marked.', spot: "Frank's Waffles in Tequesta, Vice City.", dir: 'Posters usually hang near bathrooms. One is in the campground on the east side of Watson Bay.' },
    pre: [{ t: 'Any chapter. Go alone.' }, { t: 'Scan a No Flusher poster.' }],
    start: { do: 'Scan a poster, reply TRUTH, drive to Frank\'s Waffles.', cue: 'The meeting is marked.' },
    steps: [
      { t: 'After the scene, go outside with Dr. Merle and drive his van.' },
      { t: 'Follow his spoken directions. There is no objective. You head south first.' },
      { t: 'Park along the coast near the facility.' },
      { t: 'Enter the facility with him and find the tracker.' },
      { t: 'If a worker asks what you are doing, aim at them and press A to defuse (PS: X).' },
      { t: 'Search for a way down with Merle.' }
    ],
    wont: [{ t: 'No text after scanning? Check your phone messages and reply "TRUTH".', tag: 'documented' }],
    fin: { know: 'Not captured.', get: 'A permanent Stamina increase. Counts toward Strangers & Freaks.', next: 'None.' },
    st: 'partial', miss: ['Directions in the van', 'Ending'], pp: 'gta-6-the-final-flush-meet-at-franks-waffles-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-freddie-defenses', n: "Retest Freddie's Defenses", alt: ['Freddie bunker', 'Doomsday prepper', 'Hurricane unlock'], ct: 'ch-freddie', pt: 1, of: 1,
    rg: 'leonard', pl: ['pl-north-leonard'], ch: 'Any', who: 'Jason or Lucia',
    blurb: 'Break into a prepper\'s compound twice, the second time against upgraded defences.', kw: 'bunker compound loader container staircase mines drones doomsday prepper lake leonida',
    go: { lead: 'Chance encounter. No marker. Break in once on your own and he sets the challenge.', spot: 'North side of Lake Leonida, Leonard County.', dir: 'Head to the east side of the compound for shipping containers and a loader.' },
    pre: [{ t: 'Break into the compound at least once.' }],
    start: { do: 'Break in.', cue: 'Freddie later issues a retest.' },
    steps: [
      { t: 'Get in the loader on the east side and push the single container out of the way to reveal a staircase.' },
      { t: 'Take the tunnel into the compound.' },
      { t: 'Avoid the proximity mines. They show a red light and beep. Walk around them or shoot them.' },
      { t: 'Near the bunker two explosive drones launch. On the retest you face groups of 2, then 3.' }
    ],
    wont: [], fin: { know: 'You get inside and Freddie follows.', get: '$10,000. Counts toward Strangers & Freaks. The community wiki says it also unlocks hurricanes (HeistAtlas, Forbes).', next: 'None.' },
    st: 'partial', miss: ['The rest of the retest after the drones'], pp: 'gta-6-retest-freddies-defenses-walkthrough', tr: [], delay: 0
  });

  g({
    id: 'sm-dodos-chimp', n: 'Bring Out the Chimp (Help Save the Chimps)', alt: ['Dodos Rising chimp sanctuary', 'Noah'], ct: 'ch-dodos', pt: 1, of: 4,
    rg: 'vice', pl: ['pl-southside'], ch: 'Any', who: 'Jason or Lucia, solo',
    blurb: 'Sneak into a chimp sanctuary with a protest group.', kw: 'protesters sanctuary forklift cage photographs guards river boat noah monkeys',
    go: { lead: 'Chance encounter. Talk to the protest group on the road south of the airport (VCIA), agree to give your details, and Noah contacts you within a day.', spot: 'Northwest corner of Southside, near the river.', dir: 'Go to the marker alone.' },
    pre: [{ t: 'Give your details to the protesters.' }],
    start: { do: 'Go to the marker near the river.', cue: 'A boat ride, then Noah leads you in.' },
    steps: [
      { t: 'Follow Noah into the sanctuary.' },
      { t: 'Knock out the marked guard with a grab (RT) for a Professional bonus.' },
      { t: 'Photograph the monkeys with your phone until Noah moves on.' },
      { t: 'Melee the next guards who spot you and photograph the chimps.' },
      { t: 'Help Noah knock out two more guards.' },
      { t: 'Get into the forklift, push the forks under the chimp cage, and raise them to lift it.' },
      { t: 'Follow Noah back to the boat. Try not to run over knocked-out guards.' }
    ],
    wont: [{ t: 'Check you gave your details to the protesters first.', tag: 'documented' }],
    fin: { know: 'You reach the boat.', get: 'No reward.', next: 'Rosebud contacts you for the orca job.' },
    st: 'complete', miss: [], pp: 'gta-6-bring-out-the-chimp-help-save-the-chimps-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-dodos-orca', n: 'Sisters of the Sea (Help Free the Orca)', alt: ['Dodos Rising orca', 'Vice City Oceanarium', 'Rosebud'], ct: 'ch-dodos', pt: 2, of: 4,
    rg: 'vice', pl: ['pl-catalan-key'], ch: 'Any', who: 'Jason or Lucia, solo',
    blurb: 'A night break-in at an oceanarium.', kw: 'orca manatee crystal tank truck oceanarium night cleanse',
    go: { lead: 'Chance encounter, then call. Talk to the protesters outside the Vice City Oceanarium, agree to give your details, and Rosebud contacts you within a day.', spot: 'South of the Oceanarium buildings on Catalan Key.', dir: 'Go to the marker alone.' },
    pre: [{ t: 'Give your details to the protesters.' }],
    start: { do: 'Go to the marker.', cue: 'You wait for nighttime.' },
    steps: [
      { t: 'Follow Rosebud into the Oceanarium after dark.' },
      { t: 'Melee the guards who spot you. Crouch through the bushes where she directs.' },
      { t: 'Rosebud asks you to dive into the tank for her crystal. It is straight down from where you enter on the floor. Click both sticks for Focus to highlight it.' },
      { t: 'Follow Rosebud, steal the truck, and drive the orca to the drop-off.' }
    ],
    wont: [], fin: { know: 'You reach the drop-off.', get: 'No reward.', next: 'Tyler contacts you.' },
    st: 'partial', miss: ['Truck and drop-off details'], pp: 'gta-6-sisters-of-the-sea-help-free-the-orca-walkthrough', tr: ['tr-focus-highlight'], delay: 1
  });

  g({
    id: 'sm-dodos-fracking', n: 'Twin Flames (Shut Down the Fracking Site)', alt: ['Dodos Rising fracking', 'Tyler'], ct: 'ch-dodos', pt: 3, of: 4,
    rg: 'mariana', pl: ['pl-watson-bay'], ch: 'Any', who: 'Lucia',
    blurb: 'Sabotage a fracking site.', kw: 'fracking alarm valve drill tower portapotties',
    go: { lead: 'Message from Tyler after the first two jobs.', spot: 'Watson Bay. The site is southeast of the bay.', dir: 'Meet Tyler as Lucia.' },
    pre: [{ t: 'Finished the chimp and orca jobs.' }],
    start: { do: 'Meet Tyler.', cue: 'A truck ride.' },
    steps: [
      { t: 'Ride the truck to the site and talk to the guard at the gate.' },
      { t: 'Set off the fire alarm using the button on the side of the red building.' },
      { t: 'Follow Tyler to the centre.' },
      { t: 'Follow the black pipe with the red stripe to the single valve and turn it by rotating the left stick.' },
      { t: 'Climb the tower to retract the drill, return to Tyler, and escape.' }
    ],
    wont: [], fin: { know: 'You escape.', get: 'No reward.', next: 'The Dodo job.' },
    st: 'partial', miss: ['Escape details'], pp: 'gta-6-twin-flames-shut-down-the-fracking-site-walkthrough', tr: [], delay: 1
  });

  g({
    id: 'sm-dodos-dodo', n: 'Dodo, Rise! (Meet with the Dodos Contact)', alt: ['Dodo Rise', 'Dodos Rising finale', 'Emerald Springs'], ct: 'ch-dodos', pt: 4, of: 4,
    rg: 'kelly', pl: ['pl-emerald-springs'], ch: 'Any', who: 'Lucia',
    blurb: 'Steal an egg from a park and carry the result to a watchtower.', kw: 'egg dodo sprunk fruit market vet watchtower mutandis agents emerald springs',
    go: { lead: 'Message from the Dodos leader after "Twin Flames".', spot: 'Emerald Springs park, Kelly County.', dir: 'Follow the green arrows on the ground to the island in the middle.' },
    pre: [{ t: 'Finished "Twin Flames".' }],
    start: { do: 'Enter the park.', cue: 'No clear objective. Follow the arrows.' },
    steps: [
      { t: 'Reach the island in the centre. Knock out the guards, then enter the glass building. Melee the door a few times to break it open after you take the egg.' },
      { t: 'Take a propeller boat through the swamp to Jeff\'s trailer.' },
      { t: 'Head toward the watchtower. Stop at the fruit market. The dodo only wants a Sprunk, from the machine.' },
      { t: 'A biker steals the dodo. Shoot him and pick up the bag.' },
      { t: 'Drive to the vet in Capri. Mash the melee button to fight off an attacker.' },
      { t: 'Shoot the Mutandis agents, steal a car, drive to the watchtower, and hold off more agents in the visitor centre lot.' },
      { t: 'Climb to the top and hand over the dodo.' }
    ],
    wont: [], fin: { know: 'The dodo is handed over.', get: '$5,000.', next: 'Ends the chain.' },
    st: 'complete', miss: [], pp: 'gta-6-dodo-rise-meet-with-the-dodos-contact-walkthrough', tr: [], delay: 1, fun: 1
  });

  g({
    id: 'sm-scarlet-sun', n: 'Scarlet Sun (Return to Scarlet)', alt: ['Scarlet aura reading', 'Spirit medium'], ct: 'ch-scarlet', pt: 1, of: 1,
    rg: 'lummox', pl: ['pl-grayson'], ch: 'Any', who: 'Jason or Lucia',
    blurb: 'A spirit medium offers an aura reading and a second sitting.', kw: 'spirit medium aura reading chair tip jar grayson',
    go: { lead: 'Chance encounter. Visit Scarlet once and agree to a reading. A few in-game days later she sends results and suggests a second reading.', spot: 'The main road in Grayson, Lummox County.', dir: 'Look for her on the main road.' },
    pre: [{ t: 'Meet Scarlet and take a first reading.' }],
    start: { do: 'Return after her message.', cue: 'She asks you to sit on a chair.' },
    steps: [{ t: 'Agree to the second reading.' }, { t: 'Sit in the chair. She leaves after the reading.' }, { t: 'Optional: steal $30 from her tip jar.' }],
    wont: [], fin: { know: 'She leaves after the reading.', get: 'No reward. $30 in the tip jar if you take it.', next: 'None.' },
    st: 'complete', miss: [], pp: 'gta-6-scarlet-sun-return-to-scarlet-walkthrough', tr: [], delay: 1, fun: 1
  });

  g({
    id: 'sm-shayna-call', n: 'This is a Free Call From… (Pick up Shayna)', alt: ['Shayna prison pickup', 'Raph house'], ct: 'ch-shayna', pt: 1, of: 1,
    rg: 'vicedale', pl: ['pl-hamlet', 'pl-southside'], ch: '4', who: 'Lucia only',
    blurb: "A friend from prison needs a ride. Limited time.", kw: 'prison release ride boyfriend house split bag loot gang talk down',
    go: { lead: 'Text. Early in Chapter 4, driving through or near Hamlet as Lucia brings a message from Shayna.', spot: 'Hamlet (Vice-Dale County). Pick her up at the prison, then drive to her boyfriend\'s house in Southside.', dir: 'Drive near Hamlet as Lucia.' },
    pre: [{ t: 'Chapter 4 story progress: after the job "Lawyer Up".', sp: 1 }, { t: 'Playing as Lucia. Time-limited and missable.' }],
    start: { do: 'Go to the prison.', cue: 'You pick Shayna up.' },
    steps: [
      { t: 'Pick Shayna up and drive her to her boyfriend\'s house in Southside.' },
      { t: 'Follow her inside. You can loot about $1,500 of items from the kitchen table and bedroom while she argues.', dec: { q: 'Shayna pulls a gun on Raph.', o: [{ l: 'Tell her to shoot', c: 'Not detailed in the pages I read.' }, { l: 'Talk her down', c: 'PowerPyx calls this the better option first.' }] } },
      { t: 'Gang members arrive and shoot Raph. You can talk them down too and they leave some drugs.' },
      { t: 'Split the bag with Shayna.' }
    ],
    wont: [{ t: 'Limited time. Do it soon after the message. Don\'t sleep through it.', tag: 'documented' }],
    fin: { know: 'Not captured.', get: 'Up to about $6,500 in fence-able items if you kill the gang and take everything.', next: 'None.' },
    st: 'partial', miss: ['Ending and exact rewards by choice'], pp: 'gta-6-this-is-a-free-call-from-pick-up-shayna-walkthrough', tr: [], delay: 0
  });
})();
