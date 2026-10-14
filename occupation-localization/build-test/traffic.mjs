const moreTraffic=[
  {
    "id": "family-car",
    "title": "Family sedan with belongings",
    "faction": "civilian",
    "count": 4,
    "cargo": "civilian",
    "vehicle": "Lada 2105",
    "behavior": "A family searches for relatives with bedding tied on the roof",
    "equipment": "No visible weapons",
    "probability": 0.75,
    "archetype": "displaced",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-family-car-v2.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Family sedan with belongings. A family searches for relatives with bedding tied on the roof. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "civilian-van",
    "title": "Small civilian van",
    "faction": "civilian",
    "count": 3,
    "cargo": "civilian",
    "vehicle": "RAF minibus",
    "behavior": "Neighbors share a trip with household parcels",
    "equipment": "No visible weapons",
    "probability": 0.7,
    "archetype": "van",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-civilian-van.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Small civilian van. Neighbors share a trip with household parcels. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "refugee-vehicle",
    "title": "Displaced household transport",
    "faction": "civilian",
    "count": 5,
    "cargo": "civilian",
    "vehicle": "GAZ van",
    "behavior": "Families carry quilts and identity papers toward shelter",
    "equipment": "No visible weapons",
    "probability": 0.65,
    "archetype": "displaced",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-refugee-vehicle.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Displaced household transport. Families carry quilts and identity papers toward shelter. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "single-traveler",
    "title": "Individual traveler",
    "faction": "civilian",
    "count": 1,
    "cargo": "civilian",
    "vehicle": "On foot",
    "behavior": "A traveler carries a satchel and looks for a safe road",
    "equipment": "No visible weapons",
    "probability": 0.9,
    "archetype": "individual",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-single-traveler.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Individual traveler. A traveler carries a satchel and looks for a safe road. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "civilian-group",
    "title": "Neighbors on the road",
    "faction": "civilian",
    "count": 3,
    "cargo": "civilian",
    "vehicle": "On foot",
    "behavior": "Neighbors bring provisions from a nearby market",
    "equipment": "No visible weapons",
    "probability": 0.8,
    "archetype": "civilian-group",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-civilian-group-v2.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Neighbors on the road. Neighbors bring provisions from a nearby market. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "shelter-family",
    "title": "Family seeking shelter",
    "faction": "civilian",
    "count": 4,
    "cargo": "civilian",
    "vehicle": "On foot",
    "behavior": "Adults and children carry bedding toward a relief point",
    "equipment": "No visible weapons",
    "probability": 0.8,
    "archetype": "displaced",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-shelter-family.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Family seeking shelter. Adults and children carry bedding toward a relief point. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "workers",
    "title": "Local workers",
    "faction": "civilian",
    "count": 4,
    "cargo": "mechanic",
    "vehicle": "On foot",
    "behavior": "Workers travel with repair tools and packed meals",
    "equipment": "Hand tools",
    "probability": 0.7,
    "archetype": "workers",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-workers.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Local workers. Workers travel with repair tools and packed meals. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "messenger",
    "title": "Civilian messenger",
    "faction": "civilian",
    "count": 1,
    "cargo": "civilian",
    "vehicle": "On foot",
    "behavior": "A messenger carries letters and directions between relatives",
    "equipment": "Documents",
    "probability": 0.6,
    "archetype": "messenger",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-messenger.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Civilian messenger. A messenger carries letters and directions between relatives. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "wounded-traveler",
    "title": "Injured person seeking aid",
    "faction": "civilian",
    "count": 1,
    "cargo": "medical",
    "vehicle": "On foot",
    "behavior": "An injured traveler seeks a clinic; no graphic injury is shown",
    "equipment": "A makeshift dressing",
    "probability": 0.45,
    "archetype": "wounded",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-wounded-traveler.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Injured person seeking aid. An injured traveler seeks a clinic; no graphic injury is shown. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "foot-trader",
    "title": "Trader with a handcart",
    "faction": "civilian",
    "count": 2,
    "cargo": "civilian",
    "vehicle": "Handcart",
    "behavior": "A trader brings bread and household wares to town",
    "equipment": "Ordinary goods",
    "probability": 0.55,
    "archetype": "trader",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-foot-trader.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Trader with a handcart. A trader brings bread and household wares to town. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "displaced-group",
    "title": "Displaced people on foot",
    "faction": "civilian",
    "count": 6,
    "cargo": "civilian",
    "vehicle": "On foot",
    "behavior": "A small group seeks a place to sleep with personal possessions",
    "equipment": "No visible weapons",
    "probability": 0.7,
    "archetype": "displaced",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Civilian traffic",
    "risk": "Civilian lives and livelihoods; violence damages aid access",
    "image": "/art/traffic-displaced-group.png",
    "hours": [
      6,
      20
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "assist",
      "trade"
    ],
    "loot": [
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.15,
    "consequence": -20,
    "description": "Displaced people on foot. A small group seeks a place to sleep with personal possessions. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "infantry-large",
    "title": "Larger infantry patrol",
    "faction": "federal",
    "count": 8,
    "cargo": "federal",
    "vehicle": "On foot",
    "behavior": "A rifle section checks a junction before proceeding",
    "equipment": "AK-74 rifles, PKM and medical bag",
    "probability": 0.35,
    "archetype": "large-patrol",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-infantry-large.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Larger infantry patrol. A rifle section checks a junction before proceeding. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "checkpoint-group",
    "title": "Checkpoint vehicle detail",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "UAZ-469",
    "behavior": "A detail visits a nearby document post",
    "equipment": "AKS-74U carbines and radio",
    "probability": 0.45,
    "archetype": "checkpoint",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-checkpoint-group.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Checkpoint vehicle detail. A detail visits a nearby document post. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "ammo-transport",
    "title": "Ammunition transport",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "KamAZ truck",
    "behavior": "An escorted load carries marked military stores",
    "equipment": "Rifles and ammunition boxes",
    "probability": 0.28,
    "archetype": "supply",
    "platform": "truck",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-ammo-transport.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Ammunition transport. An escorted load carries marked military stores. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "military-medical",
    "title": "Military evacuation van",
    "faction": "federal",
    "count": 4,
    "cargo": "medical",
    "vehicle": "UAZ-452 ambulance",
    "behavior": "A protected detail accompanies patients to a military clinic",
    "equipment": "Crew sidearms and medical bags",
    "probability": 0.3,
    "archetype": "military-medical",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-military-medical.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Military evacuation van. A protected detail accompanies patients to a military clinic. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "military-escort",
    "title": "Transport escort on foot",
    "faction": "federal",
    "count": 6,
    "cargo": "federal",
    "vehicle": "On foot",
    "behavior": "The escort pauses near a supply route",
    "equipment": "AK-74 rifles and a support gun",
    "probability": 0.4,
    "archetype": "escort",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-military-escort.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Transport escort on foot. The escort pauses near a supply route. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "light-armed",
    "title": "Light vehicle with armed passengers",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "UAZ-469",
    "behavior": "Armed passengers move between isolated posts",
    "equipment": "Carbines and steel helmets",
    "probability": 0.5,
    "archetype": "light-armed",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-light-armed.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Light vehicle with armed passengers. Armed passengers move between isolated posts. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "recon-patrol",
    "title": "Reconnaissance patrol",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "On foot",
    "behavior": "Observers move cautiously ahead of heavier traffic",
    "equipment": "Rifles, optical sight and binoculars",
    "probability": 0.18,
    "archetype": "recon",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-recon-patrol.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Reconnaissance patrol. Observers move cautiously ahead of heavier traffic. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "irregular-group",
    "title": "Irregular armed group",
    "faction": "ichkeria",
    "count": 5,
    "cargo": "ichkeria",
    "vehicle": "On foot",
    "behavior": "A loosely equipped group avoids major checkpoints",
    "equipment": "Mixed AKM rifles and civilian coats",
    "probability": 0.45,
    "archetype": "irregular",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "mountain",
      "forest",
      "urban",
      "village"
    ],
    "uncertainty": 2,
    "category": "Local Chechen irregular armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-irregular-group.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "A fictional local Chechen irregular group, loosely equipped with AKM rifles and civilian coats, avoids major checkpoints. It seeks supplies and safe passage. It is distinct from federal-aligned local posts and foreign volunteer groups; affiliation and willingness to cooperate remain uncertain."
  },
  {
    "id": "federal-section",
    "title": "Federal troops changing posts",
    "faction": "federal",
    "count": 6,
    "cargo": "federal",
    "vehicle": "Ural-4320",
    "behavior": "A section travels with bedrolls and ration sacks",
    "equipment": "AK-74 rifles and field bags",
    "probability": 0.4,
    "archetype": "federal",
    "platform": "truck",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-federal-section.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Federal troops changing posts. A section travels with bedrolls and ration sacks. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "bmp1",
    "title": "BMP-1 escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "BMP-1",
    "behavior": "A guarded BMP-1 passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.08,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bmp1.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BMP-1 escorted repositioning. A guarded BMP-1 passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "bmp2",
    "title": "BMP-2 escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "BMP-2",
    "behavior": "A guarded BMP-2 passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.07,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bmp2.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BMP-2 escorted repositioning. A guarded BMP-2 passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "mtlb",
    "title": "MT-LB escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "MT-LB",
    "behavior": "A guarded MT-LB passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.08,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-mtlb.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "MT-LB escorted repositioning. A guarded MT-LB passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "btr60",
    "title": "BTR-60 escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "BTR-60",
    "behavior": "A guarded BTR-60 passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.04,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-btr60.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BTR-60 escorted repositioning. A guarded BTR-60 passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "btr80",
    "title": "BTR-80 escorted repositioning",
    "faction": "federal",
    "count": 6,
    "cargo": "federal",
    "vehicle": "BTR-80",
    "behavior": "A guarded BTR-80 passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.075,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-btr80.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BTR-80 escorted repositioning. A guarded BTR-80 passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "btr80a",
    "title": "BTR-80A escorted repositioning",
    "faction": "federal",
    "count": 6,
    "cargo": "federal",
    "vehicle": "BTR-80A",
    "behavior": "A guarded BTR-80A passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.018,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-btr80a.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BTR-80A escorted repositioning. A guarded BTR-80A passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "bmp3",
    "title": "BMP-3 escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "BMP-3",
    "behavior": "A guarded BMP-3 passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.007,
    "archetype": "armored",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bmp3.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BMP-3 escorted repositioning. A guarded BMP-3 passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "btr82a",
    "title": "BTR-82A escorted repositioning",
    "faction": "federal",
    "count": 6,
    "cargo": "federal",
    "vehicle": "BTR-82A",
    "behavior": "A guarded BTR-82A passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.008,
    "archetype": "armored",
    "platform": "armored",
    "year": 2013,
    "until": 2100,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-btr82a.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BTR-82A escorted repositioning. A guarded BTR-82A passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "2s4",
    "title": "2S4 Tyulpan escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "2S4 Tyulpan",
    "behavior": "A guarded 2S4 Tyulpan passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.003,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s4.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S4 Tyulpan escorted repositioning. A guarded 2S4 Tyulpan passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "2s1",
    "title": "2S1 Gvozdika escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "2S1 Gvozdika",
    "behavior": "A guarded 2S1 Gvozdika passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.012,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s1.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S1 Gvozdika escorted repositioning. A guarded 2S1 Gvozdika passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "2s3",
    "title": "2S3 Akatsiya escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "2S3 Akatsiya",
    "behavior": "A guarded 2S3 Akatsiya passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.006,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s3.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S3 Akatsiya escorted repositioning. A guarded 2S3 Akatsiya passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "2s19",
    "title": "2S19 Msta-S escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "2S19 Msta-S",
    "behavior": "A guarded 2S19 Msta-S passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.003,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s19.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S19 Msta-S escorted repositioning. A guarded 2S19 Msta-S passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "2s7",
    "title": "2S7 Pion escorted repositioning",
    "faction": "federal",
    "count": 7,
    "cargo": "federal",
    "vehicle": "2S7 Pion",
    "behavior": "A guarded 2S7 Pion passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.002,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s7-v2.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S7 Pion escorted repositioning. A guarded 2S7 Pion passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "2s7m",
    "title": "2S7M Malka escorted repositioning",
    "faction": "federal",
    "count": 7,
    "cargo": "federal",
    "vehicle": "2S7M Malka",
    "behavior": "A guarded 2S7M Malka passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.002,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-2s7m.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "2S7M Malka escorted repositioning. A guarded 2S7M Malka passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "bm21",
    "title": "BM-21 Grad escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "BM-21 Grad",
    "behavior": "A guarded BM-21 Grad passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.012,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bm21.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BM-21 Grad escorted repositioning. A guarded BM-21 Grad passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "bm27",
    "title": "BM-27 Uragan escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "BM-27 Uragan",
    "behavior": "A guarded BM-27 Uragan passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.002,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bm27.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BM-27 Uragan escorted repositioning. A guarded BM-27 Uragan passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "bm30",
    "title": "BM-30 Smerch escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "BM-30 Smerch",
    "behavior": "A guarded BM-30 Smerch passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.001,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-bm30.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "BM-30 Smerch escorted repositioning. A guarded BM-30 Smerch passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "tos1a",
    "title": "TOS-1A Solntsepyok escorted repositioning",
    "faction": "federal",
    "count": 5,
    "cargo": "federal",
    "vehicle": "TOS-1A Solntsepyok",
    "behavior": "A guarded TOS-1A Solntsepyok passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.002,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 2003,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-tos1a.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "TOS-1A Solntsepyok escorted repositioning. A guarded TOS-1A Solntsepyok passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": false,
    "verification": "Service date alone does not establish regional deployment. Excluded from normal spawning pending stronger scenario evidence."
  },
  {
    "id": "shilka",
    "title": "ZSU-23-4 Shilka escorted repositioning",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "ZSU-23-4 Shilka",
    "behavior": "A guarded ZSU-23-4 Shilka passes on a military route; its mounted weapon is not recoverable personal loot",
    "equipment": "Crew carbines, sidearms, field stores; armored protection",
    "probability": 0.01,
    "archetype": "artillery",
    "platform": "artillery",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-shilka.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "grozny",
      "gudermes",
      "tolstoy",
      "chervlennaya",
      "shelkovskaya"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "ZSU-23-4 Shilka escorted repositioning. A guarded ZSU-23-4 Shilka passes on a military route; its mounted weapon is not recoverable personal loot. Recognition and cargo remain uncertain until observed.",
    "spawn": true,
    "verification": "Period system; location restricted, rare fictional movement"
  },
  {
    "id": "kamaz-supply",
    "title": "KamAZ military supply truck",
    "faction": "federal",
    "count": 4,
    "cargo": "federal",
    "vehicle": "KamAZ-4310",
    "behavior": "Stores and field supplies move under a rifle escort",
    "equipment": "Rifles and ration boxes",
    "probability": 0.45,
    "archetype": "supply",
    "platform": "truck",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-kamaz-supply.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "KamAZ military supply truck. Stores and field supplies move under a rifle escort. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "command-uaz",
    "title": "Command vehicle detail",
    "faction": "federal",
    "count": 3,
    "cargo": "federal",
    "vehicle": "UAZ-469 command vehicle",
    "behavior": "A radio operator and officer move between military posts",
    "equipment": "Radio, sidearms and carbines",
    "probability": 0.15,
    "archetype": "command",
    "platform": "car",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-command-uaz.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Command vehicle detail. A radio operator and officer move between military posts. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "abandoned-bmp",
    "title": "Abandoned BMP-1 roadside recovery",
    "faction": "federal",
    "count": 1,
    "cargo": "mechanic",
    "vehicle": "BMP-1",
    "behavior": "An empty disabled vehicle and scattered field stores are visible; the state of nearby personnel is uncertain",
    "equipment": "No active crew observed; recovery activity uncertain",
    "probability": 0.025,
    "archetype": "abandoned",
    "platform": "armored",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "camp",
      "mountain"
    ],
    "uncertainty": 2,
    "category": "Armed traffic",
    "risk": "Armed resistance; injury and death possible",
    "image": "/art/traffic-abandoned-bmp.png",
    "hours": [
      0,
      24
    ],
    "locations": [],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "contact",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "papers",
        1
      ]
    ],
    "resistance": 0.85,
    "consequence": -5,
    "description": "Abandoned BMP-1 roadside recovery. An empty disabled vehicle and scattered field stores are visible; the state of nearby personnel is uncertain. Recognition and cargo remain uncertain until observed."
  },
  {
    "id": "foreign-volunteers",
    "title": "Foreign volunteer liaison group",
    "faction": "ichkeria",
    "count": 3,
    "cargo": "ichkeria",
    "vehicle": "On foot",
    "behavior": "A small foreign volunteer group seeks a local guide and a quiet route",
    "equipment": "Locally acquired AKM rifles, worn civilian coats and basic supplies; no assumed Western firearms",
    "probability": 0.075,
    "archetype": "irregular",
    "platform": "foot",
    "year": 1999,
    "until": 2009,
    "terrain": [
      "mountain",
      "forest"
    ],
    "uncertainty": 2,
    "category": "Foreign volunteer armed traffic",
    "risk": "Affiliation is uncertain; peaceful discussion, cooperation or conflict depends on the encounter",
    "image": "/art/traffic-foreign-volunteers.png",
    "hours": [
      0,
      24
    ],
    "locations": [
      "vedeno",
      "shatoy",
      "forest",
      "cache"
    ],
    "choices": [
      "observe",
      "pass",
      "withdraw",
      "contact",
      "negotiate",
      "engage"
    ],
    "loot": [
      [
        "water",
        1
      ],
      [
        "ration",
        1
      ]
    ],
    "resistance": 0.8,
    "consequence": -5,
    "verification": "Foreign fighters in late1999 independently described by HRW eyewitness interviews. Exact forest road encounter and these spawn locations are fictional setting inferences.",
    "description": "A fictional foreign volunteer liaison group travels through southern forest roads. A local intermediary helps with conversation. Their motivation is finding passage and supplies; nationality does not guarantee hostility. This is a limited category, not a universal rebel loadout."
  }
];
import { locationById } from './data.mjs';
import * as core from './engine.mjs';
const t = (id, title, faction, count, cargo, terrain, vehicle, behavior, equipment, probability, loot, protectedCivilian = false, year = 1999) => ({ id, title, category: faction === 'civilian' ? 'Civilian ' + cargo : faction + ' armed traffic', image: '/art/traffic-' + id + '.png', faction, count, uncertainty: 2, cargo, terrain, risk: faction === 'civilian' ? 'Civilian livelihood; violence severely damages aid access' : 'Armed resistance; injury and death possible', year, until: 2009, vehicle, behavior, description: title + ' approaches along a connected route. ' + behavior + '. Cargo and escort estimates are uncertain until observed.', equipment, resistance: faction === 'civilian' ? protectedCivilian ? 0 : .25 : .85, probability, hours: faction === 'civilian' ? [6, 20] : [0, 24], locations: [], choices: ['observe', 'pass', 'avoid', 'withdraw', ...(faction === 'civilian' ? ['assist', 'trade'] : ['negotiate']), ...(!protectedCivilian ? ['engage'] : [])], loot, consequence: faction === 'civilian' ? -20 : -5 });
export const traffic = [
    t('patrol', 'Federal foot patrol', 'federal', 3, 'federal', ['urban', 'plain', 'village'], 'On foot', 'Conducting document checks', 'AK-74 rifles and steel helmets', .85, [['ak74', 1], ['545', 10]]),
    t('convoy', 'Escorted military convoy', 'federal', 7, 'federal', ['plain', 'urban'], 'Ural trucks and BTR-80', 'Moving under escort', 'Rifles, machine gun and armored vehicle support', .4, [['ak74', 1], ['ration', 2], ['545', 20]]),
    t('logistics', 'Military supply truck', 'federal', 4, 'mechanic', ['plain', 'urban', 'village'], 'Ural-4320', 'Delivering fuel and stores', 'Rifle escort', .6, [['spares', 2], ['fuel', 2]]),
    t('courier', 'Armed woodland couriers', 'ichkeria', 2, 'ichkeria', ['mountain', 'forest'], 'On foot', 'Avoiding main roads', 'AKM rifles', .55, [['akm', 1], ['762x39', 8]]),
    t('local-post', 'Local guarded transport', 'local', 3, 'federal', ['urban', 'village'], 'UAZ-469', 'Traveling between posts', 'Rifles and radio', .45, [['ak74', 1], ['545', 10]], false, 2000),
    t('produce', 'Civilian produce truck', 'civilian', 2, 'civilian', ['plain', 'village'], 'GAZ light truck', 'Taking vegetables to market', 'No visible weapons', .85, [['potatoes', 2], ['cabbage', 1]]),
    t('commercial', 'Commercial transport', 'civilian', 3, 'industrial', ['plain', 'urban'], 'Izh delivery van', 'Delivering household goods', 'Tools; uncertain personal weapons', .7, [['cloth', 3], ['soap', 2]]),
    t('travelers', 'Displaced travelers', 'civilian', 2, 'civilian', ['plain', 'village', 'camp'], 'On foot', 'Seeking family and shelter', 'No visible weapons', .9, [['bread', 1], ['water', 1]], true),
    t('caravan', 'Merchant caravan', 'civilian', 4, 'specialist', ['plain', 'village', 'forest', 'urban'], 'Two worn Ladas', 'Trading along secondary routes', 'Possible armed guards', .5, [['rye', 2], ['cloth', 2]]),
    t('smuggler', 'Concealed cargo transport', 'ichkeria', 3, 'specialist', ['forest', 'mountain'], 'UAZ-469', 'Waiting for a quiet crossing', 'Concealed rifles; uncertain allegiance', .35, [['radio', 1]]),
    t('medical', 'Civilian medical transport', 'civilian', 3, 'medical', ['urban', 'plain', 'village'], 'UAZ-452 medical van', 'Supplying an overcrowded clinic', 'Civilian medical equipment', .55, [['bandage', 3], ['medkit', 1]], true),
    t('bus', 'Ordinary passenger bus', 'civilian', 6, 'civilian', ['urban', 'plain', 'camp'], 'PAZ-3205 bus', 'Seeking an open route to relatives', 'Ordinary passengers', .65, [['bread', 1], ['water', 1]], true),
    t('private-car', 'Private civilian vehicle', 'civilian', 2, 'civilian', ['urban', 'plain', 'village'], 'Lada-2106', 'Returning to relatives with household baggage', 'No visible weapons', .8, [['water', 1], ['soap', 1]], true),
    t('food-delivery', 'Bakery delivery van', 'civilian', 2, 'civilian', ['urban', 'plain', 'village'], 'Bread delivery van', 'Delivering rye loaves before the afternoon market', 'Bread crates; no visible weapons', .75, [['rye', 4], ['bread', 3]]),
    t('fuel-tanker', 'Civilian heating-fuel tanker', 'civilian', 2, 'mechanic', ['plain', 'village'], 'GAZ-53 tanker', 'Supplying heating fuel to households', 'Hazardous cargo; uncertain protection', .4, [['fuel', 3], ['spares', 1]]),
    t('tool-transport', 'Construction supply truck', 'civilian', 3, 'industrial', ['urban', 'plain', 'village'], 'Flatbed truck', 'Taking tools and timber to a repair crew', 'Heavy tools', .55, [['toolkit', 1], ['rope', 2]]),
    t('livestock', 'Shepherd household', 'civilian', 3, 'civilian', ['village', 'forest', 'mountain'], 'On foot with sheep', 'Moving livestock to winter shelter', 'No visible weapons', .6, [['bread', 2]], true),
    t('repair-crew', 'Roadside utility crew', 'civilian', 2, 'mechanic', ['urban', 'plain', 'village'], 'UAZ-452 utility van', 'Repairing local communications and vehicle faults', 'Radio and mechanical tools', .5, [['spares', 2], ['radio', 1]], true)
];
traffic.push(...moreTraffic);
for (const t of traffic) {
    if (!t.choices.includes('engage'))
        t.choices.push('engage');
    t.archetype ||= t.faction !== 'civilian' ? t.id === 'logistics' ? 'supply' : 'patrol' : t.id === 'produce' || t.id === 'commercial' || t.id === 'food-delivery' || t.id === 'tool-transport' ? 'cargo' : t.id === 'travelers' ? 'displaced' : 'personal';
    t.platform ||= /foot/i.test(t.vehicle) ? 'foot' : t.id === 'convoy' ? 'armored' : /truck/i.test(t.vehicle) ? 'truck' : 'car';
}
export function availableTraffic(s) { const hour = new Date(s.time * 60000).getUTCHours(), y = core.year(s), l = locationById[s.location]; return traffic.filter(t => t.spawn !== false && t.year <= y && y <= t.until && t.terrain.includes(l.terrain) && hour >= t.hours[0] && hour < t.hours[1] && (!t.locations.length || t.locations.includes(s.location)) && !(['nazran', 'slep'].includes(s.location) && t.faction !== 'civilian') && !(y === 1999 && t.faction === 'federal' && !['grozny', 'tolstoy', 'chervlennaya', 'shelkovskaya', 'gudermes'].includes(s.location)) && !(Object.entries(s.roads).some(([edge, closure]) => edge.split(':').includes(s.location) && closure.until > s.time) && ['bus', 'convoy', 'fuel-tanker'].includes(t.id))); }
export function targetChance(s, id, action) { const t = traffic.find(t => t.id === id); if (['pass', 'withdraw'].includes(action))
    return 1; const skills = s.profile.skills, intel = s.scouted[s.location + ':' + id] === core.day(s) ? .13 : 0, gun = core.activeWeapon(s.party[0]), armed = gun && gun.loaded > 0 ? .12 : 0; const injury = s.injuries.length * .04, fitness = (s.health + s.fatigue) / 200 * .12, companions = Math.min(.12, (s.party.length - 1) * .04), terrain = ['mountain', 'forest'].includes(locationById[s.location].terrain) ? .08 : 0, rep = Math.max(-.15, Math.min(.15, s.rep[t.faction] * .005)); const chance = action === 'engage' ? .2 + skills.combat * .055 + armed + intel + fitness + companions + terrain - t.count * .025 - t.resistance * .12 - injury : action === 'observe' ? .35 + skills.scouting * .07 + intel + terrain - injury : action === 'avoid' ? .45 + skills.survival * .05 + terrain + fitness - t.resistance * .1 : action === 'assist' ? .65 + skills.medical * .025 + rep : action === 'trade' || action === 'negotiate' ? .25 + skills.negotiation * .055 + skills.social * .035 + rep + companions - t.resistance * .1 - injury : .5; return s.debug ? 1 : Math.max(.05, Math.min(.95, chance)); }
