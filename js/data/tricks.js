/* Tricks, tips, glitches and how-tos.
   type: glitch | trick | control | alt-solution | how-to
   label: 'Confirmed on this version' | 'Player-reported' | 'Conflicting reports' | 'Patched' | 'Source-documented'
   plat: platforms the source names. xbox: 'confirmed' | 'not-stated' | 'no'.
   ver: { last:{v,date,note}|null, patched:{v,date}|null }  (null last = unknown version; shown as "Unknown")
   fx: effects on saves / achievements / progress, shown BEFORE the steps.
   src: [{l,u,ts,note}]   ts is a video timestamp. I only fill it when a source states one. */
window.LF = window.LF || {};
LF.tricks = [];
(function () {
  const t = (o) => LF.tricks.push(o);
  const WIKI_G = 'https://gta6communitywiki.com/glitches/glitches-list';
  const PP = (slug) => 'https://www.powerpyx.com/' + slug + '/';

  t({
    id: 'gl-xbox-quick-resume', n: 'Xbox Quick Resume frame-rate unlock', type: 'glitch', fun: 1,
    what: 'Lifted the 30 fps cap on Xbox Series X by resuming the game from Quick Resume with a particular display setup. Game speed rose with frame rate.',
    why: 'Smoother motion for some players. The side effect was that movement and vehicles sped up to about 2x near 60 fps, so most reports call it unusable.',
    where: 'Xbox Series X. Needs a 120 Hz display.', needs: 'Series X, 120 Hz display, GTA VI on version 01.002.001.',
    plat: ['xbox'], xbox: 'confirmed', xboxNote: 'Series X only. Series S not reported.', mode: 'Story / open world (GTA VI launched with no online mode)',
    fx: ['No effect on saves or achievements was reported in the sources I read. That is "not stated", not "confirmed safe".', 'Frame rate was unstable: mostly about 40 fps (RockstarINTEL), roughly 45 to 100 fps with drops in busy places (GamerPapers). Cutscenes stayed at normal speed.'],
    xbox_ctrl: ['Set the Xbox video output to 60 Hz.', 'Start GTA VI. Wait for the six stars in the intro.', 'Switch the output back to 120 Hz.', 'Start another game from the Guide without quitting GTA VI.', 'Switch back to GTA VI.'],
    steps: [],
    success: 'The frame rate rises above 30 and the game plays faster.', undo: 'Not documented. Quitting the game fully is the obvious reset, but no source says so.',
    label: 'Patched', ver: { last: { v: '01.002.001', date: '2026-11-22', note: 'Reported Nov 21 to 22, 2026 on this version. Tested version per PlanetGTA6.' }, patched: { v: '01.003.000', date: '2026-11-30' } },
    src: [
      { l: 'PlanetGTA6: Xbox 60 FPS glitch patched (updated Dec 7, 2026)', u: 'https://www.planetgta6.com/en/news/gta-6-xbox-series-x-smoother-than-ps5-30-fps/', note: 'Describes the steps and credits Reddit user u/Meowwie64 on r/GTA6unmoderated as the original. I did not find that post\'s link.' },
      { l: 'Yahoo Tech (via The Verge): first big patch', u: 'https://tech.yahoo.com/gaming/articles/gta-vi-first-big-patch-231529435.html', note: 'Quotes Rockstar: "fixed an issue that resulted in incorrect framerate on Xbox Series X and S consoles after resuming the game."' },
      { l: 'The Financial: Nov 30 patch notes', u: 'https://finchannel.com/gta-6-patch-notes-add-xbox-resume-fix-and-wider-story-corrections/143486/entertainment/2026/11/', note: 'Title Update 930.087.001. Rockstar announced no new performance mode.' }
    ],
    attach: [], tags: 'xbox quick resume 60fps 120hz framerate frame rate speed cap patched'
  });

  t({
    id: 'gl-first-person-phone', n: 'First-person camera via the phone (vehicle)', type: 'glitch', fun: 1,
    what: 'Switched the game into a first-person view that normally does not exist outside scoped aiming.',
    why: 'Looks cool in a clip. The phone blocks part of the screen.',
    where: 'Reported inside a vehicle.', needs: 'A vehicle. Nothing else was stated.',
    plat: [], xbox: 'not-stated', xboxNote: 'The reports do not name a console. The wiki lists the input as a D-pad prompt that exists on both.', mode: 'Story / open world',
    fx: ['Kotaku says the view stays until you close the game.', 'Save and achievement effects: not stated.'],
    xbox_ctrl: ['Sit in a vehicle.', 'Hold D-pad Up to open the phone. The view goes first person (Game Rant, via the GTA6 Community Wiki).'],
    steps: [], success: 'First-person view with the phone covering part of the screen.', undo: 'Not documented for this method.',
    label: 'Patched', ver: { last: null, patched: { v: '01.003.000', date: '2026-11-30' } },
    src: [
      { l: 'GTA6 Community Wiki: first person', u: 'https://gta6communitywiki.com/tips/first-person', note: 'Says Rockstar\'s 01.003.000 notes list a fix for first-person view after using the phone, and IGN says the update kills the glitch.' },
      { l: 'YouTube demonstration by oneboyler (about 513,000 views per the wiki)', u: 'https://www.youtube.com/watch?v=CJi2DWXxsoQ', ts: null, note: 'No timestamp stated by the wiki. Watch from the start.' },
      { l: 'GTA6 Community Wiki: glitches list', u: WIKI_G }
    ],
    attach: [], tags: 'first person camera phone d-pad kotaku patched'
  });

  t({
    id: 'gl-first-person-garage', n: 'First-person camera via the garage (post-patch claim)', type: 'glitch',
    what: 'A claimed replacement for the phone method after the Nov 30 update.', why: 'Same as above.',
    where: 'A garage that holds one of your registered vehicles.', needs: 'A registered vehicle your character is currently using.',
    plat: [], xbox: 'not-stated', xboxNote: 'Not stated.', mode: 'Story / open world',
    fx: ['One creator only. Rockstar could patch it. Save and achievement effects: not stated.'],
    xbox_ctrl: ['Go to one of your garages that holds a registered vehicle.', 'Bring the registered vehicle your character uses right now. You can see or summon it in the Scooter Bros app.', 'A short sequence changes your current vehicle. After it, the camera stays first person.'],
    steps: [], success: 'The camera stays in first person.', undo: 'Use any wardrobe and change clothes to go back to third person.',
    label: 'Player-reported', ver: { last: null, patched: null },
    src: [
      { l: 'TikTok by @jorraptor (credited to another player)', u: 'https://www.tiktok.com/@jorraptor/video/7714021130159410465', note: 'Link comes from the GTA6 Community Wiki, which calls it unconfirmed. I did not open the video.' },
      { l: 'GTA6 Community Wiki: first person', u: 'https://gta6communitywiki.com/tips/first-person' }
    ],
    attach: [], tags: 'first person garage scooter bros wardrobe'
  });

  t({
    id: 'gl-stash-bag-dupe', n: 'Stash bag ("money bag") duplication, status only', type: 'glitch',
    what: 'A reported way to duplicate stash bags for cash.', why: 'Skips grinding. The wiki notes many players avoid it because it ruins the game.',
    where: 'Not stated.', needs: 'Not stated.', plat: [], xbox: 'not-stated', xboxNote: 'Not stated.', mode: 'Story / open world',
    fx: ['No steps here. The GTA6 Community Wiki does not publish money-glitch steps and I did not find them in the sources I read.', 'Effects on saves and achievements: not stated.'],
    xbox_ctrl: [], steps: [],
    success: 'Not documented.', undo: 'Not documented.',
    label: 'Conflicting reports', ver: { last: { v: '01.002.002', date: '2026-11-28', note: 'PC Gamer and Notebookcheck, as cited by the wiki, said it worked and was not patched as of Nov 28.' }, patched: null },
    dispute: 'After 01.003.000 (Nov 30), one TikTok creator says the stash bag part still works but the stolen goods and safe at the teddy-bear trucks no longer refill. Unconfirmed. Treat later versions as unknown.',
    src: [
      { l: 'GTA6 Community Wiki: glitches list (FAQ)', u: WIKI_G, note: 'Source of the version and date claims above.' }
    ],
    attach: [], tags: 'money bag stash duplication infinite money status'
  });

  const clip = (id, n, desc, url, who, date, extra) => t(Object.assign({
    id, n, type: 'glitch', fun: 1,
    what: desc, why: 'Fun to watch. No gameplay use stated.', where: 'Not stated.', needs: 'Not stated.',
    plat: [], xbox: 'not-stated', xboxNote: 'The post does not name a console.', mode: 'Not stated',
    fx: ['The post gives only a title, so there are no steps. Save and achievement effects: not stated.'], xbox_ctrl: [], steps: [],
    success: 'Watch the clip.', undo: 'Not documented.', label: 'Player-reported', ver: { last: null, patched: null },
    src: [{ l: 'Reddit post by ' + who + ' (' + date + ')', u: url, note: 'Link taken from the GTA6 Community Wiki glitches list. I did not open the post.' }, { l: 'GTA6 Community Wiki: glitches list', u: WIKI_G }],
    attach: [], tags: 'glitch clip reddit funny'
  }, extra || {}));

  clip('gl-key-lento-wall', 'A wall you can walk through in Key Lento', 'Clip titled "Wall without collision, Key Lento".', 'https://www.reddit.com/comments/1y0kdc5', 'Acerius', 'Nov 19', { attach: ['pl-key-lento'], tags: 'glitch collision wall key lento clip' });
  clip('gl-swingset', '"Swingset of Death: VI Edition"', 'Clip about a swing-set physics bug. The title nods to older GTA games. A second player asked "The new swing-set glitch?" the next day.', 'https://www.reddit.com/comments/1xzugw1', 'Timeless2205', 'Nov 18', { tags: 'swingset swing physics clip' });
  clip('gl-driverless-atv', 'A driverless ATV follows you', 'Clip with the bug flair titled "I was stalked by a driverless ATV".', 'https://www.reddit.com/comments/1y14fq6', 'SkidzLIVE', 'Nov 20', { tags: 'atv vehicle stalker clip' });
  clip('gl-yacht-despawn', 'A yacht disappears when you move away', 'Clip titled "Yacht despawned after moving away."', 'https://www.reddit.com/comments/1y06z1o', 'Distance_Regular', 'Nov 19', { tags: 'yacht boat despawn clip' });
  clip('gl-yosemite-rear', '"Don\'t touch the rear of the Yosemite"', 'One of the most upvoted glitch clips on r/GTA6 (929 upvotes when the wiki collected it). The post has no text and the audio is only shouting, so watch it to see what the truck does.', 'https://www.reddit.com/comments/1y03noo', 'JediKnightaa', 'Nov 19', { tags: 'yosemite truck declasse clip popular' });
  clip('gl-lucia-invincible', 'Lucia became invincible', 'Clip titled "My Lucia became invincible somehow". The post does not say what caused it.', 'https://www.reddit.com/comments/1y0u1gz', 'liefn', 'Nov 19', { tags: 'lucia invincible god mode clip' });

  t({
    id: 'gl-wyman-late', n: "Wyman's car mission can break if you start late", type: 'glitch',
    what: 'The step where you send Wyman money for the first car stops working if you start the mission late in the game.', why: 'Warning only. Avoid the problem by finishing the mission earlier.',
    where: 'Find Cars for Wyman (Ultimate Edition).', needs: 'Ultimate Edition.', plat: [], xbox: 'not-stated', xboxNote: 'Not stated.', mode: 'Story',
    fx: ['The mission may not finish. PowerPyx names no workaround. Effects on saves: not stated.'], xbox_ctrl: [], steps: [{ t: 'Finish the mission in late Chapter 2 or Chapter 3. PowerPyx says Chapter 3 still works. It saw breakage possibly starting in Chapter 4.' }],
    success: 'You can send Wyman money.', undo: 'No workaround known.', label: 'Player-reported', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Find Cars for Wyman', u: PP('gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations'), note: 'Bug warning at the top of the page.' }],
    attach: ['sm-wyman-cars'], tags: 'wyman bug mission broken ultimate edition'
  });

  t({
    id: 'tr-skip-time', n: 'Skip time by sleeping in a safehouse bed', type: 'how-to',
    what: 'GTA VI has no wait button. Sleeping and picking a wake-up time moves the clock.', why: 'Wait for night, morning, or a contact that only calls at certain hours.',
    where: 'The bed of an unlocked safehouse, for example Jason\'s house in Key Lento.', needs: 'An unlocked safehouse.', plat: [], xbox: 'not-stated', xboxNote: 'Menu steps are the same everywhere. No button names are needed.', mode: 'Story / open world',
    fx: ['Sleeping does not save the game.', 'A mission with an hourglass icon has a time limit. Sleeping can make you miss it. Check the map index first.'],
    xbox_ctrl: ['Walk to the bed and interact.', 'Choose Sleep.', 'Pick a wake-up time.'], steps: [],
    success: 'The clock jumps to your chosen time. 24 game hours take about 2 hours 24 minutes of real time.', undo: 'You cannot undo it.',
    label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'GTA6 Community Wiki: how to skip time', u: 'https://gta6communitywiki.com/tips/skip-time', note: 'Cites The Games Wiki and Polygon.' }],
    attach: ['sm-kirk-skunk-ape', 'sm-kirk-mangrove', 'sm-yago-bumper'], tags: 'sleep night wait time skip alarm bed safehouse'
  });

  t({
    id: 'tr-focus-highlight', n: 'Focus: highlight tracks, targets and objects', type: 'control',
    what: 'Click both sticks to use Focus. It shows a scent line on a hunt and brightens a crystal underwater.', why: 'Finding the thing you are looking for.',
    where: 'Hunts and some mission objects.', needs: 'Focus meter.', plat: [], xbox: 'not-stated', xboxNote: 'The source pages show PlayStation prompts (L3 + R3). Xbox equivalent is LS + RS (standard mapping, not shown by the source).', mode: 'Story / open world',
    fx: ['Uses Focus. Focus Mode starts if you press L3 + R3 without L2 (VGC via the wiki).'],
    xbox_ctrl: ['Click LS and RS together.'], steps: [],
    success: 'A white scent line appears on the hunt (yellow when close). Underwater the crystal gets brighter.', undo: 'Release or let Focus run out.',
    label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Veteran Hunted', u: PP('gta-6-veteran-hunted-meet-bret-walkthrough') }, { l: 'PowerPyx: Sisters of the Sea', u: PP('gta-6-sisters-of-the-sea-help-free-the-orca-walkthrough') }],
    attach: ['sm-bret-veteran', 'sm-dodos-orca', 'sm-kirk-skunk-ape'], tags: 'focus l3 r3 scent hunt crystal highlight'
  });

  t({
    id: 'tr-hold-up-waink', n: 'Hold D-pad Up for WAiNK, hold RB to scan cars', type: 'control',
    what: 'Pulls up the WAiNK app instantly and scans a vehicle for its tracker.', why: 'Faster than tapping the app. You see none, standard or advanced tracker before you steal.',
    where: 'Anywhere with a car in view.', needs: 'WAiNK on your phone.', plat: ['xbox', 'ps5'], xbox: 'confirmed', xboxNote: 'PowerPyx shows the Xbox prompt (RB) next to the PlayStation one (R1).', mode: 'Story / open world',
    fx: ['No documented effects on saves, achievements or progress.'],
    xbox_ctrl: ['Hold D-pad Up to open WAiNK.', 'Hold RB to scan the vehicle.'], steps: [],
    success: 'The bottom right shows no tracker, a standard tracker or an advanced tracker. PowerPyx says low-end cars usually have none, mid-tier have standard, supercars have advanced.', undo: 'Close the app.',
    label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Moses (Take a Vehicle to Moses)', u: PP('gta-6-moses-take-a-vehicle-to-moses-walkthrough') }],
    attach: ['sm-moses-vehicles', 'sm-randy-wishlist', 'sm-wyman-cars', 'sm-kenton-dive-sites'], tags: 'waink scan tracker d-pad up rb steal car'
  });

  t({
    id: 'tr-slim-jim', n: 'Slim Jim: break into a locked car', type: 'control',
    what: 'A minigame to open a car door.', why: 'Steal cars quietly.', where: 'A locked car door.', needs: 'The Slim Jim tool (given in the story).',
    plat: ['xbox', 'ps5'], xbox: 'confirmed', xboxNote: 'PowerPyx shows Y next to Triangle.', mode: 'Story / open world',
    fx: ['No documented effects.'], xbox_ctrl: ['Press Y at the car door.', 'Tilt the right stick to the position where the bar turns from white to pink.'], steps: [],
    success: 'The door opens.', undo: 'Not documented.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Moses (Take a Vehicle to Moses)', u: PP('gta-6-moses-take-a-vehicle-to-moses-walkthrough') }],
    attach: ['sm-moses-vehicles'], tags: 'slim jim lock pick car door y stick'
  });

  t({
    id: 'tr-cal-anchor', n: 'Anchor your boat to fish', type: 'control',
    what: 'Drop the anchor so the boat stays put while you fish.', why: 'Stops drifting off the spot.', where: 'Boats.', needs: 'A boat.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'The source shows a D-pad Left hold, then a second prompt that was lost in my read of the page.', mode: 'Story / open world',
    fx: ['No documented effects.'], xbox_ctrl: ['Hold D-pad Left to open the vehicle menu.', 'Choose Anchor. (A second button prompt appears in the source. Check the source page.)'], steps: [],
    success: 'The boat stops moving.', undo: 'Open the vehicle menu again.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Catch a Bigger Fish', u: PP('gta-6-catch-a-bigger-fish-walkthrough') }], attach: ['sm-cal-bigger-fish'], tags: 'boat anchor fishing vehicle menu'
  });

  t({
    id: 'tr-kyle-steal-van', n: 'Skip paying $5,000: steal the chemicals van', type: 'alt-solution',
    what: 'Refuse the price, shoot the gang, and drive off with the van.', why: 'Saves $5,000.', where: 'The compound in "Collect Chemicals for Kyle".', needs: 'Weapons. Be quick when they turn hostile.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Written for both consoles. Not tested on Xbox by the source.', mode: 'Story',
    fx: ['You get a 2-star wanted level and the gang chases you.', 'The mission still finishes.'],
    xbox_ctrl: [], steps: [{ t: 'Refuse the price or haggle too hard. They open fire.' }, { t: 'Kill them, take the van, drive to the front gate. If the gate stays shut, step out so it opens, then block it open with another car.' }],
    success: 'The van is yours and you are heading to the farm.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Collect Chemicals for Kyle', u: PP('gta-6-collect-chemicals-for-kyle-walkthrough') }], attach: ['sm-kyle-chemicals'], tags: 'kyle van steal pay chemicals alternate solution'
  });

  t({
    id: 'tr-eddie-escape', n: "Eddie's rooftop: jump the bike over the solar panels", type: 'alt-solution',
    what: 'Escape the locked rooftop by using a bike and the solar panels as a ramp.', why: 'Skips paying $50,000.', where: 'Rooftop, Eddie Acosta\'s party building.', needs: 'The bike on the roof.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story',
    fx: ['No money lost. The mission does not count toward Strangers & Freaks either way.'], xbox_ctrl: [], steps: [{ t: 'Refuse to pay.' }, { t: 'Grab the bike and hit the solar panels at full speed as a ramp.' }, { t: 'Take the elevator on the other roof.' }],
    success: 'You are on the next roof.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Attend Eddie Acosta\'s Party', u: PP('gta-6-attend-eddie-acostas-party-walkthrough') }], attach: ['sm-eddie-party'], tags: 'eddie roof bike jump solar panels escape'
  });

  t({
    id: 'tr-impaler-tunnel', n: 'Shake the cops in the train tunnel', type: 'trick',
    what: 'Follow the train tracks through the tunnel. The police do not follow.', why: 'Easy 3-star escape.', where: 'Near the Ambrosia police impound.', needs: 'A vehicle you can drive on the tracks.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story', fx: ['No documented effects.'], xbox_ctrl: [], steps: [{ t: 'Zoom the map to see the tracks and drive through the tunnel.' }],
    success: 'Your wanted level drops.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: The Impaler', u: PP('gta-6-the-impaler-steal-the-impaler-walkthrough') }], attach: ['sm-billy-impaler'], tags: 'police wanted escape tunnel train tracks'
  });

  t({
    id: 'tr-hand-bag', n: 'Hand a bag to your partner', type: 'control',
    what: 'Give a loot bag to your partner so you can carry more.', why: 'Some vaults hold more than two bags.', where: 'Bank vaults and other robberies.', needs: 'A partner with you.',
    plat: ['xbox', 'ps5'], xbox: 'confirmed', xboxNote: 'PowerPyx shows B next to Circle.', mode: 'Story', fx: ['No documented effects.'],
    xbox_ctrl: ['Hold D-pad Right.', 'Press B to hand the bag over.'], steps: [], success: 'Your partner carries the bag.', undo: 'Not documented.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: That\'s Where the Money Is…', u: PP('gta-6-thats-where-the-money-is-wait-at-the-cafe-walkthrough') }], attach: ['sm-yasmani-money', 'sm-yasmani-van'], tags: 'bag partner loot vault d-pad right b'
  });

  t({
    id: 'tr-atm-winch', n: 'Unhook a winched ATM', type: 'control',
    what: 'After dragging an ATM with a winch truck, release it.', why: 'You need the winch off the ATM before you leave.', where: 'ATM robberies.', needs: 'A tow truck or a truck with a winch bumper.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'PowerPyx names D-pad Right, which is the same on both.', mode: 'Story', fx: ['No documented effects.'],
    xbox_ctrl: ['Press D-pad Right to unhook the ATM.'], steps: [], success: 'The ATM unhooks.', undo: 'Not documented.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Yasmani\'s ATM Jobs', u: PP('gta-6-yasmanis-atm-jobs-walkthrough') }], attach: ['sm-yasmani-atm'], tags: 'atm winch unhook d-pad right tow truck'
  });

  t({
    id: 'tr-boar-photo', n: 'Photograph a pristine boar so Bret collects it', type: 'trick',
    what: 'You cannot pick up wild boar. Take a photo instead.', why: 'Hand in a boar carcass.', where: "Bret's Target Decks.", needs: 'A pristine boar carcass.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'The source shows D-pad Up, the same on both.', mode: 'Story', fx: ['No documented effects.'],
    xbox_ctrl: ['Approach the carcass.', 'Press D-pad Up when the prompt appears to take the photo.'], steps: [], success: 'Bret picks the boar up himself.', undo: 'Not documented.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: "PowerPyx: Bret's Target Decks", u: PP('gta-6-all-brets-target-decks-locations-brets-hunts') }], attach: ['sm-bret-decks'], tags: 'boar hunting photo bret carcass'
  });

  t({
    id: 'tr-bret-text-workaround', n: "Bret won't text: save solo as Jason and reload", type: 'trick',
    what: 'A reported workaround when Bret never sends the next hunt.', why: 'Unsticks the questline.', where: "Bret's Target Decks.", needs: 'Playing as Jason, alone.',
    plat: [], xbox: 'not-stated', xboxNote: 'Not stated.', mode: 'Story',
    fx: ['You load a save. Make a manual save first in a separate slot.'], xbox_ctrl: [], steps: [{ t: 'Play solo as Jason and save.' }, { t: 'Reload that save.' }, { t: 'If nothing happens, drive away solo and take the Killtelligence SM-69 that Bret gave you.' }],
    success: 'Bret texts.', undo: 'Load your earlier save.', label: 'Player-reported', ver: { last: null, patched: null },
    src: [{ l: "PowerPyx: Bret's Target Decks", u: PP('gta-6-all-brets-target-decks-locations-brets-hunts'), note: 'The author says it "seems" to work. No version stated.' }], attach: ['sm-bret-decks'], tags: 'bret text stuck reload save workaround'
  });

  t({
    id: 'tr-go-solo', n: 'Go in alone to start solo-only missions', type: 'trick',
    what: 'Some missions refuse to start or end instantly if your partner is with you.', why: 'Avoid a wasted trip.', where: 'Missing Person, Eddie\'s party, Mall Rats, Bret\'s missions, Orca and Chimp jobs.', needs: 'Split from your partner first.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story',
    fx: ['"Missing Person" ends immediately if both characters arrive, per PowerPyx.'], xbox_ctrl: [], steps: [{ t: 'Switch characters or split before you reach the marker.' }],
    success: 'The mission starts.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Missing Person', u: PP('gta-6-missing-person-return-to-the-trophy-room-walkthrough') }, { l: 'PowerPyx: Veteran Hunted', u: PP('gta-6-veteran-hunted-meet-bret-walkthrough') }],
    attach: ['sm-alvan-missing-person', 'sm-eddie-party', 'sm-billy-mall-rats', 'sm-bret-veteran'], tags: 'solo alone partner start mission'
  });

  t({
    id: 'tr-stunt-reset', n: 'Reset a failed stunt jump to clear traffic', type: 'trick',
    what: 'On the Leonida Power and Light jump, resetting after a fail removes the cars from the road.', why: 'Easier landing.', where: 'AudaCity stunt at the river ramp.', needs: 'A failed attempt.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story', fx: ['No documented effects.'], xbox_ctrl: [], steps: [{ t: 'Fail the jump, then reset.' }],
    success: 'The road is empty.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: AudaCity Stunts', u: PP('gta-6-audacity-stunts-walkthrough') }], attach: ['sm-papa-stunts'], tags: 'stunt jump reset traffic'
  });

  t({
    id: 'tr-delivery-gas', n: 'Hold full acceleration to follow Randy', type: 'trick',
    what: 'Holding full throttle keeps you at Randy\'s speed.', why: 'No need to manage distance.', where: '"Delivery Day".', needs: 'A car.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story', fx: ['No documented effects.'], xbox_ctrl: [], steps: [{ t: 'Hold the accelerator down the whole way.' }],
    success: 'You keep pace.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Delivery Day', u: PP('gta-6-delivery-day-meet-randy-walkthrough') }], attach: ['sm-randy-delivery'], tags: 'randy follow accelerate'
  });

  t({
    id: 'tr-mamba-key', n: 'Mamba GT key: red tray behind the couch', type: 'trick',
    what: 'The key sits in a red tray behind the couch in the living room.', why: 'Skip searching the mansion.', where: 'Mansion at Leaf Links.', needs: 'Get past the guards.',
    plat: ['xbox', 'ps5'], xbox: 'not-stated', xboxNote: 'Not tested on Xbox by the source.', mode: 'Story', fx: ['No documented effects.'], xbox_ctrl: [], steps: [{ t: 'Enter the living room. Ignore or knock out the owner.' }, { t: 'Take the key from the red tray.' }],
    success: 'You hold the key.', undo: 'Not applicable.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: Dale Mamba', u: PP('gta-6-dale-mamba-steal-the-declasse-mamba-gt-walkthrough') }], attach: ['sm-randy-mamba'], tags: 'mamba key mansion tray'
  });

  t({
    id: 'tr-first-person-aim', n: 'Limited first-person view and scoped aiming', type: 'control',
    what: 'GTA VI has no full first-person mode. Sources describe a limited view and first-person aiming with some weapons.', why: 'Closer look at a scene or a better scope view.',
    where: 'On foot. A scoped weapon is needed for aiming.', needs: 'For aiming: a weapon with an optic (buy one at Ammu-Nation).',
    plat: ['xbox', 'ps5'], xbox: 'confirmed', xboxNote: 'Game8 gives Xbox prompts. The other sources give PlayStation ones.', mode: 'Story / open world',
    fx: ['No documented effects.'],
    xbox_ctrl: ['Game8: hold LT and press RS.', 'VGC: stand still, hold LT, then click LS and RS together. Moving returns you to third person.', 'Game Rant (scoped weapon): aim with LT and press RS.'], steps: [],
    success: 'First-person view.', undo: 'Move, or release the aim button.',
    label: 'Conflicting reports', ver: { last: null, patched: null },
    dispute: 'The sources disagree on the exact input. Game8 says hold LT then RS. VGC says hold LT then click both sticks. Pressing both sticks without LT starts Focus Mode instead (VGC). Try each.',
    src: [{ l: 'GTA6 Community Wiki: first person (cites Game8, VGC, Game Rant)', u: 'https://gta6communitywiki.com/tips/first-person' }], attach: [], tags: 'first person camera aim lt rs scope'
  });

  t({
    id: 'tr-xbox-cheat-entry', n: 'How cheats are entered on Xbox (source-listed)', type: 'how-to',
    what: 'The input method for built-in cheats. No code in this app is verified in game by me.', why: 'Context for the Cheats page.',
    where: 'After the story, per PowerPyx.', needs: 'Story finished and the cheat\'s own unlock requirement met.',
    plat: ['xbox', 'ps5'], xbox: 'confirmed', xboxNote: 'PowerPyx lists the Xbox buttons.', mode: 'Post-story free roam',
    fx: ['PowerPyx says using a cheat disables trophies/achievements and saving the game. That is the source\'s statement. I have not tested it.'],
    xbox_ctrl: ['Press D-pad Up to open the phone.', 'Hold LB.', 'Press RB.', 'Then input the code on the D-pad.'], steps: [],
    success: 'The cheat activates.', undo: 'Not documented.', label: 'Source-documented', ver: { last: null, patched: null },
    src: [{ l: 'PowerPyx: all cheats (page dated Nov 18, 2026)', u: 'https://www.powerpyx.com/gta-6-all-cheats/' }], attach: [], tags: 'cheat code phone lb rb d-pad input'
  });
})();
