import { english } from './messages.mjs';
import { personnelManifest } from './personnel.mjs';
import { drawHistorical, acquisitionFor } from './distribution.mjs';
import { hostilityWeight } from './retaliation.mjs';
const cargoProfiles=[
  {
    "id": "ammunition",
    "name": "Ammunition crates",
    "year": 1999,
    "variants": [
      {
        "id": "ammunition-0",
        "name": "Ammunition crates · load 1",
        "goods": [
          [
            "545",
            240
          ],
          [
            "762r",
            60
          ]
        ]
      },
      {
        "id": "ammunition-1",
        "name": "Ammunition crates · load 2",
        "goods": [
          [
            "762x39",
            180
          ],
          [
            "bandage",
            4
          ]
        ]
      },
      {
        "id": "ammunition-2",
        "name": "Ammunition crates · load 3",
        "goods": [
          [
            "545",
            160
          ],
          [
            "762r",
            100
          ]
        ]
      },
      {
        "id": "ammunition-3",
        "name": "Ammunition crates · load 4",
        "goods": [
          [
            "545",
            120
          ],
          [
            "9x18",
            80
          ],
          [
            "cloth",
            6
          ]
        ]
      },
      {
        "id": "ammunition-4",
        "name": "Ammunition crates · load 5",
        "goods": [
          [
            "762x39",
            160
          ],
          [
            "762r",
            80
          ],
          [
            "ration",
            4
          ]
        ]
      }
    ]
  },
  {
    "id": "field-food",
    "name": "Field ration delivery",
    "year": 1999,
    "variants": [
      {
        "id": "field-food-0",
        "name": "Field ration delivery · load 1",
        "goods": [
          [
            "ration",
            14
          ],
          [
            "water",
            8
          ]
        ]
      },
      {
        "id": "field-food-1",
        "name": "Field ration delivery · load 2",
        "goods": [
          [
            "tin",
            12
          ],
          [
            "ration",
            8
          ],
          [
            "tea",
            3
          ]
        ]
      },
      {
        "id": "field-food-2",
        "name": "Field ration delivery · load 3",
        "goods": [
          [
            "ration",
            10
          ],
          [
            "bread",
            8
          ],
          [
            "sugar",
            4
          ]
        ]
      },
      {
        "id": "field-food-3",
        "name": "Field ration delivery · load 4",
        "goods": [
          [
            "tin",
            16
          ],
          [
            "water",
            10
          ],
          [
            "matches",
            5
          ]
        ]
      },
      {
        "id": "field-food-4",
        "name": "Field ration delivery · load 5",
        "goods": [
          [
            "ration",
            12
          ],
          [
            "tin",
            6
          ],
          [
            "soap",
            4
          ]
        ]
      }
    ]
  },
  {
    "id": "clothing",
    "name": "Clothing and field equipment",
    "year": 1999,
    "variants": [
      {
        "id": "clothing-0",
        "name": "Clothing and field equipment · load 1",
        "goods": [
          [
            "flora",
            4
          ],
          [
            "boots",
            4
          ],
          [
            "bag",
            3
          ]
        ]
      },
      {
        "id": "clothing-1",
        "name": "Clothing and field equipment · load 2",
        "goods": [
          [
            "afghanka",
            3
          ],
          [
            "scarf",
            6
          ],
          [
            "blanket",
            4
          ]
        ]
      },
      {
        "id": "clothing-2",
        "name": "Clothing and field equipment · load 3",
        "goods": [
          [
            "flora",
            2
          ],
          [
            "bag",
            5
          ],
          [
            "cloth",
            10
          ]
        ]
      },
      {
        "id": "clothing-3",
        "name": "Clothing and field equipment · load 4",
        "goods": [
          [
            "afghanka",
            4
          ],
          [
            "boots",
            6
          ],
          [
            "soap",
            8
          ]
        ]
      },
      {
        "id": "clothing-4",
        "name": "Clothing and field equipment · load 5",
        "goods": [
          [
            "blanket",
            6
          ],
          [
            "scarf",
            5
          ],
          [
            "bag",
            2
          ],
          [
            "flora",
            2
          ]
        ]
      }
    ]
  },
  {
    "id": "medical",
    "name": "Medical delivery",
    "year": 1999,
    "variants": [
      {
        "id": "medical-0",
        "name": "Medical delivery · load 1",
        "goods": [
          [
            "bandage",
            16
          ],
          [
            "gauze",
            12
          ],
          [
            "medkit",
            3
          ]
        ]
      },
      {
        "id": "medical-1",
        "name": "Medical delivery · load 2",
        "goods": [
          [
            "medkit",
            4
          ],
          [
            "antibiotic",
            3
          ],
          [
            "splint",
            4
          ]
        ]
      },
      {
        "id": "medical-2",
        "name": "Medical delivery · load 3",
        "goods": [
          [
            "gauze",
            18
          ],
          [
            "bandage",
            12
          ],
          [
            "painkiller",
            4
          ]
        ]
      },
      {
        "id": "medical-3",
        "name": "Medical delivery · load 4",
        "goods": [
          [
            "bandage",
            14
          ],
          [
            "water",
            6
          ],
          [
            "medkit",
            2
          ]
        ]
      },
      {
        "id": "medical-4",
        "name": "Medical delivery · load 5",
        "goods": [
          [
            "antibiotic",
            4
          ],
          [
            "painkiller",
            6
          ],
          [
            "splint",
            3
          ],
          [
            "gauze",
            10
          ]
        ]
      }
    ]
  },
  {
    "id": "mixed-military",
    "name": "Mixed field logistics",
    "year": 1999,
    "variants": [
      {
        "id": "mixed-military-0",
        "name": "Mixed field logistics · load 1",
        "goods": [
          [
            "ration",
            8
          ],
          [
            "545",
            80
          ],
          [
            "flora",
            2
          ],
          [
            "spares",
            2
          ]
        ]
      },
      {
        "id": "mixed-military-1",
        "name": "Mixed field logistics · load 2",
        "goods": [
          [
            "762x39",
            90
          ],
          [
            "bandage",
            8
          ],
          [
            "boots",
            2
          ]
        ]
      },
      {
        "id": "mixed-military-2",
        "name": "Mixed field logistics · load 3",
        "goods": [
          [
            "ration",
            10
          ],
          [
            "water",
            6
          ],
          [
            "toolkit",
            1
          ],
          [
            "cloth",
            6
          ]
        ]
      },
      {
        "id": "mixed-military-3",
        "name": "Mixed field logistics · load 4",
        "goods": [
          [
            "545",
            120
          ],
          [
            "bag",
            2
          ],
          [
            "tin",
            6
          ]
        ]
      },
      {
        "id": "mixed-military-4",
        "name": "Mixed field logistics · load 5",
        "goods": [
          [
            "medkit",
            2
          ],
          [
            "afghanka",
            2
          ],
          [
            "fuel",
            5
          ],
          [
            "ration",
            6
          ]
        ]
      }
    ]
  },
  {
    "id": "commercial",
    "name": "Civilian household stock",
    "year": 1999,
    "variants": [
      {
        "id": "commercial-0",
        "name": "Civilian household stock · load 1",
        "goods": [
          [
            "tin",
            10
          ],
          [
            "soap",
            12
          ],
          [
            "cloth",
            10
          ]
        ]
      },
      {
        "id": "commercial-1",
        "name": "Civilian household stock · load 2",
        "goods": [
          [
            "bread",
            12
          ],
          [
            "water",
            8
          ],
          [
            "blanket",
            3
          ]
        ]
      },
      {
        "id": "commercial-2",
        "name": "Civilian household stock · load 3",
        "goods": [
          [
            "coat",
            4
          ],
          [
            "boots",
            4
          ],
          [
            "bag",
            3
          ]
        ]
      },
      {
        "id": "commercial-3",
        "name": "Civilian household stock · load 4",
        "goods": [
          [
            "sugar",
            8
          ],
          [
            "rice",
            8
          ],
          [
            "tea",
            6
          ],
          [
            "matches",
            8
          ]
        ]
      },
      {
        "id": "commercial-4",
        "name": "Civilian household stock · load 5",
        "goods": [
          [
            "tin",
            8
          ],
          [
            "soap",
            8
          ],
          [
            "rope",
            3
          ],
          [
            "scarf",
            5
          ]
        ]
      }
    ]
  },
  {
    "id": "tools",
    "name": "Tools and vehicle supplies",
    "year": 1999,
    "variants": [
      {
        "id": "tools-0",
        "name": "Tools and vehicle supplies · load 1",
        "goods": [
          [
            "toolkit",
            2
          ],
          [
            "spares",
            6
          ],
          [
            "wire",
            8
          ]
        ]
      },
      {
        "id": "tools-1",
        "name": "Tools and vehicle supplies · load 2",
        "goods": [
          [
            "scrap",
            14
          ],
          [
            "rope",
            4
          ],
          [
            "fuel",
            6
          ]
        ]
      },
      {
        "id": "tools-2",
        "name": "Tools and vehicle supplies · load 3",
        "goods": [
          [
            "spares",
            8
          ],
          [
            "wire",
            10
          ],
          [
            "cloth",
            8
          ]
        ]
      },
      {
        "id": "tools-3",
        "name": "Tools and vehicle supplies · load 4",
        "goods": [
          [
            "toolkit",
            1
          ],
          [
            "fuel",
            8
          ],
          [
            "battery",
            6
          ],
          [
            "spares",
            4
          ]
        ]
      },
      {
        "id": "tools-4",
        "name": "Tools and vehicle supplies · load 5",
        "goods": [
          [
            "scrap",
            10
          ],
          [
            "spares",
            5
          ],
          [
            "rope",
            3
          ],
          [
            "soap",
            4
          ]
        ]
      }
    ]
  },
  {
    "id": "fuel",
    "name": "Fuel and transport supplies",
    "year": 1999,
    "variants": [
      {
        "id": "fuel-0",
        "name": "Fuel and transport supplies · load 1",
        "goods": [
          [
            "fuel",
            22
          ],
          [
            "spares",
            3
          ]
        ]
      },
      {
        "id": "fuel-1",
        "name": "Fuel and transport supplies · load 2",
        "goods": [
          [
            "fuel",
            16
          ],
          [
            "cloth",
            8
          ],
          [
            "wire",
            4
          ]
        ]
      },
      {
        "id": "fuel-2",
        "name": "Fuel and transport supplies · load 3",
        "goods": [
          [
            "fuel",
            28
          ],
          [
            "spares",
            2
          ],
          [
            "toolkit",
            1
          ]
        ]
      },
      {
        "id": "fuel-3",
        "name": "Fuel and transport supplies · load 4",
        "goods": [
          [
            "fuel",
            18
          ],
          [
            "battery",
            5
          ],
          [
            "rope",
            2
          ]
        ]
      },
      {
        "id": "fuel-4",
        "name": "Fuel and transport supplies · load 5",
        "goods": [
          [
            "fuel",
            24
          ],
          [
            "soap",
            4
          ],
          [
            "cloth",
            4
          ]
        ]
      }
    ]
  },
  {
    "id": "produce",
    "name": "Market produce",
    "year": 1999,
    "variants": [
      {
        "id": "produce-0",
        "name": "Market produce · load 1",
        "goods": [
          [
            "potatoes",
            12
          ],
          [
            "cabbage",
            6
          ]
        ]
      },
      {
        "id": "produce-1",
        "name": "Market produce · load 2",
        "goods": [
          [
            "carrots",
            12
          ],
          [
            "onions",
            10
          ],
          [
            "potatoes",
            6
          ]
        ]
      },
      {
        "id": "produce-2",
        "name": "Market produce · load 3",
        "goods": [
          [
            "cabbage",
            8
          ],
          [
            "onions",
            12
          ],
          [
            "rice",
            4
          ]
        ]
      },
      {
        "id": "produce-3",
        "name": "Market produce · load 4",
        "goods": [
          [
            "potatoes",
            10
          ],
          [
            "carrots",
            8
          ],
          [
            "bread",
            6
          ]
        ]
      },
      {
        "id": "produce-4",
        "name": "Market produce · load 5",
        "goods": [
          [
            "onions",
            10
          ],
          [
            "cabbage",
            5
          ],
          [
            "tin",
            6
          ]
        ]
      }
    ]
  }
];
const positions=[
  {
    "id": "grozny-junction",
    "cityId": "grozny",
    "name": "Grozny · Damaged building above a junction",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.726,
    "image": "/art/environment-10.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "grozny-warehouse",
    "cityId": "grozny",
    "name": "Grozny · Warehouse service road",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.7000000000000001,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "grozny-shop",
    "cityId": "grozny",
    "name": "Grozny · Roadside shop shell",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.76,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "grozny-bridge",
    "cityId": "grozny",
    "name": "Grozny · River crossing approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "bridge",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.79,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "grozny-garden",
    "cityId": "grozny",
    "name": "Grozny · Garden-wall lane",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "local road",
    "concealment": 0.8,
    "visibility": 0.45,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.65,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.6900000000000001,
    "image": "/art/environment-13.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "grozny-rail",
    "cityId": "grozny",
    "name": "Grozny · Railway freight approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "industrial road",
    "concealment": 0.25,
    "visibility": 0.85,
    "approachDifficulty": 0.4,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.3,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.8,
    "image": "/art/environment-1.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "argun-junction",
    "cityId": "argun",
    "name": "Argun · Damaged building above a junction",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.5760000000000001,
    "image": "/art/environment-10.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "argun-warehouse",
    "cityId": "argun",
    "name": "Argun · Warehouse service road",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.55,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "argun-shop",
    "cityId": "argun",
    "name": "Argun · Roadside shop shell",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.61,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "argun-bridge",
    "cityId": "argun",
    "name": "Argun · River crossing approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "bridge",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.64,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "gudermes-junction",
    "cityId": "gudermes",
    "name": "Gudermes · Damaged building above a junction",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.47600000000000003,
    "image": "/art/environment-10.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "gudermes-warehouse",
    "cityId": "gudermes",
    "name": "Gudermes · Warehouse service road",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.45,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "gudermes-shop",
    "cityId": "gudermes",
    "name": "Gudermes · Roadside shop shell",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.51,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "gudermes-bridge",
    "cityId": "gudermes",
    "name": "Gudermes · River crossing approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "bridge",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.54,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "shali-junction",
    "cityId": "shali",
    "name": "Shali · Damaged building above a junction",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.496,
    "image": "/art/environment-10.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shali-warehouse",
    "cityId": "shali",
    "name": "Shali · Warehouse service road",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.47,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shali-shop",
    "cityId": "shali",
    "name": "Shali · Roadside shop shell",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.53,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shali-bridge",
    "cityId": "shali",
    "name": "Shali · River crossing approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "bridge",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.5599999999999999,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "urus-junction",
    "cityId": "urus",
    "name": "Urus-Martan · Damaged building above a junction",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.526,
    "image": "/art/environment-10.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "urus-warehouse",
    "cityId": "urus",
    "name": "Urus-Martan · Warehouse service road",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.5,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "urus-shop",
    "cityId": "urus",
    "name": "Urus-Martan · Roadside shop shell",
    "description": "Fictionalized local position. Broken structures conceal observers but complicate escape.",
    "terrainType": "rubble",
    "roadType": "main road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.56,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "urus-bridge",
    "cityId": "urus",
    "name": "Urus-Martan · River crossing approach",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "bridge",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.59,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "achkhoy-hedge",
    "cityId": "achkhoy",
    "name": "Achkhoy-Martan · Bushes beside a narrow lane",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "local road",
    "concealment": 0.85,
    "visibility": 0.4,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.35,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.33,
    "image": "/art/environment-13.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "achkhoy-farm",
    "cityId": "achkhoy",
    "name": "Achkhoy-Martan · Abandoned farm outbuilding",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "farm road",
    "concealment": 0.7,
    "visibility": 0.65,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.75,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.36,
    "image": "/art/environment-19.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "samashki-edge",
    "cityId": "samashki",
    "name": "Samashki · Forest edge beside a bridge",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "forest road",
    "concealment": 0.9,
    "visibility": 0.45,
    "approachDifficulty": 0.4,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.65,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.42000000000000004,
    "image": "/art/environment-23.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "samashki-house",
    "cityId": "samashki",
    "name": "Samashki · Disused forestry roadside house",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.6,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.35,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.45,
    "image": "/art/environment-6.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "samashki-boulders",
    "cityId": "samashki",
    "name": "Samashki · Boulders above a track",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "narrow road",
    "concealment": 0.8,
    "visibility": 0.65,
    "approachDifficulty": 0.55,
    "escapeDifficulty": 0.55,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.44,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "slep-relief",
    "cityId": "slep",
    "name": "Sleptsovsk · Relief-road observation point",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "relief road",
    "concealment": 0.25,
    "visibility": 0.9,
    "approachDifficulty": 0.15,
    "escapeDifficulty": 0.2,
    "trafficProfile": 1.5,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.35000000000000003,
    "image": "/art/environment-7.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "slep-hedge",
    "cityId": "slep",
    "name": "Sleptsovsk · Hedge above the settlement road",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "local road",
    "concealment": 0.7,
    "visibility": 0.5,
    "approachDifficulty": 0.2,
    "escapeDifficulty": 0.25,
    "trafficProfile": 0.8,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.26,
    "image": "/art/environment-13.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "nazran-junction",
    "cityId": "nazran",
    "name": "Nazran · Market-road watch point",
    "description": "A fictional observation point in the largely intact neighboring town. Refugee, household and commercial movement dominates these roads.",
    "terrainType": "walls",
    "roadType": "market road",
    "concealment": 0.62,
    "visibility": 0.85,
    "approachDifficulty": 0.45,
    "escapeDifficulty": 0.65,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 2,
      "armed": 0,
      "heavy": 0
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.23600000000000002,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "nazran-warehouse",
    "cityId": "nazran",
    "name": "Nazran · Warehouse loading lane",
    "description": "A fictional observation point in the largely intact neighboring town. Refugee, household and commercial movement dominates these roads.",
    "terrainType": "walls",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.5,
    "approachDifficulty": 0.35,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 2,
      "armed": 0,
      "heavy": 0
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.21000000000000002,
    "image": "/art/environment-14.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "nazran-shop",
    "cityId": "nazran",
    "name": "Nazran · Residential garden wall",
    "description": "A fictional observation point in the largely intact neighboring town. Refugee, household and commercial movement dominates these roads.",
    "terrainType": "walls",
    "roadType": "local road",
    "concealment": 0.45,
    "visibility": 0.8,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.1,
    "targetTypeWeights": {
      "civilian": 2,
      "armed": 0,
      "heavy": 0
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.27,
    "image": "/art/environment-27.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "nazran-bridge",
    "cityId": "nazran",
    "name": "Nazran · Coach-station approach",
    "description": "A fictional observation point in the largely intact neighboring town. Refugee, household and commercial movement dominates these roads.",
    "terrainType": "open",
    "roadType": "relief road",
    "concealment": 0.3,
    "visibility": 0.9,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.8,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 2,
      "armed": 0,
      "heavy": 0
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0,
      "ichkeria": 0,
      "local": 0
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.3,
    "image": "/art/environment-22.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "tolstoy-hedge",
    "cityId": "tolstoy",
    "name": "Tolstoy-Yurt · Bushes beside a narrow lane",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "local road",
    "concealment": 0.85,
    "visibility": 0.4,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.35,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.33,
    "image": "/art/environment-13.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "tolstoy-farm",
    "cityId": "tolstoy",
    "name": "Tolstoy-Yurt · Abandoned farm outbuilding",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "farm road",
    "concealment": 0.7,
    "visibility": 0.65,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.75,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.36,
    "image": "/art/environment-19.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "chervlennaya-bend",
    "cityId": "chervlennaya",
    "name": "Chervlennaya · Stone-wall road bend",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "main road",
    "concealment": 0.7,
    "visibility": 0.55,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.36,
    "image": "/art/environment-29.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "chervlennaya-market",
    "cityId": "chervlennaya",
    "name": "Chervlennaya · Approach to the local market",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "market road",
    "concealment": 0.35,
    "visibility": 0.85,
    "approachDifficulty": 0.2,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.43,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shelkovskaya-bend",
    "cityId": "shelkovskaya",
    "name": "Shelkovskaya · Stone-wall road bend",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "main road",
    "concealment": 0.7,
    "visibility": 0.55,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 1,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.3
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.31,
    "image": "/art/environment-29.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shelkovskaya-market",
    "cityId": "shelkovskaya",
    "name": "Shelkovskaya · Approach to the local market",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "open",
    "roadType": "market road",
    "concealment": 0.35,
    "visibility": 0.85,
    "approachDifficulty": 0.2,
    "escapeDifficulty": 0.5,
    "trafficProfile": 1.4,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 1,
      "ichkeria": 0.35,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.38,
    "image": "/art/environment-8.png",
    "specialModifiers": {
      "mineSuitable": false,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "kurchaloy-hedge",
    "cityId": "kurchaloy",
    "name": "Kurchaloy · Bushes beside a narrow lane",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "local road",
    "concealment": 0.85,
    "visibility": 0.4,
    "approachDifficulty": 0.25,
    "escapeDifficulty": 0.35,
    "trafficProfile": 0.7,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.43000000000000005,
    "image": "/art/environment-13.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "kurchaloy-farm",
    "cityId": "kurchaloy",
    "name": "Kurchaloy · Abandoned farm outbuilding",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "farm road",
    "concealment": 0.7,
    "visibility": 0.65,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.75,
    "targetTypeWeights": {
      "civilian": 1.8,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 0.8,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.46,
    "image": "/art/environment-19.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "vedeno-outcrop",
    "cityId": "vedeno",
    "name": "Vedeno · Rocky outcrop above the road",
    "description": "Fictionalized local position. High ground gives long sightlines but a difficult withdrawal.",
    "terrainType": "high ground",
    "roadType": "mountain road",
    "concealment": 0.7,
    "visibility": 0.95,
    "approachDifficulty": 0.65,
    "escapeDifficulty": 0.7,
    "trafficProfile": 0.55,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.7100000000000001,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": true,
      "restrictedTraffic": false
    }
  },
  {
    "id": "vedeno-ravine",
    "cityId": "vedeno",
    "name": "Vedeno · Brush above a winding ravine",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "narrow road",
    "concealment": 0.9,
    "visibility": 0.4,
    "approachDifficulty": 0.6,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.67,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "vedeno-crossing",
    "cityId": "vedeno",
    "name": "Vedeno · River crossing behind boulders",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "crossing",
    "concealment": 0.8,
    "visibility": 0.7,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.75,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.6900000000000001,
    "image": "/art/environment-16.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "nozhay-outcrop",
    "cityId": "nozhay",
    "name": "Nozhay-Yurt · Rocky outcrop above the road",
    "description": "Fictionalized local position. High ground gives long sightlines but a difficult withdrawal.",
    "terrainType": "high ground",
    "roadType": "mountain road",
    "concealment": 0.7,
    "visibility": 0.95,
    "approachDifficulty": 0.65,
    "escapeDifficulty": 0.7,
    "trafficProfile": 0.55,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.66,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": true,
      "restrictedTraffic": false
    }
  },
  {
    "id": "nozhay-ravine",
    "cityId": "nozhay",
    "name": "Nozhay-Yurt · Brush above a winding ravine",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "narrow road",
    "concealment": 0.9,
    "visibility": 0.4,
    "approachDifficulty": 0.6,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.62,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "nozhay-crossing",
    "cityId": "nozhay",
    "name": "Nozhay-Yurt · River crossing behind boulders",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "crossing",
    "concealment": 0.8,
    "visibility": 0.7,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.75,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.64,
    "image": "/art/environment-16.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "shatoy-outcrop",
    "cityId": "shatoy",
    "name": "Shatoy · Rocky outcrop above the road",
    "description": "Fictionalized local position. High ground gives long sightlines but a difficult withdrawal.",
    "terrainType": "high ground",
    "roadType": "mountain road",
    "concealment": 0.7,
    "visibility": 0.95,
    "approachDifficulty": 0.65,
    "escapeDifficulty": 0.7,
    "trafficProfile": 0.55,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.7100000000000001,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": true,
      "restrictedTraffic": false
    }
  },
  {
    "id": "shatoy-ravine",
    "cityId": "shatoy",
    "name": "Shatoy · Brush above a winding ravine",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "narrow road",
    "concealment": 0.9,
    "visibility": 0.4,
    "approachDifficulty": 0.6,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.67,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "shatoy-crossing",
    "cityId": "shatoy",
    "name": "Shatoy · River crossing behind boulders",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "crossing",
    "concealment": 0.8,
    "visibility": 0.7,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.75,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.6900000000000001,
    "image": "/art/environment-16.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "gorge-outcrop",
    "cityId": "gorge",
    "name": "Argun gorge · Rocky outcrop above the road",
    "description": "Fictionalized local position. High ground gives long sightlines but a difficult withdrawal.",
    "terrainType": "high ground",
    "roadType": "mountain road",
    "concealment": 0.7,
    "visibility": 0.95,
    "approachDifficulty": 0.65,
    "escapeDifficulty": 0.7,
    "trafficProfile": 0.55,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.81,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": true,
      "restrictedTraffic": false
    }
  },
  {
    "id": "gorge-ravine",
    "cityId": "gorge",
    "name": "Argun gorge · Brush above a winding ravine",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "narrow road",
    "concealment": 0.9,
    "visibility": 0.4,
    "approachDifficulty": 0.6,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.77,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "gorge-crossing",
    "cityId": "gorge",
    "name": "Argun gorge · River crossing behind boulders",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "crossing",
    "concealment": 0.8,
    "visibility": 0.7,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.75,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.79,
    "image": "/art/environment-16.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "itum-outcrop",
    "cityId": "itum",
    "name": "Itum-Kali · Rocky outcrop above the road",
    "description": "Fictionalized local position. High ground gives long sightlines but a difficult withdrawal.",
    "terrainType": "high ground",
    "roadType": "mountain road",
    "concealment": 0.7,
    "visibility": 0.95,
    "approachDifficulty": 0.65,
    "escapeDifficulty": 0.7,
    "trafficProfile": 0.55,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 1.3,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.7100000000000001,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": true,
      "restrictedTraffic": false
    }
  },
  {
    "id": "itum-ravine",
    "cityId": "itum",
    "name": "Itum-Kali · Brush above a winding ravine",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "narrow road",
    "concealment": 0.9,
    "visibility": 0.4,
    "approachDifficulty": 0.6,
    "escapeDifficulty": 0.65,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.67,
    "image": "/art/environment-5.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "itum-crossing",
    "cityId": "itum",
    "name": "Itum-Kali · River crossing behind boulders",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "crossing",
    "concealment": 0.8,
    "visibility": 0.7,
    "approachDifficulty": 0.5,
    "escapeDifficulty": 0.75,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.6900000000000001,
    "image": "/art/environment-16.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "bamut-edge",
    "cityId": "bamut",
    "name": "Bamut · Forest edge beside a bridge",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "forest road",
    "concealment": 0.9,
    "visibility": 0.45,
    "approachDifficulty": 0.4,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.65,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.52,
    "image": "/art/environment-23.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "bamut-house",
    "cityId": "bamut",
    "name": "Bamut · Disused forestry roadside house",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "walls",
    "roadType": "service road",
    "concealment": 0.75,
    "visibility": 0.6,
    "approachDifficulty": 0.3,
    "escapeDifficulty": 0.35,
    "trafficProfile": 0.5,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.55,
    "image": "/art/environment-6.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  },
  {
    "id": "bamut-boulders",
    "cityId": "bamut",
    "name": "Bamut · Boulders above a track",
    "description": "Fictionalized local position. Road geometry limits approach and retreat.",
    "terrainType": "boulders",
    "roadType": "narrow road",
    "concealment": 0.8,
    "visibility": 0.65,
    "approachDifficulty": 0.55,
    "escapeDifficulty": 0.55,
    "trafficProfile": 0.4,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.54,
    "image": "/art/environment-20.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": true
    }
  },
  {
    "id": "cache-edge",
    "cityId": "cache",
    "name": "Hidden forestry shelter · Forest edge beside a bridge",
    "description": "Fictionalized local position. Dense cover reduces both visibility and exposure.",
    "terrainType": "vegetation",
    "roadType": "forest road",
    "concealment": 0.9,
    "visibility": 0.45,
    "approachDifficulty": 0.4,
    "escapeDifficulty": 0.4,
    "trafficProfile": 0.65,
    "targetTypeWeights": {
      "civilian": 1,
      "armed": 0.5,
      "heavy": 0.02
    },
    "factionPresence": {
      "civilian": 1,
      "federal": 0.3,
      "ichkeria": 1.1,
      "local": 0.25
    },
    "timeOfDayModifiers": {
      "day": 1,
      "night": 0.45
    },
    "historicalAvailability": 1999,
    "riskLevel": 0.37,
    "image": "/art/environment-23.png",
    "specialModifiers": {
      "mineSuitable": true,
      "highGround": false,
      "restrictedTraffic": false
    }
  }
];
import { itemById, items } from './data.mjs';
import { traffic, availableTraffic, targetChance } from './traffic.mjs';
import { weaponPerformance } from './performance.mjs';
import * as core from './engine.mjs';
export const ambushPositions = positions;
export const positionById = Object.fromEntries(ambushPositions.map(p => [p.id, p]));
export const localPositions = (s) => ambushPositions.filter(p => p.cityId === s.location && p.historicalAvailability <= core.year(s));
export function preparationChance(s, p, mode) { if (s.debug)
    return 1; const optic = core.equipped(s.party[0], 'optic'), cloth = core.equipped(s.party[0], 'clothing'), companions = s.party.slice(1).reduce((n, c) => n + c.health / 100, 0), mass = core.weight(s.party[0]) / core.capacity(s.party[0]); return Math.max(.1, Math.min(.95, .6 + s.profile.skills.scouting * .035 + s.profile.skills.survival * .025 + p.concealment * .12 - p.approachDifficulty * .2 - s.injuries.length * .04 - (100 - s.fatigue) * .002 - Math.max(0, mass - .8) * .12 + (cloth ? itemById[cloth.id].camouflage || 0 : 0) * .2 + (mode === 'observe' ? .08 : mode === 'quick' ? -.1 : mode === 'companion' ? Math.min(.1, companions * .06 + s.party.filter(c => c.stance === 'scout').reduce((n, c) => n + (c.skills?.scouting || 2) * .01, 0)) : mode === 'optics' ? (optic?.condition || 0) * .001 : 0))); }
export function positionTrafficRate(s) { const p = positionById[s.ambush?.position || '']; if (!p)
    return 0; const h = new Date(s.time * 60000).getUTCHours(), night = h < 6 || h >= 20, weather = [english("phrase.14394e978d84aa"), english("phrase.4f946da92e825d"), english("phrase.a6d20aa6a4c73f")].includes(s.weather) ? .72 : 1, suspicion = Math.max(.25, 1 - (s.ambush?.visits || 0) * .09); return p.trafficProfile * (night ? p.timeOfDayModifiers.night : p.timeOfDayModifiers.day) * weather * suspicion; }
export function trafficWeights(s) { const p = positionById[s.ambush?.position || '']; if (!p)
    return []; return availableTraffic(s).filter(t => t.spawn !== false).map(t => ({ t, weight: t.probability * hostilityWeight(s, t.faction) * (t.faction === 'local' && core.year(s) >= 2000 ? .5 : p.factionPresence[t.faction] ?? 1) * (p.targetTypeWeights[t.platform === 'artillery' || t.platform === 'armored' ? 'heavy' : t.faction === 'civilian' ? 'civilian' : 'armed'] || 1) * (p.specialModifiers.restrictedTraffic && t.platform === 'artillery' ? .1 : 1) * (s.ambush?.intel && t.faction !== 'civilian' ? 1.12 : 1) })).filter(x => x.weight > 0); }
export function drawTraffic(s) { const pool = trafficWeights(s), total = pool.reduce((n, x) => n + x.weight, 0); if (!total)
    return null; let n = core.random(s) * total; return pool.find(x => (n -= x.weight) <= 0)?.t || pool[0].t; }
export function encounterChance(s, action) { if (s.debug)
    return 1; const target = s.target; if (['accept-offer', 'reject-offer', 'threaten', 'cancel-threat'].includes(action))
    return 1; if (['demand-cash', 'demand-item', 'demand-info'].includes(action))
    return Math.max(.04, Math.min(.9, encounterChance(s, 'demand') + (target.count <= 2 ? .04 : 0))); const t = traffic.find(t => t.id === target.id), p = positionById[s.ambush?.position || '']; if (['pass', 'withdraw'].includes(action))
    return 1; const gun = core.activeWeapon(s.party[0]), power = gun ? weaponPerformance(s, s.party[0], gun) : null, armed = power && !power.reason ? Math.min(.2, power.effectiveFirepower / 200) : 0, live = target.personnel.filter(p => p.status === 'hostile'), enemyFitness = live.reduce((n, p) => n + p.health, 0) / Math.max(55, target.count * 55), socialContext = armed + Math.min(.1, (s.party.length - 1) * .025) + (1 - enemyFitness) * .12 + (70 - (target.morale ?? 70)) * .002 + (s.health + s.fatigue - 160) * .001 + Math.max(-.12, Math.min(.12, s.rep[t.faction] * .004)); const base = targetChance(s, t.id, action === 'contact' ? 'negotiate' : action) - (target.count - t.count) * .025; const hour = new Date(s.time * 60000).getUTCHours(), visibilityPenalty = (hour < 6 || hour >= 20 ? .12 : 0) + (s.weather === english("phrase.14394e978d84aa") ? .16 : [english("phrase.a6d20aa6a4c73f"), english("phrase.4f946da92e825d")].includes(s.weather) ? .07 : 0); const context = action === 'observe' ? (p?.visibility || .5) * .13 + (s.ambush?.intel || 0) * .03 - visibilityPenalty : action === 'recover' ? .2 + s.profile.skills.scouting * .07 + s.profile.skills.survival * .04 + (s.ambush?.intel || 0) * .06 - (p?.riskLevel || .5) * .2 : action === 'engage' ? (p?.concealment || .5) * .12 + (s.ambush?.quality || 0) * .1 : action === 'demand' ? .08 + s.profile.skills.negotiation * .055 + (target.intelKnown ? .08 : 0) - live.length * .025 - t.resistance * .1 + socialContext : action === 'warning' ? .12 + s.profile.skills.social * .04 - t.resistance * .1 + socialContext : 0; return s.debug ? 1 : Math.max(.04, Math.min(.95, (['demand', 'warning', 'recover'].includes(action) ? 0 : base) + context - s.injuries.length * .01)); }
function baseEncounterChoices(s) { if (!s.target)
    return []; const t = traffic.find(t => t.id === s.target.id); const phase = s.target.stage || 'arrival'; if (t.archetype === 'abandoned')
    return s.target.observed ? ['recover', 'pass', 'withdraw'] : ['observe', 'pass', 'withdraw']; return phase === 'arrival' ? ['observe', 'pass', 'withdraw', 'contact', ...(t.choices.includes('engage') ? ['engage'] : []), ...(t.faction === 'civilian' ? ['assist'] : [])] : ['pass', 'withdraw', ...(s.target.observed ? [] : ['observe']), ...(t.choices.includes('engage') ? [...(s.target.warned ? [] : ['warning']), 'demand', 'engage'] : []), 'negotiate', ...(t.faction === 'civilian' ? ['trade', 'assist'] : [])]; }
export function minePassage(s) { const m = s.ambush?.mine, target = s.target; if (!m || m.spent || !target)
    return; const t = traffic.find(t => t.id === target.id); if (t.platform === 'armored' || t.platform === 'artillery' || t.vehicle !== english("phrase.6e3612acede47e")) {
    target.notes ||= [];
    target.notes.push(english("phrase.ec380e432aa593"));
    return;
} const n = core.random(s); if (n < .18) {
    m.spent = true;
    m.resolution = 'detected';
    target.notes ||= [];
    target.notes.push(english("phrase.cbad58f999654b"));
}
else if (n < .5) {
    m.spent = true;
    m.resolution = 'triggered';
    s.rep[t.faction] += t.consequence;
    if (t.faction === 'civilian')
        s.morale = Math.max(0, s.morale - 8);
    target.stage = 'reaction';
    core.startCombat(s, t.faction, target.count, t.title);
    const c = s.combat;
    c.encounterId = target.encounterId;
    c.personnel = core.clone(target.personnel);
    core.damageOpponents(c, (itemById[m.id].damage || 40) * m.condition / 100);
    target.personnel = core.clone(c.personnel);
    target.notes ||= [];
    target.notes.push(english("phrase.92641c871b2e72"));
    s.combat = null;
}
else {
    target.notes ||= [];
    target.notes.push(english("phrase.40c48dcc38a7a1"));
} }
const civilVariants = [[english("phrase.870a455f1e3425"), [['bread', 2], ['water', 1], ['papers', 1], ['shirt', 1]]], [english("phrase.0fb82eed5a179f"), [['blanket', 1], ['gloves', 1], ['padded-jacket', 1], ['tea', 1]]], [english("phrase.fcbd6c51101dea"), [['bandage', 3], ['painkiller', 1], ['gauze', 2], ['water', 1]]], [english("phrase.457e87e4c3c758"), [['watch', 1], ['soap', 2], ['cloth', 2], ['letter', 1]]], [english("phrase.b0f15e21fecbbc"), [['fish-tin', 2], ['rye', 2], ['condensed-milk', 1], ['sugar', 1]]]];
const cargoVariants = [[english("phrase.3b0b7e9f49a19a"), [['potatoes', 6], ['cabbage', 3], ['bread', 3], ['rice', 2]]], [english("phrase.64fc9c23281b8c"), [['blanket', 3], ['soap', 4], ['cloth', 3], ['pot', 2]]], [english("phrase.5f39838de3964f"), [['toolkit', 1], ['scrap', 4], ['rope', 2], ['wire', 3]]], [english("phrase.f15115c76e97d3"), [['fuel', 5], ['spares', 3], ['battery', 1], ['toolkit', 1]]], [english("phrase.7f3cb4c73fbf57"), [['medkit', 2], ['antibiotic', 2], ['bandage', 6], ['gauze', 4]]]];
const militaryVariants = [[english("phrase.f803d2ca88484b"), [['ak74', 1], ['545', 30], ['ration', 2], ['water', 2]]], [english("phrase.16dc1c8b745a02"), [['aks74u', 1], ['545', 20], ['pm', 1], ['9x18', 8], ['papers', 1]]], [english("phrase.f153cd55102b06"), [['ak74', 1], ['545', 20], ['medkit', 1], ['bandage', 4]]], [english("phrase.7d627174e63595"), [['akm', 1], ['762x39', 20], ['spares', 2], ['toolkit', 1]]], [english("phrase.92a64b692610e7"), [['pkm', 1], ['762r', 30], ['ration', 3], ['water', 2], ['flora', 1]]]];
const supplyVariants = [[english("phrase.7cd66eb2cc6c4a"), [['545', 60], ['ration', 3], ['water', 3]]], [english("phrase.ca6b5988c0c996"), [['ration', 6], ['water', 4], ['hardtack', 4], ['blanket', 2]]], [english("phrase.e9732441e22d45"), [['spares', 4], ['fuel', 3], ['toolkit', 1], ['wire', 2]]], [english("phrase.aa794ec7b7f477"), [['medkit', 2], ['bandage', 6], ['gauze', 4], ['antibiotic', 2]]], [english("phrase.ac736741725b77"), [['762r', 60], ['rgd5', 2], ['papers', 2]]]];
const crewVariants = [[english("phrase.bd8f772c9ce8d6"), [['pm', 1], ['9x18', 8], ['water', 1], ['papers', 1]]], [english("phrase.0375455a70be78"), [['ration', 3], ['water', 2], ['blanket', 1], ['flora', 1]]], [english("phrase.5811b97f305231"), [['radio', 1], ['battery', 2], ['map', 1], ['papers', 1]]], [english("phrase.853995761a9045"), [['bandage', 3], ['painkiller', 1], ['water', 2], ['gauze', 2]]], [english("phrase.fad70c09c11bc5"), [['aks74u', 1], ['545', 20], ['toolkit', 1]]]];
const foodVariants = [[english("phrase.92e4a586fe2ba2"), [['potatoes', 6], ['cabbage', 3], ['carrots', 3], ['onions', 2]]], [english("phrase.5e80193787d745"), [['bread', 6], ['rye', 3], ['hardtack', 4], ['wafers', 2]]], [english("phrase.fe27cd858987c1"), [['rice', 4], ['sugar', 3], ['tea', 2], ['tin', 3]]], [english("phrase.0f8011320674d0"), [['eggs', 4], ['kefir', 3], ['condensed-milk', 2], ['bread', 2]]], [english("phrase.9fbcf07ab5ec72"), [['fish-tin', 4], ['pickle', 3], ['condensed-milk', 2], ['chocolate', 2]]]];
const fuelVariants = [[english("phrase.6c7039b9fe7c59"), [['fuel', 6], ['papers', 1], ['water', 1]]], [english("phrase.847d567cf3ba5f"), [['fuel', 4], ['spares', 2], ['toolkit', 1]]], [english("phrase.4ffcb68723fc4f"), [['fuel', 3], ['bread', 2], ['water', 2], ['coat', 1]]], [english("phrase.f600a7b814083a"), [['fuel', 4], ['blanket', 2], ['rope', 1], ['matches', 2]]], [english("phrase.af93e3c803109d"), [['fuel', 5], ['battery', 1], ['wire', 2], ['soap', 1]]]];
const workerVariants = [['carpenters', [['toolkit', 1], ['rope', 2], ['cloth', 2], ['bread', 2]]], [english("phrase.84aff8e745207e"), [['wire', 4], ['battery', 1], ['torch', 1], ['water', 2]]], ['mechanics', [['spares', 3], ['toolkit', 1], ['soap', 2], ['gloves', 1]]], [english("phrase.52775557bd8b3a"), [['scrap', 4], ['rope', 2], ['work-coat', 1], ['water', 2]]], [english("phrase.aaa4bef655a514"), [['toolkit', 1], ['bandage', 3], ['gauze', 2], ['bread', 2]]]];
export const lootVariants = Object.fromEntries(traffic.map(t => { const base = t.faction !== 'civilian' ? (t.archetype === 'supply' || t.platform === 'artillery' ? supplyVariants : t.platform === 'armored' ? crewVariants : militaryVariants) : ['produce', 'food-delivery'].includes(t.id) ? foodVariants : t.id === 'fuel-tanker' ? fuelVariants : ['tool-transport', 'repair-crew', 'workers'].includes(t.id) ? workerVariants : t.archetype === 'cargo' || t.cargo === 'industrial' || t.cargo === 'mechanic' ? cargoVariants : civilVariants; return [t.id, base.map(([name, goods], n) => ({ id: t.id + '-' + n, name, goods: goods.map(([id, q]) => [t.faction === 'ichkeria' && id === 'ak74' ? 'akm' : t.faction === 'ichkeria' && id === '545' ? '762x39' : id, q]) }))]; }));
export function truckProfiles(t) { if (!/truck|ural|kamaz|flatbed|GAZ-53/i.test(t.vehicle))
    return []; if (t.id === 'fuel-tanker')
    return ['fuel']; if (t.id === 'produce' || t.id === 'food-delivery')
    return ['produce']; if (t.cargo === 'medical' || t.archetype === 'military-medical')
    return ['medical']; if (t.id === 'tool-transport' || t.cargo === 'industrial')
    return ['tools']; return t.faction === 'civilian' ? ['commercial', 'produce', 'clothing', 'tools'] : ['ammunition', 'field-food', 'clothing', 'medical', 'mixed-military']; }
for (const t of traffic) {
    const ids = truckProfiles(t);
    if (ids.length)
        lootVariants[t.id] = cargoProfiles.filter(p => ids.includes(p.id)).flatMap(p => p.variants.map(v => ({ id: t.id + '-' + v.id, name: v.name, goods: v.goods.map(([id, q]) => [t.faction === 'civilian' && id === 'flora' ? 'coat' : t.faction === 'civilian' && id === 'afghanka' ? 'coat' : t.faction === 'ichkeria' && id === 'ak74' ? 'akm' : t.faction === 'ichkeria' && id === '545' ? '762x39' : id, q]) })));
}
export const itemLootSources = Object.fromEntries(items.map(i => [i.id, { sources: i.sources, year: i.year, rarity: i.rarity, eligible: i.lootEligible !== false, preferred: i.rarity >= 5 ? english("phrase.603f80ebc563b5") : i.category === english("phrase.fec80bef0d8a00") ? english("phrase.d466cd91f8b316") : i.category === english("phrase.1710782c5d15b9") || i.category === english("phrase.22614ace1aef77") || i.category === english("phrase.01a4847fb229da") ? english("phrase.800a9d85f0c96e") : english("phrase.42682c92a68bb4") }]));
export function encounterLoot(s, targetId, variantIndex, personnel) {
    const t = traffic.find(t => t.id === targetId);
    if (!t)
        return [];
    const variant = lootVariants[t.id][variantIndex ?? Math.floor(core.random(s) * lootVariants[t.id].length)], goods = new Map();
    const add = (id, q) => { if (itemById[id].year <= core.year(s))
        goods.set(id, (goods.get(id) || 0) + q); };
    for (const [id, q] of variant.goods) {
        const replacement = t.faction === 'ichkeria' && id === 'ak74' ? 'akm' : t.faction === 'ichkeria' && id === '545' ? '762x39' : id;
        add(replacement, q);
    }
    const scarceCargo = t.faction !== 'civilian' && /supply|cache|abandoned|equipment/i.test(t.archetype + ' ' + t.description) ? drawHistorical(acquisitionFor(s, 'cargo', t.faction, { security: t.archetype === 'abandoned' && t.faction === 'federal' && ['grozny', 'gudermes', 'argun'].includes(s.location) || /security|special|police|OMON|SOBR/i.test(t.equipment + ' ' + t.description) }), () => core.random(s)) : undefined;
    // Characteristic cargo is recorded separately from personal equipment; it is never universal military gear.
    for (const [id, q] of t.loot)
        if (!goods.has(id))
            add(id, q);
    if (t.faction === 'civilian' && t.cargo === 'medical')
        for (const [id, q] of [['bandage', 3], ['gauze', 2]])
            add(id, q);
    if (t.faction === 'civilian' && ['personal', 'van', 'cargo'].includes(t.archetype || '') && !['family-car', 'produce', 'food-delivery'].includes(t.id) && core.random(s) < .08) {
        const id = core.random(s) < .5 ? 'toz34' : 'izh27';
        add(id, 1);
        add('12g', 4 + Math.floor(core.random(s) * 5));
    }
    if (t.faction !== 'civilian') {
        for (const id of [...goods.keys()])
            if (itemById[id].category === english("phrase.1710782c5d15b9") || itemById[id].slot === 'armor' || itemById[id].slot === 'head' || itemById[id].slot === 'clothing')
                goods.delete(id);
    }
    s.quests[english("phrase.b1f96cd7d8574d", { p0: t.id })] = lootVariants[t.id].indexOf(variant);
    const stacks = [];
    for (const [id, qty] of goods) {
        const i = itemById[id], individual = !!i.slot;
        for (let n = 0; n < (individual ? qty : 1); n++)
            stacks.push({ uid: 'loot-' + ++s.serial, id, qty: individual ? 1 : qty, condition: 45 + Math.floor(core.random(s) * 51), loaded: 0 });
    }
    if (scarceCargo)
        stacks.push({ uid: 'cargo-scarce-' + ++s.serial, id: scarceCargo.id, qty: 1, condition: 45 + Math.floor(core.random(s) * 41), loaded: 0 });
    if (t.faction !== 'civilian') {
        const people = personnel || Array.from({ length: s.target?.id === targetId ? s.target.count : s.battle?.target === targetId ? s.battle.count : t.count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false }));
        stacks.push(...personnelManifest(s, t, people));
    }
    return stacks;
}
export function encounterChoices(s) { const target = s.target; if (!target)
    return []; if (target.threatStep === 'failed')
    return ['engage', 'pass']; if (target.offer || target.threatStep === 'reward')
    return ['accept-offer', 'reject-offer', 'engage', 'pass']; const choices = baseEncounterChoices(s); if (!choices.includes('engage'))
    choices.push('engage'); const gun = core.activeWeapon(s.party[0]), t = traffic.find(t => t.id === target.id); if (gun && gun.condition > 25 && t.archetype !== 'abandoned' && !target.demanded) {
    if (!target.threatStep)
        choices.push('threaten');
    if ((target.cash || 0) > 0)
        choices.push('demand-cash');
    if (target.intelKnown && target.inventory?.some(x => x.qty > 0 && itemById[x.id].category !== english("phrase.233259128db1f0")))
        choices.push('demand-item');
    choices.push('demand-info');
    if (target.threatStep === 'choose')
        choices.push('cancel-threat');
} return [...new Set(choices)]; }
