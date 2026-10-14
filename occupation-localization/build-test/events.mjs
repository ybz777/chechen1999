const vehicleEvents=[
  {
    "id": "road-vehicle-obstruction",
    "title": "A blocked road ahead",
    "narrative": "A temporary barrier or damaged road surface stops your journey. The vehicle remains yours and its condition is checked separately from route access.",
    "category": "Routes",
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "mountain"
    ],
    "year": 1999,
    "contexts": [
      "checkpoint",
      "outdoors",
      "street"
    ],
    "activities": [
      "travel"
    ],
    "roadKind": "obstruction",
    "weight": 0.5,
    "image": "/art/road-vehicle-obstruction.png",
    "choices": [
      {
        "label": "Wait for the temporary roadblock to clear",
        "effects": "vehicle:road-clear",
        "requires": "vehicle:roadblock",
        "minutes": 120
      },
      {
        "label": "Negotiate passage",
        "effects": "vehicle:road-negotiate",
        "requires": "vehicle:payable",
        "minutes": 15
      },
      {
        "label": "Pay the local passage charge · ₽80",
        "effects": "cash:-80,vehicle:road-clear",
        "requires": "cash:80,vehicle:payable",
        "minutes": 10
      },
      {
        "label": "Review a detour or a deliberate walking fallback",
        "effects": "",
        "minutes": 0
      }
    ]
  },
  {
    "id": "road-vehicle-breakdown",
    "title": "A mechanical stop",
    "narrative": "The vehicle develops a mechanical fault. A minor problem may allow cautious continuation; an immobilized vehicle needs assistance or may be left at its recorded roadside position.",
    "category": "Routes",
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest",
      "mountain"
    ],
    "year": 1999,
    "contexts": [
      "outdoors",
      "street"
    ],
    "activities": [
      "travel"
    ],
    "vehicleRequired": true,
    "roadKind": "mechanical",
    "weight": 0.25,
    "image": "/art/road-vehicle-breakdown.png",
    "choices": [
      {
        "label": "Check whether it can continue slowly",
        "effects": "vehicle:slow",
        "minutes": 15
      },
      {
        "label": "Review repair, abandonment and walking options",
        "effects": "",
        "minutes": 0
      }
    ]
  },
  {
    "id": "road-abandoned-vehicle",
    "title": "An unclaimed utility vehicle",
    "narrative": "A worn UAZ-469 stands near an old yard or roadside shelter. Its fuel, condition, locks and possible ownership complications must be checked before it can become yours.",
    "category": "Routes",
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest"
    ],
    "year": 1999,
    "contexts": [
      "workshop",
      "street",
      "outdoors"
    ],
    "activities": [
      "search",
      "travel"
    ],
    "once": true,
    "roadKind": "discovery",
    "weight": 0.3,
    "image": "/art/road-abandoned-vehicle.png",
    "choices": [
      {
        "label": "Inspect the vehicle and record its location",
        "effects": "vehicle:discovery",
        "minutes": 20
      },
      {
        "label": "Leave it undisturbed",
        "effects": "",
        "minutes": 3
      }
    ]
  },
  {
    "id": "road-civilian-ride",
    "title": "A driver heading to the next town",
    "narrative": "A period UAZ passenger van slows near your route. The driver has a fixed destination and may hear a paid or free request. Agreeing to a ride gives passage, not ownership.",
    "category": "Routes",
    "terrain": [
      "urban",
      "plain",
      "village",
      "forest"
    ],
    "year": 1999,
    "contexts": [
      "street",
      "outdoors"
    ],
    "activities": [
      "travel"
    ],
    "roadKind": "ride",
    "weight": 0.45,
    "image": "/art/road-civilian-ride.png",
    "choices": [
      {
        "label": "Ask where the driver is going",
        "effects": "vehicle:ride",
        "minutes": 5
      },
      {
        "label": "Continue with your existing journey",
        "effects": "",
        "minutes": 3
      }
    ]
  }
];
const cityEvents=[
  {
    "id": "city-apartment",
    "title": "Apartment behind a broken stair",
    "narrative": "In Grozny, a neighbor recognizes a partly collapsed apartment. A cupboard remains above a shifted landing.",
    "locations": [
      "grozny"
    ],
    "sitePatterns": [
      "shelter",
      "house",
      "street",
      "stairwell"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-apartment.png",
    "choices": [
      {
        "label": "Ask the neighbor about the room",
        "effects": "rep:civilian:1",
        "minutes": 10,
        "next": "cupboard"
      },
      {
        "label": "Check the landing cautiously",
        "effects": "",
        "minutes": 10,
        "skill": "scouting",
        "chance": 0.48,
        "next": "cupboard",
        "failureNext": "noise",
        "failure": "fatigue:-5"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "cupboard",
        "narrative": "The neighbor confirms the owner has left. A medicine tin and family papers lie beneath a winter coat.",
        "choices": [
          {
            "label": "Recover portable household supplies",
            "effects": "cache:coat:1;bandage:2;papers:1",
            "minutes": 20
          },
          {
            "label": "Take the papers to the neighbor",
            "effects": "rep:civilian:4,morale:3",
            "minutes": 10
          }
        ]
      },
      {
        "id": "noise",
        "narrative": "Loose concrete moves above the stair. The neighbor can help identify a safer room.",
        "choices": [
          {
            "label": "Accept help and recover the medicine tin",
            "effects": "cache:bandage:2",
            "minutes": 20
          },
          {
            "label": "Leave the place undisturbed",
            "effects": "",
            "minutes": 3
          }
        ]
      }
    ]
  },
  {
    "id": "city-basement",
    "title": "Water beneath the basement steps",
    "narrative": "In Argun, a basement doorway is open, but standing water conceals the lower floor.",
    "locations": [
      "argun"
    ],
    "sitePatterns": [
      "stairwell",
      "cellar",
      "house",
      "warehouse",
      "residential"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-basement.png",
    "choices": [
      {
        "label": "Search the dry shelves",
        "effects": "",
        "minutes": 15,
        "next": "shelves"
      },
      {
        "label": "Check the blocked back room",
        "effects": "",
        "minutes": 10,
        "skill": "survival",
        "chance": 0.45,
        "next": "backroom",
        "failure": "health:-4,fatigue:-6"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "shelves",
        "narrative": "Two shelves remain dry: food jars on one, a heavy household bundle on the other.",
        "choices": [
          {
            "label": "Take food and water",
            "effects": "cache:tin:3;water:2",
            "minutes": 10
          },
          {
            "label": "Recover the winter bundle",
            "effects": "cache:blanket:1;boots:1",
            "minutes": 10
          }
        ]
      },
      {
        "id": "backroom",
        "narrative": "The room contains a wrapped reserve of dry food and cloth.",
        "choices": [
          {
            "label": "Collect the dry reserve",
            "effects": "cache:tin:4;cloth:3;matches:2",
            "minutes": 20
          },
          {
            "label": "Leave the place undisturbed",
            "effects": "",
            "minutes": 3
          }
        ]
      }
    ]
  },
  {
    "id": "city-workshop",
    "title": "Drawers in an abandoned workshop",
    "narrative": "A Gudermes repair shop is deserted. Open shelves hold spare fittings; a locked drawer bears the former mechanic’s initials.",
    "locations": [
      "gudermes"
    ],
    "sitePatterns": [
      "workshop",
      "repair",
      "garage",
      "warehouse"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-workshop.png",
    "choices": [
      {
        "label": "Sort the open shelves",
        "effects": "cache:spares:3;scrap:4",
        "minutes": 20
      },
      {
        "label": "Look for the owner’s inventory notes",
        "effects": "",
        "minutes": 10,
        "next": "notes",
        "skill": "scouting",
        "chance": 0.6,
        "failure": "fatigue:-4"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "notes",
        "narrative": "The notes identify a toolkit stored for a worker now living near the railway.",
        "choices": [
          {
            "label": "Recover the toolkit for trade",
            "effects": "cache:toolkit:1;wire:3,morale:-2",
            "minutes": 10
          },
          {
            "label": "Mark the owner’s claim and ask for a spare part",
            "effects": "cache:spares:1,rep:civilian:3",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-store-room",
    "title": "A sealed farm storeroom",
    "narrative": "At Tolstoy-Yurt’s Farm Store, the seller points to an obstructed rear room. A second person would make checking it less risky.",
    "locations": [
      "tolstoy"
    ],
    "sitePatterns": [
      "farm store"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-store-room.png",
    "choices": [
      {
        "label": "Ask for help from the storekeeper",
        "effects": "",
        "minutes": 10,
        "next": "room",
        "requires": "rep:civilian:2"
      },
      {
        "label": "Record the room for a later visit",
        "effects": "quest:city-store-room-lead:1",
        "minutes": 10
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "room",
        "narrative": "The seller moves the light obstruction and offers a share of undamaged store goods.",
        "choices": [
          {
            "label": "Take provisions instead of cash",
            "effects": "cache:bread:3;tin:2",
            "minutes": 10
          },
          {
            "label": "Accept payment for the work",
            "effects": "cash:65,rep:civilian:2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-store-room-return",
    "title": "Return to the farm storeroom",
    "narrative": "The storekeeper recognizes your earlier note. The back room can now be checked together.",
    "locations": [
      "tolstoy"
    ],
    "sitePatterns": [
      "farm store"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-store-room-return.png",
    "choices": [
      {
        "label": "Help sort the remaining goods",
        "effects": "cache:cloth:3;soap:2,quest:city-store-room-lead:2",
        "minutes": 25
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [],
    "questRequired": "city-store-room-lead",
    "questMinimum": 1
  },
  {
    "id": "city-lada",
    "title": "Personal luggage in a damaged Lada",
    "narrative": "A damaged Lada stands outside an Achkhoy-Martan public building. Its luggage still carries a household name.",
    "locations": [
      "achkhoy"
    ],
    "sitePatterns": [
      "street",
      "square",
      "store",
      "shop"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-lada.png",
    "choices": [
      {
        "label": "Inspect the luggage label",
        "effects": "",
        "minutes": 10,
        "next": "luggage"
      },
      {
        "label": "Check the driver’s tool bag",
        "effects": "cache:spares:1;wire:2",
        "minutes": 15
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "luggage",
        "narrative": "A volunteer knows the family. Their clean blanket and papers are intact.",
        "choices": [
          {
            "label": "Return the belongings through the volunteer",
            "effects": "rep:civilian:4,morale:4",
            "minutes": 10
          },
          {
            "label": "Keep the abandoned blanket",
            "effects": "cache:blanket:1,morale:-3,rep:civilian:-2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-bundle",
    "title": "A wrapped supply bundle",
    "narrative": "At Samashki’s forest edge, a cloth-wrapped bundle rests beside a marked footpath. A note names a nearby household.",
    "locations": [
      "samashki"
    ],
    "sitePatterns": [
      "forest",
      "path",
      "orchard"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-bundle.png",
    "choices": [
      {
        "label": "Read the note before opening it",
        "effects": "",
        "minutes": 10,
        "next": "note"
      },
      {
        "label": "Leave the household’s bundle",
        "effects": "rep:civilian:1",
        "minutes": 2
      }
    ],
    "stages": [
      {
        "id": "note",
        "narrative": "The note says surplus food is for travelers; the wool blanket is reserved for a family.",
        "choices": [
          {
            "label": "Take only the offered food",
            "effects": "cache:bread:2;tin:1",
            "minutes": 10
          },
          {
            "label": "Carry everything away",
            "effects": "cache:bread:2;tin:1;blanket:1,rep:civilian:-3,morale:-2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-shop-owner",
    "title": "The shop’s back room",
    "narrative": "In Shali, a shop owner beside the school shelter watches you examine the rear shelves. Several dented cans may still be usable.",
    "locations": [
      "shali"
    ],
    "sitePatterns": [
      "shop",
      "market",
      "shelter"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-shop-owner.png",
    "choices": [
      {
        "label": "Offer to help sort the goods",
        "effects": "",
        "minutes": 10,
        "skill": "social",
        "chance": 0.65,
        "next": "share",
        "failure": "rep:civilian:-1"
      },
      {
        "label": "Pay for a mixed bundle",
        "effects": "cash:-70,cache:tin:2;soap:2",
        "minutes": 10,
        "requires": "cash:70"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "share",
        "narrative": "The owner offers food or an introduction to a private equipment contact.",
        "choices": [
          {
            "label": "Accept two cans and water",
            "effects": "cache:tin:2;water:1,rep:civilian:2",
            "minutes": 10
          },
          {
            "label": "Ask for the introduction",
            "effects": "contact:shali-rare:1,rep:civilian:1",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-cabinet",
    "title": "An overlooked clinic cabinet",
    "narrative": "The Grozny clinic is short of hands. A sealed cabinet must be checked against a handwritten stock list.",
    "locations": [
      "grozny"
    ],
    "sitePatterns": [
      "hospital",
      "clinic",
      "medical"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-cabinet.png",
    "choices": [
      {
        "label": "Help check the labeled packets",
        "effects": "",
        "minutes": 10,
        "skill": "medical",
        "chance": 0.6,
        "next": "packets",
        "failure": "fatigue:-3"
      },
      {
        "label": "Leave the clinic staff to their work",
        "effects": "",
        "minutes": 2
      }
    ],
    "stages": [
      {
        "id": "packets",
        "narrative": "Most packets are intact. The staff can spare dressings or reward your time.",
        "choices": [
          {
            "label": "Choose usable dressings",
            "effects": "cache:bandage:4;gauze:3",
            "minutes": 10
          },
          {
            "label": "Ask for compensation",
            "effects": "cash:70,rep:civilian:1",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-checkpoint-office",
    "title": "A deserted checkpoint office",
    "narrative": "At Chervlennaya’s checkpoint, an unused side office contains a clerk’s papers and supply boxes. An active guard watches the doorway.",
    "locations": [
      "chervlennaya"
    ],
    "sitePatterns": [
      "checkpoint"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-checkpoint-office.png",
    "choices": [
      {
        "label": "Ask permission to examine the papers",
        "effects": "",
        "minutes": 10,
        "skill": "social",
        "chance": 0.55,
        "next": "office",
        "failure": "rep:federal:-2"
      },
      {
        "label": "Ask only about the next road",
        "effects": "quest:city-checkpoint-route:1",
        "minutes": 10
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "office",
        "narrative": "The guard sets aside blank forms and ordinary field stores; weapons remain under guard.",
        "choices": [
          {
            "label": "Copy the detour information",
            "effects": "quest:city-checkpoint-route:1,rep:federal:1",
            "minutes": 10
          },
          {
            "label": "Accept a small supply allocation",
            "effects": "cache:ration:2;bandage:2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-stash-lead",
    "title": "A shepherd’s uncertain cache lead",
    "narrative": "In Vedeno, a shepherd describes a forestry shelter beyond the main paths. He will give details for cloth or a modest payment.",
    "locations": [
      "vedeno"
    ],
    "sitePatterns": [
      "market",
      "path",
      "square"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-stash-lead.png",
    "choices": [
      {
        "label": "Exchange clean cloth for directions",
        "effects": "item:cloth:-1,unlock:cache:1",
        "minutes": 10,
        "requires": "item:cloth:1",
        "skill": "negotiation",
        "chance": 0.72,
        "failure": "item:cloth:-1,quest:city-cache-rumor:1"
      },
      {
        "label": "Pay for a careful explanation",
        "effects": "cash:-40,unlock:cache:1",
        "minutes": 10,
        "requires": "cash:40",
        "skill": "social",
        "chance": 0.62,
        "failure": "cash:-40,quest:city-cache-rumor:1"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": []
  },
  {
    "id": "city-food-seller",
    "title": "A traveling food cart",
    "narrative": "A woman has stopped beside the Farm Store with bread, cans and bottled water. She is leaving before the afternoon road traffic.",
    "locations": [
      "tolstoy",
      "shelkovskaya",
      "chervlennaya",
      "kurchaloy"
    ],
    "sitePatterns": [
      "farm store",
      "market",
      "store",
      "barn",
      "depot",
      "bakery",
      "square"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.2,
    "hours": [
      8,
      17
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-food-seller.png",
    "choices": [
      {
        "label": "Ask to see her current stock",
        "effects": "trader:city-food:1",
        "minutes": 3
      },
      {
        "label": "Ask about local food prices and move on",
        "effects": "quest:city-food-prices:1",
        "minutes": 5
      }
    ],
    "stages": [],
    "traderEvent": true
  },
  {
    "id": "city-medical-seller",
    "title": "A medical supplier at the dispensary",
    "narrative": "A traveling supplier is comparing sealed dressings with the local clinic’s order. Surplus packets are available for a short visit.",
    "locations": [
      "grozny",
      "tolstoy",
      "nazran"
    ],
    "sitePatterns": [
      "clinic",
      "medical",
      "hospital",
      "farm store"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      8,
      18
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-medical-seller.png",
    "choices": [
      {
        "label": "Ask to trade for medical stock",
        "effects": "trader:city-medical:1",
        "minutes": 3
      },
      {
        "label": "Check the labels with the clinic staff",
        "effects": "rep:civilian:1",
        "minutes": 8
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [],
    "traderEvent": true
  },
  {
    "id": "city-clothing-seller",
    "title": "Used coats beside the market gate",
    "narrative": "A used-clothing seller has hung several winter coats near the market gate. Some seams are repaired; the prices reflect that.",
    "locations": [
      "nazran",
      "slep",
      "achkhoy",
      "kurchaloy",
      "tolstoy"
    ],
    "sitePatterns": [
      "market",
      "store",
      "square",
      "depot",
      "shop",
      "bakery"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      9,
      17
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-clothing-seller.png",
    "choices": [
      {
        "label": "Browse the seller’s actual stock",
        "effects": "trader:city-clothing:1",
        "minutes": 3
      },
      {
        "label": "Help fold the household donations",
        "effects": "rep:civilian:2",
        "minutes": 12
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [],
    "traderEvent": true
  },
  {
    "id": "city-surplus-seller",
    "title": "A restricted surplus appointment",
    "narrative": "A surplus intermediary at the northern depot has a small allocation of dated equipment. Access depends on standing and trust.",
    "locations": [
      "tolstoy",
      "chervlennaya",
      "gudermes"
    ],
    "sitePatterns": [
      "checkpoint",
      "store",
      "depot"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 0.5,
    "hours": [
      9,
      17
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-surplus-seller.png",
    "choices": [
      {
        "label": "Request a temporary trading visit",
        "effects": "trader:city-surplus:1",
        "minutes": 5,
        "requires": "rep:federal:2"
      },
      {
        "label": "Ask about the next public allocation",
        "effects": "quest:city-surplus-lead:1",
        "minutes": 10
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [],
    "traderEvent": true
  },
  {
    "id": "city-arms-lead",
    "title": "A guarded arms contact lead",
    "narrative": "At Grozny’s market, a shopkeeper hints at a private equipment contact. He will not promise a meeting.",
    "locations": [
      "grozny"
    ],
    "sitePatterns": [
      "market",
      "shop"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 0.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-arms-lead.png",
    "choices": [
      {
        "label": "Explain your need and negotiate an introduction",
        "effects": "contact:grozny-rare:1",
        "minutes": 15,
        "skill": "negotiation",
        "chance": 0.25,
        "failure": "quest:city-arms-rumor:1"
      },
      {
        "label": "Pay for a checked address",
        "effects": "cash:-60,contact:grozny-rare:1",
        "minutes": 10,
        "requires": "cash:60",
        "skill": "social",
        "chance": 0.35,
        "failure": "cash:-60,quest:city-arms-rumor:1"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": []
  },
  {
    "id": "city-cargo-seller",
    "title": "A merchant unloading crates",
    "narrative": "In Gudermes, a cargo merchant has stopped while a warehouse crew checks his delivery. He can trade tools and household stock before departing.",
    "locations": [
      "gudermes",
      "argun",
      "tolstoy"
    ],
    "sitePatterns": [
      "warehouse",
      "store",
      "rail",
      "market",
      "factory"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      8,
      18
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-cargo-seller.png",
    "choices": [
      {
        "label": "Ask to trade before he leaves",
        "effects": "trader:city-cargo:1",
        "minutes": 3
      },
      {
        "label": "Help the crew carry a crate",
        "effects": "cash:35,fatigue:-4",
        "minutes": 15
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [],
    "traderEvent": true
  },
  {
    "id": "city-bargain",
    "title": "A low-priced winter bundle",
    "narrative": "A Shali seller offers a winter bundle cheaply because a patched coat and worn bag take too much stall space. The condition is visible.",
    "locations": [
      "shali",
      "argun",
      "urus"
    ],
    "sitePatterns": [
      "market",
      "shop",
      "shelter",
      "courtyard",
      "factory"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-bargain.png",
    "choices": [
      {
        "label": "Inspect the seams first",
        "effects": "",
        "minutes": 10,
        "skill": "scouting",
        "chance": 0.65,
        "next": "inspection",
        "failureNext": "worn",
        "failure": ""
      },
      {
        "label": "Refuse the offer politely",
        "effects": "",
        "minutes": 2
      }
    ],
    "stages": [
      {
        "id": "inspection",
        "narrative": "The seams are sound despite repairs. The seller offers the bundle for ₽100.",
        "choices": [
          {
            "label": "Buy the inspected bundle",
            "effects": "cash:-100,cache:coat:1;bag:1",
            "minutes": 10,
            "requires": "cash:100"
          },
          {
            "label": "Leave the place undisturbed",
            "effects": "",
            "minutes": 3
          }
        ]
      },
      {
        "id": "worn",
        "narrative": "The bag strap is frayed. The seller offers only the repairable coat for ₽45.",
        "choices": [
          {
            "label": "Buy the patched coat",
            "effects": "cash:-45,cache:coat:1",
            "minutes": 10,
            "requires": "cash:45"
          },
          {
            "label": "Leave the place undisturbed",
            "effects": "",
            "minutes": 3
          }
        ]
      }
    ]
  },
  {
    "id": "city-family",
    "title": "A family checking transport lists",
    "narrative": "At Nazran’s relief transport point, a displaced family cannot find one relative on the arrival list. They also need drinking water.",
    "locations": [
      "nazran"
    ],
    "sitePatterns": [
      "bus",
      "station",
      "square",
      "camp",
      "transport"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-family.png",
    "choices": [
      {
        "label": "Share clean water and ask what they know",
        "effects": "item:water:-1,rep:civilian:3",
        "minutes": 10,
        "requires": "item:water:1",
        "next": "names"
      },
      {
        "label": "Help compare the arrival lists",
        "effects": "",
        "minutes": 15,
        "next": "names"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "names",
        "narrative": "A volunteer recognizes a similar surname on yesterday’s list at Sleptsovsk.",
        "choices": [
          {
            "label": "Write down the lead for the family",
            "effects": "quest:city-family-route:1,rep:civilian:3",
            "minutes": 10
          },
          {
            "label": "Carry a note to the relief contact later",
            "effects": "quest:city-family-note:1,rep:civilian:2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-mechanic",
    "title": "A mechanic waiting for a hose fitting",
    "narrative": "Ruslan’s Argun workshop needs vehicle spares to finish a household van repair. He offers payment and a later service introduction.",
    "locations": [
      "argun"
    ],
    "sitePatterns": [
      "workshop",
      "repair",
      "garage",
      "factory"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-mechanic.png",
    "choices": [
      {
        "label": "Give the needed vehicle spare",
        "effects": "item:spares:-1,cash:85,quest:city-mechanic-work:1",
        "minutes": 10,
        "requires": "item:spares:1"
      },
      {
        "label": "Ask which part is still missing",
        "effects": "quest:city-mechanic-request:1",
        "minutes": 4
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": []
  },
  {
    "id": "city-wounded",
    "title": "A wounded traveler by the medical room",
    "narrative": "At Shatoy’s medical room, a traveler has a dressed but leaking wound. A clinic volunteer asks for help while she fetches water.",
    "locations": [
      "shatoy",
      "vedeno",
      "itum"
    ],
    "sitePatterns": [
      "medical",
      "clinic"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-wounded.png",
    "choices": [
      {
        "label": "Use a sterile bandage and assess the wound",
        "effects": "item:bandage:-1,rep:civilian:4,morale:3",
        "minutes": 10,
        "requires": "item:bandage:1",
        "skill": "medical",
        "chance": 0.6,
        "next": "traveler",
        "failure": "item:bandage:-1,rep:civilian:1"
      },
      {
        "label": "Call the clinic volunteer and stay with him",
        "effects": "rep:civilian:2",
        "minutes": 15,
        "next": "traveler"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "traveler",
        "narrative": "The traveler describes a washed-out path and thanks you for staying.",
        "choices": [
          {
            "label": "Record his route warning",
            "effects": "quest:city-wounded-route:1",
            "minutes": 10
          },
          {
            "label": "Accept only his thanks",
            "effects": "morale:2",
            "minutes": 2
          }
        ]
      }
    ]
  },
  {
    "id": "city-courier",
    "title": "Two accounts of the same road",
    "narrative": "At Urus-Martan’s courtyard well, a courier contradicts yesterday’s market rumor. His information may be newer, but he has not traveled the entire road.",
    "locations": [
      "urus"
    ],
    "sitePatterns": [
      "bus",
      "station",
      "market",
      "square",
      "courtyard"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-courier.png",
    "choices": [
      {
        "label": "Ask what he actually witnessed",
        "effects": "",
        "minutes": 10,
        "skill": "social",
        "chance": 0.65,
        "next": "source",
        "failure": "quest:city-courier-rumor:1"
      },
      {
        "label": "Pay for his written notes",
        "effects": "cash:-30,quest:city-courier-notes:1",
        "minutes": 10,
        "requires": "cash:30"
      },
      {
        "label": "Leave the place undisturbed",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "source",
        "narrative": "He saw a closed freight gate but has no evidence that the public road is blocked.",
        "choices": [
          {
            "label": "Record the limited, reliable detail",
            "effects": "quest:city-courier-verified:1",
            "minutes": 10
          },
          {
            "label": "Share the correction with nearby travelers",
            "effects": "rep:civilian:2",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-guide",
    "title": "A guide with an unverified shortcut",
    "narrative": "At Nozhay-Yurt’s pasture trail, a guide offers a shortcut to a forestry shelter. A resident says his directions have sometimes been incomplete.",
    "locations": [
      "nozhay"
    ],
    "sitePatterns": [
      "market",
      "path",
      "square",
      "trail",
      "hill"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-guide-v2.png",
    "choices": [
      {
        "label": "Ask the resident to verify the landmarks",
        "effects": "",
        "minutes": 10,
        "skill": "scouting",
        "chance": 0.55,
        "next": "landmarks",
        "failure": "quest:city-guide-unverified:1"
      },
      {
        "label": "Decline the uncertain shortcut",
        "effects": "morale:1",
        "minutes": 2
      }
    ],
    "stages": [
      {
        "id": "landmarks",
        "narrative": "The landmarks match a longer, established footpath rather than the promised shortcut.",
        "choices": [
          {
            "label": "Record the safe shelter lead",
            "effects": "unlock:cache:1,quest:city-guide-checked:1",
            "minutes": 10
          },
          {
            "label": "Thank the resident and keep your route",
            "effects": "rep:civilian:1",
            "minutes": 10
          }
        ]
      }
    ]
  },
  {
    "id": "city-effects",
    "title": "A satchel left at the relief desk",
    "narrative": "A satchel at Sleptsovsk’s relief desk holds a family photograph and an inexpensive watch. The desk volunteer is looking for its owner.",
    "locations": [
      "slep"
    ],
    "sitePatterns": [
      "camp",
      "relief",
      "shelter"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 1.4,
    "hours": [
      7,
      19
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-effects.png",
    "choices": [
      {
        "label": "Return the satchel to the volunteer",
        "effects": "rep:civilian:3,morale:3",
        "minutes": 5
      },
      {
        "label": "Keep the watch and leave the papers",
        "effects": "cache:watch:1,rep:civilian:-3,morale:-3",
        "minutes": 5
      }
    ],
    "stages": []
  },
  {
    "id": "city-night",
    "title": "Movement by the river lane",
    "narrative": "At Argun after dark, movement near the bridge turns out to be people carrying sacks. Their destination remains unclear.",
    "locations": [
      "argun"
    ],
    "sitePatterns": [
      "bridge",
      "river",
      "street"
    ],
    "category": "Exploration",
    "terrain": [
      "urban",
      "village",
      "plain",
      "forest",
      "mountain",
      "camp"
    ],
    "year": 1999,
    "weight": 0.6,
    "hours": [
      19,
      24
    ],
    "once": true,
    "activities": [
      "search"
    ],
    "contexts": [
      "street",
      "market",
      "shelter",
      "clinic",
      "workshop",
      "checkpoint",
      "outdoors"
    ],
    "image": "/art/city-night.png",
    "choices": [
      {
        "label": "Observe from the lit end of the lane",
        "effects": "",
        "minutes": 15,
        "skill": "scouting",
        "chance": 0.5,
        "next": "carriers",
        "failure": "fatigue:-3"
      },
      {
        "label": "Avoid the dark approach",
        "effects": "",
        "minutes": 3
      }
    ],
    "stages": [
      {
        "id": "carriers",
        "narrative": "The carriers are residents moving dry food away from a leaking roof. They ask for a hand with one sack.",
        "choices": [
          {
            "label": "Help carry the sack",
            "effects": "cache:bread:2,rep:civilian:2,fatigue:-4",
            "minutes": 15
          },
          {
            "label": "Leave them to their work",
            "effects": "",
            "minutes": 2
          }
        ]
      }
    ]
  }
];
// Each row is a separate authored situation. All rows participate in the live event pool.
// Effects are interpreted by the engine; requirements are checked before any time or item is spent.
const rows = `
Civilians|urban,village|1999|The locked stairwell|An elderly resident will not open the communal shelter until you leave your weapon outside.|Leave a food parcel>item:bread:-1,rep:civilian:3,morale:5?item:bread:1;Offer to repair the latch>fatigue:-8,rep:civilian:2;Move on>morale:-1
Civilians|urban|1999|A stove without a flue|A family has lit a stove in a sealed room. Smoke is pooling above a sleeping child.|Clear the blocked vent>health:-3,rep:civilian:4,morale:4;Warn them from the doorway>rep:civilian:1
Civilians|village|1999|The last orchard|A farmer asks you to carry a sack before the road closes. He can spare bread but no money.|Carry the sack>fatigue:-12,item:bread:2,rep:civilian:2;Ask for directions>unlock:cache:1
Civilians|urban,camp|1999|A school in the cellar|A teacher needs cloth to make a curtain separating the makeshift classroom from the sick room.|Give clean cloth>item:cloth:-1,rep:civilian:3?item:cloth:1;Read with the children>morale:8,fatigue:-4
Civilians|urban|1999|The collapsed balcony|A resident points at a medicine box above a damaged stair. The concrete moves underfoot.|Risk the climb>item:medkit:1,health:-7,rep:civilian:2;Mark the danger>rep:civilian:1
Civilians|village,plain|1999|The missing cow|A household asks for help finding its only cow before sunset. Tracks lead away from the road.|Follow the tracks>fatigue:-10,item:bread:2,rep:civilian:3;Leave them your rope>item:rope:-1,rep:civilian:4?item:rope:1
Civilians|urban|1999|The burned register|A clerk is drying fragments of residents' records. One page may identify a family at the camp.|Deliver a legible page>quest:register:1,rep:civilian:2;Help sort the ash>fatigue:-5,morale:3
Civilians|village,forest|1999|A roof before rain|A woman and her brother need a tarpaulin held while they secure their roof.|Help with the work>fatigue:-10,rep:civilian:3,health:3;Donate salvaged metal>item:scrap:-1,rep:civilian:4?item:scrap:1
Civilians|urban|1999|The disputed well|Two households accuse each other of taking too much water. A third family has none.|Share your water>item:water:-1,rep:civilian:4?item:water:1;Organize a queue>fatigue:-4,rep:civilian:2
Civilians|camp|1999|Names on a blanket|A volunteer lists arrivals on cloth. She asks whether you will help check the tents.|Check the names>quest:camp-list:1,rep:civilian:3;Contribute a blanket>item:blanket:-1,rep:civilian:5?item:blanket:1
Displacement|camp,urban|1999|A letter to Nazran|A displaced woman presses a sealed letter into your hand. Her sister may be in Nazran.|Accept delivery>item:letter:1,quest:letter:1;Decline gently>morale:-1
Displacement|camp|1999|The unheated tent|A family has fuel but no pot to melt snow safely.|Lend your cooking pot>item:pot:-1,rep:civilian:4?item:pot:1;Bring clean water>item:water:-1,rep:civilian:3?item:water:1
Displacement|urban,village|1999|A house with two owners|Returning residents find another displaced family in their home. Both need shelter.|Arrange shared rooms>fatigue:-8,rep:civilian:4;Pay for alternative lodging>cash:-120,rep:civilian:5?cash:120
Displacement|plain,camp|1999|The overfilled minibus|A driver offers a seat, but a family would have to separate to take it.|Buy the family a seat>cash:-150,rep:civilian:4?cash:150;Help tie their luggage>fatigue:-5,rep:civilian:1
Displacement|urban|1999|The photograph in rubble|A photograph lies beside a half-buried suitcase. A neighbor recognizes the people.|Return the photograph>rep:civilian:3,morale:4;Search the abandoned suitcase>item:coat:1,morale:-3
Displacement|camp|1999|An aid list correction|A household was omitted from the ration list because a name was copied incorrectly.|Find the volunteer>fatigue:-6,rep:civilian:3;Share bread immediately>item:bread:-1,rep:civilian:4?item:bread:1
Displacement|village,forest|1999|A path to the border|A family is afraid to use the main road. A guide describes a longer western footpath.|Record the directions>quest:border-path:1,morale:2;Escort them to shelter>fatigue:-15,rep:civilian:5
Displacement|camp|2002|Pressure to return|Camp residents discuss demands to leave despite uncertainty about their homes. A volunteer asks you to record damage.|Take their testimony>quest:damage-record:1,rep:civilian:4;Help pack medical supplies>fatigue:-5,item:bandage:1
Displacement|urban,village|1999|The empty nursery|A parent asks you to retrieve a child's blanket from an abandoned flat.|Retrieve the blanket>item:blanket:1,health:-3,rep:civilian:3;Offer your own blanket>item:blanket:-1,rep:civilian:5?item:blanket:1
Displacement|camp,urban|1999|A separated grandmother|A boy knows only the name of the street where his grandmother lived.|Ask the camp registrar>quest:grandmother:1,rep:civilian:2;Help him find a safe adult>rep:civilian:3,morale:3
Routes|urban,plain|1999|The bridge inspection|A displaced mason warns that the next bridge's deck has shifted.|Pay for his detour map>cash:-50,quest:detour:1?cash:50;Inspect from a distance>fatigue:-5,quest:detour:1
Routes|mountain|1999|Stones on the bend|Fresh rocks have fallen across the gorge road. A cart cannot pass.|Clear a footpath>fatigue:-15,item:scrap:1;Wait below the slope>fatigue:5,morale:-2
Routes|plain,village|1999|A field of warning stakes|A path leaves the road, but weathered stakes suggest unexploded ordnance.|Return to the marked road>fatigue:-6,morale:2;Warn approaching travelers>rep:civilian:3,fatigue:-4
Routes|forest|1999|The severed footbridge|Only a cable remains across the stream. A better crossing lies upstream.|Use a secured rope>fatigue:-6?item:rope:1;Walk upstream>fatigue:-14
Routes|urban|1999|The flooded underpass|Water hides the depth of a damaged road. An intact stair leads around it.|Take the stair route>fatigue:-7;Salvage the dry railing>item:scrap:2,fatigue:-14
Routes|mountain|1999|A fading trail marker|A painted mark leads toward a winter path, another toward a steep ravine.|Check the compass>quest:ridge-route:1?item:compass:1;Backtrack in daylight>fatigue:-12
Routes|plain|1999|The washed-out culvert|A truck is stranded where the road has subsided.|Help the driver unload>fatigue:-12,item:fuel:2,rep:civilian:2;Trade information>quest:detour:1
Routes|urban|1999|The rail-yard gate|A locked gate blocks a sheltered route between warehouses. A worker knows a side entrance.|Offer food for guidance>item:bread:-1,quest:rail-path:1?item:bread:1;Follow the perimeter>fatigue:-10
Routes|forest,village|1999|A creek after rain|The stepping stones are covered. A shepherd suggests waiting for the water to recede.|Wait at the bank>fatigue:8;Build a crossing with scrap>item:scrap:-2,fatigue:-10?item:scrap:2
Routes|mountain|1999|The narrow ledge|A frightened pack animal blocks the only trail. Its owner cannot turn it.|Calm and guide the animal>fatigue:-8,rep:civilian:3;Return to the lower trail>fatigue:-16
Federal|plain,urban|1999|Documents at the barrier|A federal checkpoint guard asks for identity papers and your destination.|Show identity papers>rep:federal:1?item:papers:1;Wait for an interpreter>fatigue:-8;Attempt a bribe>cash:-100,rep:federal:-1?cash:100
Federal|urban|1999|A patrol's question|Federal soldiers ask whether the next building is occupied. You saw civilians there.|Explain the civilian shelter>rep:civilian:3,rep:federal:1;Avoid answering>rep:federal:-2,morale:-1
Federal|plain|1999|A stalled federal truck|A military driver looks for a mechanic. The roadside feels exposed.|Offer tools and labor>fatigue:-12,item:ration:1,rep:federal:3?item:toolkit:1;Keep moving>fatigue:-3
Federal|urban,plain|1999|The confiscation threat|A guard considers taking your medical kit. You can appeal to the medic nearby.|Ask the medic to intervene>rep:federal:1,fatigue:-8;Leave a bandage voluntarily>item:bandage:-1,rep:federal:2?item:bandage:1
Federal|plain,village|1999|A checkpoint delivery|An officer offers a small payment for bringing water to the next post.|Accept a limited task>quest:federal-water:1,rep:federal:2;Refuse affiliation>morale:2
Federal|urban|1999|The abandoned guard room|A former federal post contains a locked footlocker and discarded ration wrappers.|Recover military supplies>loot:federal:1,fatigue:-8;Search only the papers>item:map:1,quest:post-record:1
Federal|plain|1999|The curfew warning|A patrol says the road will close at dusk. A shed could shelter travelers.|Shelter until morning>fatigue:20,morale:-2;Ask for a daylight route>quest:detour:1,rep:federal:1
Federal|urban,village|1999|A field medic's shortage|A federal medic will trade clean dressings for civilian soap.|Trade soap>item:soap:-1,item:bandage:2,rep:federal:2?item:soap:1;Discuss evacuation routes>quest:medical-route:1
Federal|plain,urban|1999|The suspect radio|A receiver draws suspicion at a post. It cannot transmit, but the guard is unsure.|Demonstrate the receiver>rep:federal:1?item:radio:1;Wait while it is checked>fatigue:-10
Federal|urban,plain|1999|A federal introduction|A supply clerk discusses eventual affiliation. Trust must be earned first.|Request a formal introduction>offer:federal:1;Remain independent>morale:3
Separatist|forest,mountain|1999|The woodland sentry|An armed lookout associated with an Ichkerian group challenges your presence.|Explain your civilian route>rep:ichkeria:1;Retreat openly>fatigue:-8
Separatist|mountain|1999|A wounded courier|A courier from a separatist network asks for a clean dressing.|Give a bandage>item:bandage:-1,rep:ichkeria:3?item:bandage:1;Point toward a clinic>rep:ichkeria:1
Separatist|forest|1999|A concealed supply trail|A guide offers access to a trail if you bring food, but asks you not to reveal it.|Give bread>item:bread:-1,unlock:cache:1,rep:ichkeria:2?item:bread:1;Decline the arrangement>morale:1
Separatist|mountain,village|1999|An argument over a cache|Two armed men dispute ownership of supplies hidden near a civilian house.|Suggest moving away from homes>rep:civilian:3,rep:ichkeria:1;Leave quietly>fatigue:-4
Separatist|forest|1999|A rifle without cartridges|A separatist intermediary has an AKM but needs medicine more than another weapon.|Barter a medical kit>item:medkit:-1,item:akm:1,rep:ichkeria:2?item:medkit:1;Refuse the weapon>morale:2
Separatist|mountain|1999|The partisan messenger|A guide offers an introduction to a local separatist network; it would commit no immediate allegiance.|Hear the terms>offer:ichkeria:1;Decline the invitation>morale:3
Separatist|forest,mountain|1999|A marked ammunition tin|A hidden tin is marked 7.62. There is no indication of who left it.|Recover the sealed cartridges>item:762x39:12,fatigue:-6;Leave the cache alone>morale:2
Separatist|mountain|1999|The shelter's condition|Armed men offer a heated room if you help carry supplies to a nearby house.|Carry ordinary provisions>fatigue:-12,fatigue:20,rep:ichkeria:2;Sleep outside the settlement>fatigue:8,health:-3
Local|urban,village|2000|The local intermediary|A pro-Moscow intermediary says his network can arrange access, but asks about your past contacts.|Discuss a limited civilian delivery>quest:local-delivery:1,rep:local:2;Decline involvement>morale:2
Local|urban|2000|New guards at the office|A local formation now controls the administrative entrance. Yesterday's permission is no guarantee.|Ask for written permission>rep:local:1,fatigue:-6;Use the public clinic instead>cash:-40,health:5?cash:40
Local|village|2000|A rebuilding promise|A local official requests labor on a civilian water line. Residents distrust the promised payment.|Repair the water line>fatigue:-15,cash:80,rep:local:2,rep:civilian:2;Donate wire>item:wire:-1,rep:civilian:3?item:wire:1
Local|urban,village|2001|A network invitation|A local pro-Moscow contact offers an introduction after you have helped residents.|Request the terms>offer:local:1;Keep civilian ties>rep:civilian:2
Commerce|urban,camp|1999|The cloth merchant|A trader has clean bandages but cannot find wrapping material.|Barter cloth for bandages>item:cloth:-2,item:bandage:2?item:cloth:2;Buy one dressing>cash:-55,item:bandage:1?cash:55
Commerce|urban,village|1999|A mechanic's bench|A mechanic can recover usable spares from a ruined engine if someone helps lift it.|Assist him>fatigue:-15,item:spares:1,quest:mechanic:1;Pay for spare parts>cash:-180,item:spares:1?cash:180
Commerce|urban|1999|The skeptical pharmacist|A pharmacist asks why you need medicine. A rumor about stolen stock has made her wary.|Describe your injuries>cash:-180,item:medkit:1?cash:180;Earn trust carrying boxes>fatigue:-12,rep:civilian:2
Commerce|camp,urban|1999|The tea stall|A kettle boils behind a patched curtain. The owner hears news from travelers.|Buy tea and listen>cash:-25,morale:8,quest:rumor:1?cash:25;Share tea leaves>item:tea:-1,rep:civilian:2?item:tea:1
Commerce|forest,village|1999|The hidden specialist|A discreet trader will meet customers who know the forestry shelter. A scrap of directions changes hands.|Remember the meeting place>unlock:cache:1,quest:specialist:1;Sell the mechanical watch>item:watch:-1,cash:300?item:watch:1
Commerce|urban|1999|A false purity claim|A vendor calls dirty water safe. The sediment says otherwise.|Warn other buyers>rep:civilian:2;Filter a purchased bottle>cash:-5,item:water:1?item:filter:1,cash:5
Commerce|village,plain|1999|The seed bargain|A farmer will exchange dried food for a working hand tool.|Trade the axe>item:axe:-1,item:rice:4?item:axe:1;Help repair a fence>fatigue:-12,item:bread:1
Commerce|urban|1999|The radio repair shop|A repairer offers news and a refurbished receiver in exchange for copper wire.|Barter wire and cash>item:wire:-2,cash:-150,item:radio:1?item:wire:2,cash:150;Help sort batteries>fatigue:-6,item:battery:2
Medicine|urban,camp|1999|A fever in the queue|A camp volunteer has a fever and cannot finish distributing supplies.|Give medicine>item:antibiotic:-1,rep:civilian:5?item:antibiotic:1;Find a clinician>fatigue:-12,rep:civilian:3
Medicine|forest,mountain|1999|The ankle on the trail|A traveler has twisted an ankle. Moving without support may worsen it.|Fit a splint>item:splint:-1,rep:civilian:4?item:splint:1;Walk them to shelter>fatigue:-15,rep:civilian:3
Medicine|urban|1999|The basement clinic|A doctor offers to clean your wounds if you contribute supplies or labor.|Pay for treatment>cash:-160,health:25,bleeding:-10?cash:160;Clean the clinic>fatigue:-15,health:10
Medicine|plain,village|1999|Contaminated water|Several people fell ill after drinking from a ditch. A well is farther away.|Carry clean water>item:water:-2,rep:civilian:5?item:water:2;Mark the unsafe source>rep:civilian:2
Medicine|mountain|1999|Cold fingers|A traveler can no longer fasten their coat. The wind is exposing both of you.|Share your wool scarf>item:scarf:-1,rep:civilian:4?item:scarf:1;Build a sheltered windbreak>fatigue:-10,health:3
Medicine|urban|1999|Broken glass|A window frame falls while you cross a damaged corridor. A shallow cut needs cleaning.|Use a sterile bandage>item:bandage:-1,health:-2?item:bandage:1;Bind with improvised cloth>item:cloth:-1,health:-5?item:cloth:1;Leave untreated>health:-8,bleeding:2
Medicine|camp|1999|The missing insulin box|A volunteer asks you to help find a misplaced refrigerated medical parcel among deliveries.|Search the shaded crates>fatigue:-10,rep:civilian:5,quest:medical-parcel:1;Contact the camp registrar>rep:civilian:2
Medicine|urban,village|1999|A medic joins the road|Seda wants to reach a safer clinic. She offers to travel with someone who has helped residents.|Invite Seda>recruit:seda:1?rep:civilian:5;Give directions>rep:civilian:1
Caches|urban|1999|The kitchen cupboard|An intact cupboard hides dry food behind broken crockery. There is no military equipment here.|Search carefully>item:rice:1,item:pot:1,fatigue:-6;Leave a note for returning residents>rep:civilian:2
Caches|forest|1999|The buried toolbox|A box wrapped in oilcloth is hidden beneath a fallen tree.|Open the box>item:toolkit:1,fatigue:-12;Mark it for a mechanic>quest:tool-cache:1,rep:civilian:2
Caches|urban|1999|The pharmacy shutter|A bent shutter protects a few sealed medical supplies. The owner may return.|Take emergency dressings>item:bandage:2,morale:-2;Record the owner's name>quest:pharmacy-owner:1,rep:civilian:2
Caches|plain|1999|The abandoned federal crate|A supply crate lies beside tracks from a departed military truck. It carries recognizable markings.|Recover military material>loot:federal:1,fatigue:-10;Take only the ration pack>item:ration:1
Caches|mountain|1999|The stone wall niche|A guide's old directions lead to a dry cavity in a wall, away from houses.|Search the niche>loot:ichkeria:1,fatigue:-12;Share the clue with a guide>rep:ichkeria:2,unlock:cache:1
Caches|urban|1999|The workshop locker|A locked cabinet contains maintenance material, but its door may fall off.|Brace and open it>item:spares:1,item:wire:1,fatigue:-10;Search the bench instead>item:scrap:2
Caches|village|1999|The well bucket|A carefully wrapped bag hangs above the waterline. It contains household valuables.|Take the watch>item:watch:1,morale:-6;Return it to the householder>rep:civilian:5,morale:4
Caches|forest|1999|The forestry ledger|A forestry book lists a spring and tool shelter in the Argun gorge.|Copy the route>unlock:cache:1,quest:forestry:1;Collect the dry paper for fire>item:matches:1
Weather|mountain|1999|Whiteout on the ridge|Cloud closes around the trail. You cannot reliably see the next marker.|Shelter beneath rock>fatigue:10,health:-2;Navigate with compass>fatigue:-10?item:compass:1
Weather|plain,forest|1999|The sudden squall|Wind-driven rain soaks travelers on an open stretch of road.|Wrap up in a wool coat>fatigue:-4?item:coat:1;Run to the nearest shed>fatigue:-15,health:-3
Weather|urban|1999|A night without lights|A corridor ends in darkness. Voices are audible behind a door you cannot see.|Use a battery torch>fatigue:-4?item:torch:1;Wait for daylight>fatigue:10
Weather|forest|1999|Wet firewood|Your campfire will not catch. Hunger and cold make the night longer.|Use dry matches and shelter>item:matches:-1,fatigue:15?item:matches:1;Endure the cold>health:-5,fatigue:5
Weather|mountain|1999|Ice below the bridge|Thin ice covers the descent. A fall would send supplies into the stream.|Secure a rope>fatigue:-6?item:rope:1;Take a long switchback>fatigue:-18
Weather|plain,village|1999|The dust front|A dry wind carries dust over the road and blinds travelers.|Wear goggles>fatigue:-3?item:goggles:1;Shelter behind a wall>fatigue:5
Weather|urban|1999|An unstable roof in snow|Snow weighs down a damaged roof above your sleeping place.|Move to the stairwell>fatigue:-8;Clear the roof from a safe edge>fatigue:-18,rep:civilian:2
Weather|forest,mountain|1999|The swollen spring|Heavy rain has clouded a normally clear spring.|Filter a bottle>item:water:1?item:filter:1;Collect water for boiling>item:raw-water:2
Companions|village|1999|The cautious guide|Umar offers to travel with you if local residents will vouch for your behavior.|Invite Umar>recruit:umar:1?rep:civilian:8;Buy route advice>cash:-40,quest:ridge-route:1?cash:40
Companions|urban|1999|A driver without work|Boris is stranded after his employer's truck was destroyed. He knows engines and roads.|Invite Boris>recruit:boris:1?rep:civilian:6;Ask about an affordable vehicle>quest:vehicle:1
Companions|urban,camp|1999|A civilian network offer|A volunteer offers membership in an informal aid and trading network.|Ask to join>offer:civilian:1;Remain independent>morale:3
Companions|urban|1999|A deserter's dilemma|Ilya says he left his post and wants safe passage. Helping him could anger federal contacts.|Invite him discreetly>recruit:ilya:1,rep:federal:-4?rep:civilian:10;Give him water>item:water:-1,rep:civilian:2?item:water:1
Companions|camp|1999|The teacher's escort|Fatima wants help moving teaching materials to Nazran.|Accept the escort>quest:teacher:1,rep:civilian:2;Give food for the road>item:bread:-1,rep:civilian:3?item:bread:1
Companions|village,urban|1999|The trusted courier|Timur asks you to deliver a package to Shali. It contains ordinary repair parts.|Accept the sealed parcel>quest:parts:1,item:spares:1;Decline responsibility>morale:1
Ethics|urban|1999|The ration accusation|A neighbor accuses a hungry teenager of theft. The missing ration may have been misplaced.|Replace the ration with bread>item:bread:-1,rep:civilian:4?item:bread:1;Help search the shelter>fatigue:-10,rep:civilian:2
Ethics|camp|1999|The water at a price|A seller charges desperate families far above normal rates for clean water.|Buy water to distribute>cash:-100,rep:civilian:5?cash:100;Ask the volunteer to intervene>rep:civilian:2
Ethics|urban,village|1999|A safe room for one|A host offers you the last bed while another traveler shivers outside.|Give the traveler the bed>fatigue:5,rep:civilian:4;Share the floor>fatigue:12,rep:civilian:2
Ethics|urban|1999|The looter's invitation|An opportunist asks you to help strip an occupied apartment while its residents collect aid.|Refuse and warn the residents>rep:civilian:4,morale:3;Confront the opportunist>combat:looter:1
Vehicles|urban,village|1999|The flat tyre|A civilian driver has a spare wheel but no usable jack.|Lend tools and assist>fatigue:-8,item:fuel:1,rep:civilian:2?item:toolkit:1;Help flag down a mechanic>fatigue:-10,rep:civilian:1
Vehicles|plain|1999|Petrol in the ditch|A damaged civilian car has a sealed can beside it. The driver has already departed.|Collect the can>item:fuel:3,fatigue:-5;Mark the wreck for salvage>quest:wreck:1
Vehicles|urban|1999|An affordable Lada|A mechanic offers a worn Lada with repairs needed. Its paperwork appears consistent.|Buy the car>cash:-2200,vehicle:lada:1?cash:2200;Ask about future availability>quest:vehicle:1
Vehicles|mountain|1999|The overheated engine|A van driver needs water and a hand checking the cooling system.|Give water and labor>item:water:-1,cash:90,rep:civilian:2?item:water:1;Offer your tools>rep:civilian:2,item:fuel:2?item:toolkit:1
Rare|forest|1999|The coded trail note|A note uses forestry landmarks to describe a discreet trading location.|Follow the landmarks>unlock:cache:1,quest:specialist:1;Leave the note for its owner>morale:2
Rare|mountain|1999|A broken receiver signal|A repairer hears a civilian call for help through static. A battery may keep the set alive.|Supply a battery>item:battery:-1,quest:radio-help:1,rep:civilian:3?item:battery:1;Record the reported location>quest:radio-help:1
Rare|urban|1999|The surviving archive|A small municipal archive still has street names and evacuation notices. Its keeper needs help moving boxes.|Help preserve the records>fatigue:-12,item:map:1,rep:civilian:4;Copy one useful notice>quest:evacuation:1
Rare|mountain,forest|1999|The shelter beyond the rumor|A remembered clue leads to a locked forestry hut. Smoke suggests someone arrived first.|Knock and offer food>item:bread:-1,unlock:cache:1,rep:civilian:3?item:bread:1;Watch from a distance>quest:shelter-watch:1
`;
export const archivedEvents = rows.trim().split('\n').map((row, index) => { const [category, terrain, year, title, narrative, options] = row.split('|'); return { id: `event-${String(index + 1).padStart(3, '0')}`, category, terrain: terrain.split(','), year: +year, title, narrative, weight: category === 'Rare' ? 0.25 : 1, image: `/art/event-${String(index + 1).padStart(3, '0')}.png`, choices: options.split(';').map(option => { const [label, rest] = option.split('>'); const [effects, requires] = rest.split('?'); return { label, effects, requires }; }) }; });
const groups = new Map();
for (const e of archivedEvents) {
    const pool = groups.get(e.category) || [];
    pool.push(e);
    groups.set(e.category, pool);
}
// Balanced launch selection retains stable IDs and all illustrations. Extra authored rows remain archived.
export const events = [];
while (events.length < 65) {
    for (const pool of groups.values()) {
        const next = pool.shift();
        if (next && events.length < 65)
            events.push(next);
    }
}
events.push(...cityEvents);
for (const e of events) {
    const military = e.category === 'Federal' ? 'federal' : e.category === 'Separatist' ? 'ichkeria' : e.category === 'Local' ? 'local' : null;
    if (military && /guard|patrol|officer|sentry|courier|armed|intermediary|medic|driver|clerk/i.test(e.narrative) && !/abandoned|marked ammunition tin/i.test(e.title))
        e.choices.push({ label: 'Discuss recruitment or faction work', effects: 'personnel:' + military, minutes: 10 });
    if (['city-mechanic', 'city-wounded', 'city-guide', 'city-family'].includes(e.id))
        e.choices.push({ label: 'Ask a willing traveler about joining your group', effects: 'personnel:civilian', minutes: 10 });
}
events.push(...vehicleEvents);
export const eventById = Object.fromEntries([...archivedEvents, ...events].map(e => [e.id, e]));
const risky = { 'The collapsed balcony': 'health:-10,bleeding:1', 'The buried toolbox': 'health:-5,fatigue:-8', 'The swollen spring': 'health:-3,fatigue:-5', 'The narrow ledge': 'health:-4,fatigue:-6' };
for (const event of events)
    if (risky[event.title]) {
        event.choices[0].chance = .65;
        event.choices[0].failure = risky[event.title];
    }
const contextualMetadata = { "event-001": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-002": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-003": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-004": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-005": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-006": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-007": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-008": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-009": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-010": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-011": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-012": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-013": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-014": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-015": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-016": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-017": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-018": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-019": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-020": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-021": { "contexts": ["outdoors", "street"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-022": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-023": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-024": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-025": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-026": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-027": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-028": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-029": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-030": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-031": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-032": { "contexts": ["checkpoint", "street"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-033": { "contexts": ["checkpoint", "outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-034": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-035": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-036": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-037": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-038": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-039": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-040": { "contexts": ["checkpoint"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-041": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-042": { "contexts": ["outdoors", "clinic"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-043": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-044": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-045": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-046": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-047": { "contexts": ["market"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-048": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-049": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-050": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-051": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-052": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-053": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-054": { "contexts": ["workshop"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-055": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-056": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-057": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-058": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-059": { "contexts": ["market"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-060": { "contexts": ["workshop"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-061": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-062": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-063": { "contexts": ["clinic"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-064": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-065": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-066": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-067": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-068": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-069": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-070": { "contexts": ["workshop"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-071": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-072": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-073": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-074": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-075": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-076": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-077": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-078": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-079": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-080": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-081": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-082": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-083": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-084": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-085": { "contexts": ["outdoors"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-086": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-087": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-088": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-089": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-090": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-091": { "contexts": ["market"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-092": { "contexts": ["market", "shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-093": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-094": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-095": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-096": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-097": { "contexts": ["workshop"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-098": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": false, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-099": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-100": { "contexts": ["outdoors", "workshop"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-101": { "contexts": ["street", "shelter"], "activities": ["search", "travel", "meet", "scout"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." }, "event-102": { "contexts": ["shelter"], "activities": ["search", "meet", "rest"], "cooldownDays": 14, "once": true, "historicalNote": "Authored fictional encounter within the researched civilian and regional setting; no claim of a documented individual incident." } };
for (const e of archivedEvents)
    Object.assign(e, contextualMetadata[e.id]);
for (const e of archivedEvents)
    if (e.contexts?.some(c => ['clinic', 'workshop', 'shelter'].includes(c)) && !e.activities?.includes('service'))
        e.activities?.push('service');
for (const e of events) {
    if (e.title === 'A field of warning stakes')
        e.choices.push({ label: 'Check the vehicle and remain on the marked road', effects: 'vehicle:mine-damage', requires: 'vehicle:controlled', minutes: 10 });
    if (e.title === 'A path to the border')
        e.choices.push({ label: 'Offer a traveler a lift to your next stop', effects: 'vehicle:passenger', requires: 'vehicle:seat', minutes: 10 });
}
