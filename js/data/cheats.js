/* Cheat codes, copied from the PowerPyx list (page dated 2026-11-18). 
   NOTHING here is verified in-game by me. Status stays "source-listed, unverified".
   Direction names are the source's. Invalid direction words are kept as written and flagged. */
window.LF = window.LF || {};
LF.cheatInfo = {
  status: 'Source-listed, not verified in GTA VI by me',
  source: {l:'PowerPyx: GTA 6 all cheats', u:'https://www.powerpyx.com/gta-6-all-cheats/'},
  fx: ['PowerPyx says using a cheat turns off trophies/achievements and saving. That is the source\'s claim. I have not tested it.',
       'Each cheat has an unlock requirement in the source. Without it the code does nothing (source claim).'],
  entry: 'tr-xbox-cheat-entry'
};
LF.cheats = [
 {
  "id": "ck-01",
  "cat": "Player",
  "n": "$250,000",
  "eff": "instantly gives you $250,000",
  "seq": [
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "LEFT",
   "DOWN",
   "RIGHT"
  ],
  "req": "Finish the story",
  "flags": []
 },
 {
  "id": "ck-02",
  "cat": "Player",
  "n": "Drunk",
  "eff": "Instantly makes you and your partner drunk",
  "seq": [
   "UP",
   "LEFT",
   "RIGHT",
   "UP",
   "UP",
   "LEFT",
   "RIGHT",
   "UP",
   "LEFT",
   "RIGHT"
  ],
  "req": "Spend $2,500 on alcohol",
  "flags": []
 },
 {
  "id": "ck-03",
  "cat": "Player",
  "n": "Raise Heat Level",
  "eff": "Raises your level of heat across the map",
  "seq": [
   "LEFT",
   "DOWN",
   "RIGHT",
   "DOWN",
   "UP",
   "DOWN",
   "UP"
  ],
  "req": "Lose a 3-star wanted level 25 times.",
  "flags": []
 },
 {
  "id": "ck-04",
  "cat": "Player",
  "n": "Raise Wanted Level",
  "eff": "Raises your wanted level across the map",
  "seq": [
   "LEFT",
   "DOWN",
   "RIGHT",
   "DOWN",
   "UP",
   "RIGH",
   "UP"
  ],
  "req": "Lose a 3-star wanted level 50 times.",
  "flags": [
   {
    "k": "typo",
    "t": "The source lists \"RIGH\", which is not a D-pad direction. Likely a typo. I have not corrected it, so the sequence is not usable as written."
   }
  ]
 },
 {
  "id": "ck-05",
  "cat": "Player",
  "n": "Unlimited Focus",
  "eff": "Focus never runs out",
  "seq": [
   "DOWN",
   "UP",
   "UP",
   "DOWN",
   "UP",
   "DOWN",
   "UP",
   "DOWN",
   "UP",
   "RIGHT"
  ],
  "req": "Finish the story",
  "flags": []
 },
 {
  "id": "ck-06",
  "cat": "Player",
  "n": "No Fall Damage",
  "eff": "You are immune to fall damage",
  "seq": [
   "DOWN",
   "UP",
   "UP",
   "UP",
   "UP",
   "UP",
   "UP",
   "UP",
   "DOWN"
  ],
  "req": "Survive a freefall from 40 feet 20 times.",
  "flags": []
 },
 {
  "id": "ck-07",
  "cat": "Player",
  "n": "Parachute",
  "eff": "Adds a parachute to your loadout",
  "seq": [
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "RIGHT"
  ],
  "req": "Complete 50 skydives or base jumps from 300 feet or higher.",
  "flags": []
 },
 {
  "id": "ck-08",
  "cat": "Player",
  "n": "Body Armor",
  "eff": "Adds body armor to your loadout",
  "seq": [
   "DOWN",
   "UP",
   "LEFT",
   "UP",
   "UP",
   "UP",
   "UP",
   "UP",
   "DOWN",
   "DOWN"
  ],
  "req": "Complete 100 workouts.",
  "flags": []
 },
 {
  "id": "ck-09",
  "cat": "Player",
  "n": "Repair Vehicle",
  "eff": "Fully repairs your current vehicle",
  "seq": [
   "RIGHT",
   "DOWN",
   "DOWN",
   "RIGHT",
   "DOWN",
   "RIGHT",
   "RIGHT",
   "DOWN"
  ],
  "req": "Get 1st place in 10 races at Gellhorn Raceway, Thrillbilly Mud Club, and Boone Speedway.",
  "flags": []
 },
 {
  "id": "ck-10",
  "cat": "Player",
  "n": "Unlimited Nitrous",
  "eff": "Nitrous and fuel never runs out on vehicles",
  "seq": [
   "RIGHT",
   "DOWN",
   "DOWN",
   "RIGHT",
   "DOWN",
   "RIGHT",
   "RIGHT",
   "LEFT"
  ],
  "req": "Complete 50 stunt jumps.",
  "flags": []
 },
 {
  "id": "ck-11",
  "cat": "Combat",
  "n": "Max Ammo",
  "eff": "Fills all ammo to maximum",
  "seq": [
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "UP",
   "DOWN",
   "LEFT"
  ],
  "req": "Win 25 bronze medals or higher at shooting ranges.",
  "flags": []
 },
 {
  "id": "ck-12",
  "cat": "Combat",
  "n": "Infinite Ammo",
  "eff": "Ammo never runs out",
  "seq": [
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "DOWN",
   "DOWN",
   "DOWN"
  ],
  "req": "Win 25 silver medals or higher at shooting ranges.",
  "flags": []
 },
 {
  "id": "ck-13",
  "cat": "Combat",
  "n": "No Reload",
  "eff": "Ammo never runs out with no need to reload",
  "seq": [
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "DOWN",
   "DOWN",
   "UP"
  ],
  "req": "Win 25 gold medals at shooting ranges.",
  "flags": []
 },
 {
  "id": "ck-14",
  "cat": "Combat",
  "n": "All Explosive Weapons",
  "eff": "Adds all explosive weapons to your loadout with full ammo",
  "seq": [
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "LEFT"
  ],
  "req": "Throw 100 grenades.",
  "flags": []
 },
 {
  "id": "ck-15",
  "cat": "Combat",
  "n": "Incendiary Ammo",
  "eff": "All ammo is incendiary",
  "seq": [
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "DOWN"
  ],
  "req": "Burn 100 enemies with fire damage.",
  "flags": []
 },
 {
  "id": "ck-16",
  "cat": "Combat",
  "n": "Exploding Bottles",
  "eff": "All bottles explode when damaged",
  "seq": [
   "DOWN",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "DOWN",
   "DOWN",
   "UP",
   "LEFT"
  ],
  "req": "Throw 100 molotovs",
  "flags": []
 },
 {
  "id": "ck-17",
  "cat": "Combat",
  "n": "Explosive Shotgun",
  "eff": "Adds a Mason & Keen Shortstraw to your loadout that fires explosive shells",
  "seq": [
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "DOWN",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT"
  ],
  "req": "Hit 100 enemies with explosive damage",
  "flags": []
 },
 {
  "id": "ck-18",
  "cat": "Combat",
  "n": "Hauners H-AT",
  "eff": "Adds a Hauners H-AT to your loadout",
  "seq": [
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "RIGHT",
   "UP",
   "LEFT",
   "UP",
   "UP"
  ],
  "req": "Blow up 100 vehicles",
  "flags": []
 },
 {
  "id": "ck-19",
  "cat": "Combat",
  "n": "Attack Force",
  "eff": "Bullets and melee attacks launch targets on impact",
  "seq": [
   "DOWN",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "DOWN",
   "DOWN",
   "UP",
   "DOWN"
  ],
  "req": "Finish the story",
  "flags": []
 },
 {
  "id": "ck-20",
  "cat": "Combat",
  "n": "Exploding Balls",
  "eff": "Sports balls explode on impact",
  "seq": [
   "DOWN",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT"
  ],
  "req": "Hit 20 enemies with explosive damage",
  "flags": []
 },
 {
  "id": "ck-21",
  "cat": "Combat",
  "n": "Vehicle Force",
  "eff": "Vehicle collisions launch targets",
  "seq": [
   "DOWN",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "DOWN"
  ],
  "req": "Kill 25 enemies with a vehicle\u00a0(driving over civilians counts too)",
  "flags": []
 },
 {
  "id": "ck-22",
  "cat": "Spawn Vehicle",
  "n": "Interstate Ambulance",
  "eff": "Spawns an\u00a0Interstate Ambulance",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "RIGHT",
   "RIGHT"
  ],
  "req": "Discover the Interstate Ambulance in the Progress menu.",
  "flags": []
 },
 {
  "id": "ck-23",
  "cat": "Spawn Vehicle",
  "n": "Airboat 09",
  "eff": "Spawns an\u00a0Airboat 09",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "DOWN",
   "UP",
   "RIGHT"
  ],
  "req": "Complete 5 survival challenges.",
  "flags": []
 },
 {
  "id": "ck-24",
  "cat": "Spawn Vehicle",
  "n": "Bravado Banshee",
  "eff": "Spawns a\u00a0Bravado Banshee",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "UP",
   "LEFT"
  ],
  "req": "Complete all combat challenges.",
  "flags": []
 },
 {
  "id": "ck-25",
  "cat": "Spawn Vehicle",
  "n": "Tuff BMX",
  "eff": "Spawns a\u00a0Tuff BMX",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "RIGHT"
  ],
  "req": "Complete 5 fitness challenges.",
  "flags": []
 },
 {
  "id": "ck-26",
  "cat": "Spawn Vehicle",
  "n": "Maibatsu Boomazoom",
  "eff": "Spawns a\u00a0Maibatsu Boomazoom",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "LEFT"
  ],
  "req": "Complete 5 shopping challenges.",
  "flags": []
 },
 {
  "id": "ck-27",
  "cat": "Spawn Vehicle",
  "n": "Nagasaki Carbon RS",
  "eff": "Spawns a\u00a0Nagasaki Carbon RS",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "UP"
  ],
  "req": "Complete all exploration challenges.",
  "flags": []
 },
 {
  "id": "ck-28",
  "cat": "Spawn Vehicle",
  "n": "\u201965 Vapid Dominator",
  "eff": "Spawns a\u00a0\u201965 Vapid Dominator",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "LEFT",
   "RIGHT"
  ],
  "req": "Complete all fitness challenges.",
  "flags": []
 },
 {
  "id": "ck-29",
  "cat": "Spawn Vehicle",
  "n": "Progen Emerus",
  "eff": "Spawns a\u00a0Progen Emerus",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "UP",
   "RIGHT"
  ],
  "req": "Complete all vehicle challenges.",
  "flags": []
 },
 {
  "id": "ck-30",
  "cat": "Spawn Vehicle",
  "n": "Inflatable Flamingo",
  "eff": "Spawns an\u00a0Inflatable Flamingo",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "DOWN",
   "UP",
   "DOWN"
  ],
  "req": "Destroy 50 cocaine flamingos.",
  "flags": []
 },
 {
  "id": "ck-31",
  "cat": "Spawn Vehicle",
  "n": "MTL Pumper",
  "eff": "Spawns an\u00a0MTL Pumper",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "RIGHT",
   "UP"
  ],
  "req": "Unknown",
  "flags": []
 },
 {
  "id": "ck-32",
  "cat": "Spawn Vehicle",
  "n": "Vapid Stanier G2 Taxi",
  "eff": "Spawns a\u00a0Vapid Stanier G2 Taxi",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "RIGHT",
   "LEFT"
  ],
  "req": "Complete 5 sports challenges.",
  "flags": []
 },
 {
  "id": "ck-33",
  "cat": "Spawn Vehicle",
  "n": "Hauners P-996 Lazer",
  "eff": "Spawns a\u00a0Hauners P-996 Lazer",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "UP",
   "DOWN"
  ],
  "req": "Complete all challenges.",
  "flags": []
 },
 {
  "id": "ck-34",
  "cat": "Spawn Vehicle",
  "n": "HVY Bulldozer",
  "eff": "Spawns an\u00a0HVY Bulldozer",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "RIGHT",
   "DOWN"
  ],
  "req": "Discover the HVY Bulldozer in the Progress menu.",
  "flags": []
 },
 {
  "id": "ck-35",
  "cat": "Spawn Vehicle",
  "n": "Lapwing Mallard",
  "eff": "Spawns a\u00a0Lapwing Mallard",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "UP",
   "UP"
  ],
  "req": "Complete 5 vehicle challenges.",
  "flags": [
   {
    "k": "duplicate",
    "t": "The source gives this exact sequence for \"Hauners Rhino Tank\" too. One of the two is wrong."
   }
  ]
 },
 {
  "id": "ck-36",
  "cat": "Spawn Vehicle",
  "n": "Brimstone Golfer",
  "eff": "Spawns a\u00a0Brimstone Golfer",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "UP",
   "DOWN"
  ],
  "req": "Complete all sports challenges.",
  "flags": []
 },
 {
  "id": "ck-37",
  "cat": "Spawn Vehicle",
  "n": "Hauners Rhino Tank",
  "eff": "Spawns a\u00a0Hauners Rhino Tank",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "UP",
   "UP"
  ],
  "req": "Complete all survival challenges.",
  "flags": [
   {
    "k": "duplicate",
    "t": "The source gives this exact sequence for \"Lapwing Mallard\" too. One of the two is wrong."
   }
  ]
 },
 {
  "id": "ck-38",
  "cat": "Spawn Vehicle",
  "n": "Maibatsu Sanchez",
  "eff": "Spawns a\u00a0Maibatsu Sanchez",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "ODWN",
   "LEFT",
   "LEFT",
   "RIGHT",
   "UP"
  ],
  "req": "Complete 5 criminal challenges.",
  "flags": [
   {
    "k": "typo",
    "t": "The source lists \"ODWN\", which is not a D-pad direction. Likely a typo. I have not corrected it, so the sequence is not usable as written."
   }
  ]
 },
 {
  "id": "ck-39",
  "cat": "Spawn Vehicle",
  "n": "Nagasaki Sea Sparrow",
  "eff": "Spawns a\u00a0Nagasaki Sea Sparrow",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "UP",
   "UP",
   "RIGHT"
  ],
  "req": "Complete 5 exploration challenges.",
  "flags": []
 },
 {
  "id": "ck-40",
  "cat": "Spawn Vehicle",
  "n": "Speeder 700 GT",
  "eff": "Spawns a\u00a0Speeder 700 GT",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "DOWN",
   "UP",
   "UP"
  ],
  "req": "Complete 5 combat challenges.",
  "flags": []
 },
 {
  "id": "ck-41",
  "cat": "Spawn Vehicle",
  "n": "Truffade Thrax",
  "eff": "Spawns a\u00a0Truffade Thrax",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "RIGHT",
   "UP",
   "UP"
  ],
  "req": "Complete all shopping challenges.",
  "flags": []
 },
 {
  "id": "ck-42",
  "cat": "Spawn Vehicle",
  "n": "Western Zombie Bobber",
  "eff": "Spawns a\u00a0Western Zombie Bobber",
  "seq": [
   "LEFT",
   "UP",
   "RIGHT",
   "DOWN",
   "LEFT",
   "LEFT",
   "UP",
   "DOWN"
  ],
  "req": "Complete all criminal challenges.",
  "flags": []
 },
 {
  "id": "ck-43",
  "cat": "Environment",
  "n": "Move Time Forward",
  "eff": "Moves the time of day forward",
  "seq": [
   "DOWN",
   "RIGHT",
   "UP",
   "DOWN",
   "RIGHT",
   "UP",
   "UP"
  ],
  "req": "Find 10 collectible watches.",
  "flags": []
 },
 {
  "id": "ck-44",
  "cat": "Environment",
  "n": "Pause Time of Day",
  "eff": "",
  "seq": [
   "DOWN",
   "RIGHT",
   "UP",
   "DOWN",
   "RIGHT",
   "UP",
   "LEFT"
  ],
  "req": "Find 20 collectible watches.",
  "flags": []
 },
 {
  "id": "ck-45",
  "cat": "Environment",
  "n": "Cycle Weather",
  "eff": "",
  "seq": [
   "DOWN",
   "RIGHT",
   "UP",
   "DOWN",
   "RIGHT",
   "UP",
   "RIGHT"
  ],
  "req": "Finish the story",
  "flags": []
 },
 {
  "id": "ck-46",
  "cat": "Screen Filter",
  "n": "Golden Hour",
  "eff": "Applies a golden filter with a widescreen aspect ratio",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "UP",
   "UP"
  ],
  "req": "Spend 4 hours holding hands.",
  "flags": []
 },
 {
  "id": "ck-47",
  "cat": "Screen Filter",
  "n": "Powdered Sugar",
  "eff": "Turns the world white with sparkling highlights",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "UP",
   "RIGHT"
  ],
  "req": "Scan all space debris with WAiNK",
  "flags": []
 },
 {
  "id": "ck-48",
  "cat": "Screen Filter",
  "n": "Pinhole",
  "eff": "Applies a pinhole camera filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "UP",
   "DOWN"
  ],
  "req": "Clear 25 gang operations with your partner.",
  "flags": []
 },
 {
  "id": "ck-49",
  "cat": "Screen Filter",
  "n": "Neon Jungle",
  "eff": "Applies neon highlights to the world",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "UP",
   "LEFT"
  ],
  "req": "Discover all 16 Girlypop Vehicles",
  "flags": []
 },
 {
  "id": "ck-50",
  "cat": "Screen Filter",
  "n": "Yesteryear \u2013\u00a0Applies a black & white CRT TV filter",
  "eff": "",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "UP"
  ],
  "req": "Discover the Ridgeway",
  "flags": []
 },
 {
  "id": "ck-51",
  "cat": "Screen Filter",
  "n": "Cataclysm",
  "eff": "Fills the world with murky smoke",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "RIGHT"
  ],
  "req": "Discover Martha\u2019s Vamos in the Progress menu",
  "flags": []
 },
 {
  "id": "ck-52",
  "cat": "Screen Filter",
  "n": "Videotape",
  "eff": "Applies a videotape-style filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "DOWN"
  ],
  "req": "Complete 50 activities with your partner.",
  "flags": []
 },
 {
  "id": "ck-53",
  "cat": "Screen Filter",
  "n": "Dark Mirror",
  "eff": "Flips the world upside down and turns it black",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "RIGHT",
   "LEFT"
  ],
  "req": "Make $500,000 selling vehicles",
  "flags": []
 },
 {
  "id": "ck-54",
  "cat": "Screen Filter",
  "n": "Migraine",
  "eff": "Applies a blurred, distorted filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "DOWN",
   "UP"
  ],
  "req": "Survive 6 minutes with a 6-star wanted level.",
  "flags": []
 },
 {
  "id": "ck-55",
  "cat": "Screen Filter",
  "n": "Dollhouse",
  "eff": "Applies a vivid filter with a narrow aspect ratio",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "DOWN",
   "RIGHT"
  ],
  "req": "Spend 8 hours with your partner",
  "flags": []
 },
 {
  "id": "ck-56",
  "cat": "Screen Filter",
  "n": "Bubblegum",
  "eff": "Turns the world purple and yellow with sparkling highlights",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "DOWN",
   "DOWN"
  ],
  "req": "Find all 24 collectible cards for the Vice City Flamingos",
  "flags": []
 },
 {
  "id": "ck-57",
  "cat": "Screen Filter",
  "n": "Fast Forward",
  "eff": "Applies a motion blur and accelerates cloud movements",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "DOWN",
   "LEFT"
  ],
  "req": "Complete 50 meditations",
  "flags": []
 },
 {
  "id": "ck-58",
  "cat": "Screen Filter",
  "n": "Fisheye",
  "eff": "Applies a fisheye filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "LEFT",
   "UP"
  ],
  "req": "Catch 100 fish",
  "flags": []
 },
 {
  "id": "ck-59",
  "cat": "Screen Filter",
  "n": "Faded Glory",
  "eff": "Applies a color CRT TV filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "LEFT",
   "RIGHT"
  ],
  "req": "Rob 50 stores with your partner",
  "flags": []
 },
 {
  "id": "ck-60",
  "cat": "Screen Filter",
  "n": "Pixel Art",
  "eff": "Applies a pixelated filter",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "LEFT",
   "DOWN"
  ],
  "req": "Make $250,000 selling collectibles",
  "flags": []
 },
 {
  "id": "ck-61",
  "cat": "Screen Filter",
  "n": "Hellscape",
  "eff": "Turns the world red and orange with a heat haze",
  "seq": [
   "DOWN",
   "DOWN",
   "UP",
   "RIGHT",
   "RIGHT",
   "UP",
   "LEFT",
   "LEFT",
   "LEFT",
   "LEFT"
  ],
  "req": "Steal 100 cop vehicles",
  "flags": []
 }
];
