const additionalBackgrounds=[
  {
    "id": "rail-porter",
    "name": "Railway baggage porter",
    "location": "grozny",
    "cash": 430,
    "skills": [
      4,
      1,
      3,
      2,
      5,
      5
    ],
    "kit": [
      "map",
      "rope",
      "hardtack"
    ],
    "clothing": "work-coat",
    "companion": "boris",
    "advantage": "A roomy travel bag and station-route experience",
    "disadvantage": "Unarmed, with limited medical supplies",
    "familiarity": "Civilian railway freight",
    "route": "driver",
    "rep": {
      "civilian": 3
    },
    "bag": "bag-canvas-travel",
    "supplies": {
      "water": 2,
      "hardtack": 3,
      "rope": 1,
      "map": 1,
      "papers": 1,
      "bandage": 1
    },
    "condition": 80
  },
  {
    "id": "bakery-worker",
    "name": "Bakery apprentice",
    "location": "achkhoy",
    "cash": 310,
    "skills": [
      5,
      1,
      4,
      2,
      3,
      5
    ],
    "kit": [
      "bread",
      "rye",
      "matches"
    ],
    "clothing": "coat",
    "companion": "adam",
    "advantage": "Food reserves and trusted household contacts",
    "disadvantage": "Small schoolbag and no firearm experience",
    "familiarity": "Village bakers and food queues",
    "route": "displaced",
    "rep": {
      "civilian": 5
    },
    "bag": "bag-school",
    "supplies": {
      "bread": 4,
      "rye": 2,
      "water": 1,
      "matches": 1,
      "cloth": 1,
      "papers": 1
    },
    "condition": 85
  },
  {
    "id": "postal-runner",
    "name": "Informal postal runner",
    "location": "argun",
    "cash": 390,
    "skills": [
      4,
      1,
      4,
      2,
      5,
      4
    ],
    "kit": [
      "map",
      "papers",
      "torch"
    ],
    "clothing": "padded-jacket",
    "companion": "timur",
    "advantage": "Compact kit, documents and good route observation",
    "disadvantage": "No firearm and little food or medicine",
    "familiarity": "Household messages and local foot routes",
    "route": "displaced",
    "rep": {
      "civilian": 4
    },
    "bag": "bag-canvas-shoulder",
    "supplies": {
      "water": 1,
      "hardtack": 2,
      "map": 1,
      "compass": 1,
      "torch": 1,
      "papers": 1,
      "bandage": 1
    },
    "condition": 80
  },
  {
    "id": "river-worker",
    "name": "River landing worker",
    "location": "chervlennaya",
    "cash": 470,
    "skills": [
      5,
      2,
      3,
      2,
      4,
      4
    ],
    "kit": [
      "rope",
      "knife",
      "torch"
    ],
    "clothing": "work-coat",
    "companion": "boris",
    "advantage": "Useful rope, work gear and practical endurance",
    "disadvantage": "Limited bag capacity and no vehicle or firearm",
    "familiarity": "River cargo landings",
    "route": "driver",
    "rep": {
      "civilian": 3
    },
    "bag": "bag-field-utility",
    "supplies": {
      "rope": 1,
      "knife": 1,
      "torch": 1,
      "boots": 1,
      "water": 2,
      "tin": 1,
      "papers": 1
    },
    "condition": 70
  },
  {
    "id": "shopkeeper",
    "name": "Small-shop proprietor",
    "location": "gudermes",
    "cash": 760,
    "skills": [
      3,
      1,
      5,
      2,
      3,
      6
    ],
    "kit": [
      "soap",
      "tea",
      "sugar"
    ],
    "clothing": "coat",
    "companion": "madina",
    "advantage": "Cash, bargaining experience and useful small trade goods",
    "disadvantage": "Unarmed and inexperienced outdoors",
    "familiarity": "Civilian household retail",
    "route": "driver",
    "rep": {
      "civilian": 5
    },
    "bag": "bag-courier-fur",
    "supplies": {
      "soap": 3,
      "tea": 2,
      "sugar": 2,
      "tin": 2,
      "water": 1,
      "papers": 1,
      "cloth": 1
    },
    "condition": 85
  },
  {
    "id": "backroom-runner",
    "name": "Backroom delivery associate",
    "location": "grozny",
    "cash": 290,
    "skills": [
      4,
      3,
      2,
      1,
      5,
      5
    ],
    "kit": [
      "pm",
      "9x18",
      "papers"
    ],
    "clothing": "work-coat",
    "companion": "timur",
    "advantage": "A worn basic sidearm and discreet-route experience",
    "disadvantage": "Poor local trust, little cash and weak first aid",
    "familiarity": "PM pistol; informal deliveries",
    "route": "displaced",
    "rep": {
      "civilian": -4,
      "federal": -3
    },
    "bag": "bag-civilian-concealment",
    "supplies": {
      "pm": 1,
      "9x18": 8,
      "papers": 1,
      "torch": 1,
      "hardtack": 2,
      "water": 1,
      "bandage": 1
    },
    "condition": 48
  },
  {
    "id": "armory-clerk",
    "name": "Former supply-room clerk",
    "location": "tolstoy",
    "cash": 240,
    "skills": [
      3,
      3,
      4,
      2,
      4,
      4
    ],
    "kit": [
      "pm",
      "9x18",
      "ration",
      "papers"
    ],
    "clothing": "afghanka",
    "companion": "lev",
    "advantage": "Basic sidearm, ration stores and allocation paperwork",
    "disadvantage": "Low savings and conspicuous surplus clothing",
    "familiarity": "PM pistol; routine supply paperwork",
    "route": "driver",
    "rep": {
      "federal": 3,
      "civilian": 0
    },
    "bag": "bag-field-utility",
    "supplies": {
      "pm": 1,
      "9x18": 8,
      "ration": 2,
      "papers": 1,
      "map": 1,
      "bandage": 2,
      "water": 1
    },
    "condition": 55
  },
  {
    "id": "forestry-warden",
    "name": "Forestry caretaker",
    "location": "bamut",
    "cash": 210,
    "skills": [
      5,
      3,
      2,
      2,
      5,
      3
    ],
    "kit": [
      "shotgun",
      "12g",
      "compass"
    ],
    "clothing": "padded-jacket",
    "companion": "umar",
    "advantage": "Warm field clothing, a basic hunting gun and outdoor knowledge",
    "disadvantage": "Few cartridges, little cash and limited negotiations",
    "familiarity": "Civilian hunting shotgun; forest maintenance",
    "route": "guide",
    "rep": {
      "civilian": 2
    },
    "bag": "bag",
    "supplies": {
      "shotgun": 1,
      "12g": 6,
      "compass": 1,
      "rope": 1,
      "knife": 1,
      "boots": 1,
      "hardtack": 2,
      "water": 1,
      "papers": 1
    },
    "condition": 57
  }
];
import { itemById, npcs } from './data.mjs';
export const skillNames = ['survival', 'combat', 'social', 'medical', 'scouting', 'negotiation'];
const b = (id, name, location, cash, skills, kit, clothing, companion, advantage, disadvantage, familiarity, route = 'guide', rep = { civilian: 2 }) => ({ id, name, location, cash, skills, kit, clothing, companion, advantage, disadvantage, familiarity, route, rep, eventCategories: ['professional', 'conscript', 'nco', 'officer', 'police', 'border-worker'].includes(id) ? ['Federal', 'Routes', 'Companions'] : route === 'medic' ? ['Medicine', 'Companions'] : route === 'driver' ? ['Commerce', 'Civilians', 'Companions'] : route === 'guide' ? ['Weather', 'Separatist', 'Companions'] : ['Civilians', 'Ethics', 'Companions'], weaponFamiliarity: kit.filter(id => itemById[id]?.category === 'Weapon'), story: `${advantage}. ${disadvantage}. Help reconnect a ${route === 'medic' ? 'civilian clinic' : route === 'driver' ? 'supply road' : route === 'displaced' ? 'separated household' : 'mountain household'}.` });
export const backgrounds = [
    b('displaced', 'Displaced schoolteacher', 'slep', 380, [4, 1, 5, 2, 2, 4], ['letter', 'bread'], 'coat', 'seda', 'Trusted with family records', 'Little weapons training', 'Civilian aid contacts', 'displaced'),
    b('medic', 'Civilian clinic orderly', 'nazran', 520, [3, 1, 3, 5, 2, 3], ['medkit', 'bandage'], 'medical-coat', 'seda', 'Experienced wound care', 'Unarmed and dependent on supplies', 'Clinic workers', 'medic', { civilian: 5, federal: 1 }),
    b('driver', 'Workshop driver', 'shali', 900, [3, 2, 3, 2, 4, 3], ['spares', 'map'], 'work-coat', 'boris', 'More cash and route knowledge', 'No vehicle included', 'Civilian logistics', 'driver'),
    b('guide', 'Foothill shepherd', 'achkhoy', 260, [5, 2, 2, 2, 5, 2], ['rope', 'map'], 'padded-jacket', 'umar', 'Strong terrain knowledge', 'Very little cash', 'Foothill households'),
    b('professional', 'Former professional soldier', 'tolstoy', 180, [3, 6, 1, 2, 4, 2], ['ak74', '545'], 'afghanka', 'boris', 'Rifle training and a worn rifle', 'Low civilian trust and cash', 'AK-74; federal service', 'driver', { federal: 4, civilian: -3 }),
    b('conscript', 'Returned conscript', 'slep', 220, [3, 4, 2, 2, 4, 3], ['pm', '9x18'], 'padded-jacket', 'umar', 'Basic service weapons familiarity', 'Limited ammunition and savings', 'PM pistol; conscription', 'displaced'),
    b('nco', 'Former military NCO', 'gudermes', 200, [3, 5, 3, 2, 4, 3], ['akm', '762x39', 'map'], 'afghanka', 'boris', 'Combat and group coordination', 'Conspicuous service clothing', 'AKM; squad leadership', 'driver', { federal: 3, civilian: -2 }),
    b('officer', 'Former junior officer', 'chervlennaya', 340, [2, 4, 4, 2, 3, 5], ['pm', '9x18', 'map', 'radio'], 'afghanka', 'musa', 'Negotiation and communications', 'Weaker field endurance', 'PM; staff work', 'driver', { federal: 5, civilian: -2 }),
    b('police', 'Former police constable', 'argun', 280, [3, 4, 3, 2, 3, 4], ['pm', '9x18', 'torch'], 'work-coat', 'boris', 'Sidearm and local negotiation', 'Distrust at unfamiliar posts', 'PM; local police', 'displaced', { civilian: 0, federal: 2 }),
    b('guard', 'Former depot security guard', 'shali', 360, [3, 3, 3, 2, 4, 3], ['shotgun', '12g', 'torch'], 'coat', 'boris', 'Close security and observation', 'Short range weapon', 'Hunting shotgun; depot checks', 'driver'),
    b('combat-medic', 'Former combat medic', 'gudermes', 210, [3, 3, 2, 6, 3, 3], ['medkit', 'bandage', 'pm', '9x18'], 'medical-coat', 'seda', 'Exceptional medical care', 'Small reserve of medicine', 'PM; field first aid', 'medic', { civilian: 3, federal: 2 }),
    b('field-mechanic', 'Former field mechanic', 'argun', 600, [4, 2, 2, 2, 4, 4], ['spares', 'toolkit', 'fuel'], 'work-coat', 'ruslan', 'Tools and useful barter goods', 'Heavy initial tools', 'Vehicle maintenance', 'driver'),
    b('truck-driver', 'Former truck driver', 'gudermes', 780, [4, 2, 3, 2, 4, 3], ['spares', 'fuel', 'map'], 'work-coat', 'boris', 'Route and cargo knowledge', 'No truck available', 'Transport depots', 'driver'),
    b('scout', 'Former reconnaissance scout', 'gorge', 120, [4, 5, 1, 2, 6, 2], ['compass', 'map', 'akms', '762x39'], 'afghanka', 'umar', 'Strong observation and rifle familiarity', 'Very low cash and social standing', 'AKMS; field reconnaissance'),
    b('border-worker', 'Former checkpoint clerk', 'chervlennaya', 440, [3, 2, 4, 2, 4, 5], ['map', 'radio', 'papers'], 'coat', 'musa', 'Documents and negotiation', 'No combat advantage', 'Checkpoint procedures', 'displaced', { federal: 3, civilian: 1 }),
    b('hunter', 'Former village hunter', 'vedeno', 190, [5, 3, 2, 2, 5, 2], ['shotgun', '12g', 'rope'], 'padded-jacket', 'umar', 'Outdoor survival and observation', 'Few shotgun cartridges', 'Hunting shotgun; woodland routes'),
    b('rural', 'Rural household resident', 'shali', 300, [5, 2, 3, 2, 3, 3], ['potatoes', 'rye', 'rope'], 'padded-jacket', 'adam', 'Resilient and well supplied with food', 'Few trade contacts', 'Village households'),
    b('mountain-guide', 'Mountain route guide', 'shatoy', 170, [5, 2, 2, 2, 6, 3], ['compass', 'rope', 'map'], 'padded-jacket', 'umar', 'Excellent mountain observation', 'Limited money and weapons', 'Southern foot trails'),
    b('responder', 'Civilian emergency responder', 'nazran', 460, [4, 2, 3, 5, 3, 3], ['bandage', 'medkit', 'torch'], 'work-coat', 'seda', 'Medical and survival experience', 'No firearm', 'Aid crews', 'medic', { civilian: 5 }),
    b('warehouse', 'Former warehouse worker', 'argun', 640, [3, 2, 3, 2, 4, 4], ['cloth', 'soap', 'ration'], 'work-coat', 'boris', 'Trade goods and negotiation', 'Ordinary combat training', 'Warehouse stock and civilian trade', 'driver'),
    b('radio-tech', 'Former radio technician', 'gudermes', 510, [3, 2, 3, 2, 5, 4], ['radio', 'spares', 'map'], 'work-coat', 'musa', 'Communications and route intelligence', 'Bulky fragile equipment', 'Civilian radio networks', 'driver'),
    b('construction', 'Former construction worker', 'shali', 550, [5, 2, 2, 2, 3, 4], ['toolkit', 'rope', 'cloth'], 'work-coat', 'ruslan', 'Endurance and valuable tools', 'Heavy starting load', 'Civilian building crews', 'driver'),
    b('civilian-trained', 'Civilian shooting-club member', 'slep', 260, [3, 4, 3, 2, 4, 3], ['mosin', '762r', 'map'], 'coat', 'umar', 'Bolt action rifle familiarity', 'Low rate of fire and no field service', 'Mosin sporting practice', 'displaced'),
    b('market-trader', 'Market transporter', 'achkhoy', 720, [3, 1, 5, 2, 3, 6], ['soap', 'cloth', 'rye'], 'coat', 'boris', 'Negotiation and trade contacts', 'Weak combat skills', 'Civilian markets', 'driver', { civilian: 5 })
];
for (const row of additionalBackgrounds) {
    const bg = b(row.id, row.name, row.location, row.cash, row.skills, row.kit, row.clothing, row.companion, row.advantage, row.disadvantage, row.familiarity, row.route, row.rep);
    bg.bag = row.bag;
    bg.supplies = row.supplies;
    bg.condition = row.condition;
    backgrounds.push(bg);
}
export const origins = [{ id: 'local', label: 'Local household', rep: 2, cash: 0, description: 'Civilian neighbors recognize your family.' }, { id: 'displaced', label: 'Recently displaced', rep: 1, cash: -40, description: 'A spare bread portion, but transport has spent ₽40.' }, { id: 'returning', label: 'Returning worker', rep: 0, cash: 60, description: 'Saved wages add ₽60; fewer local introductions.' }];
export const survivalOptions = [{ id: 'balanced', label: 'Balanced preparation', bonus: 'social', item: 'bread' }, { id: 'outdoors', label: 'Outdoor preparation', bonus: 'survival', item: 'matches' }, { id: 'first-aid', label: 'First aid practice', bonus: 'medical', item: 'bandage' }, { id: 'observation', label: 'Route observation', bonus: 'scouting', item: 'map' }];
export const circumstances = [{ id: 'standard', label: 'Carried household kit', cash: 0, item: 'water' }, { id: 'light', label: 'Travel light', cash: 80, item: 'bread' }, { id: 'relief', label: 'Helping a relief crew', cash: -60, item: 'bandage' }];
export const playerPortraits = Array.from({ length: 20 }, (_, i) => ({ id: 'player-' + String(i + 1).padStart(2, '0'), image: '/art/player-' + String(i + 1).padStart(2, '0') + '.png', name: ['Young traveler', 'Workshop veteran', 'Clinic worker', 'Village elder', 'Field mechanic', 'Returned conscript', 'Household organizer', 'Shepherd', 'Emergency volunteer', 'Radio technician', 'Forest worker', 'Student traveler', 'Retired resident', 'Former serviceman', 'Relief worker', 'Market worker', 'Schoolteacher', 'Truck driver', 'Utility worker', 'Hunter'][i] }));
export const defaultProfile = () => ({ background: 'displaced', name: 'Survivor', age: 32, identity: 'Civilian traveler', skills: Object.fromEntries(skillNames.map((k, i) => [k, backgrounds[0].skills[i]])), companion: false, kit: 'provisions', portrait: playerPortraits[0].id, origin: 'local', survival: 'balanced', circumstance: 'standard', companions: [], purchases: {}, debug: false });
export const rareStartRules = { police: [{ id: 'mp443', rate: .006, laterRate: .008 }, { id: 'kedr', rate: .003, laterRate: .005 }], guard: [{ id: 'kedr', rate: .004, laterRate: .006 }], 'armory-clerk': [{ id: 'mp443', rate: .004, laterRate: .006 }, { id: 'kedr', rate: .003, laterRate: .004 }], 'backroom-runner': [{ id: 'skorpion', rate: .003, laterRate: .004 }] };
function startingRoll(seed, bg, startYear) { let h = (seed >>> 0) ^ startYear; for (const c of bg + '|starting-variant')
    h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; for (let i = 0; i < 3; i++)
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; }
export function startingLoadout(p, startYear = 1999, seed = p.loadoutSeed ?? 0) {
    const bg = backgrounds.find(b => b.id === p.background) || backgrounds[0], o = origins.find(x => x.id === p.origin) || origins[0], c = circumstances.find(x => x.id === p.circumstance) || circumstances[0], v = survivalOptions.find(x => x.id === p.survival), bagId = bg.bag || 'bag';
    const goods = bg.supplies ? { [bg.clothing]: 1, [bagId]: 1, ...bg.supplies } : { bread: 2, water: 2, bandage: 2, knife: 1, [bg.clothing]: 1, [bagId]: 1, papers: 1, matches: 1 };
    if (!bg.supplies)
        for (const id of bg.kit)
            goods[id] = (goods[id] || 0) + (itemById[id].category === 'Ammunition' ? 12 : 1);
    const baseWeapon = bg.kit.find(id => itemById[id].category === 'Weapon');
    let rareWeapon;
    if (startYear >= 2003 && baseWeapon) {
        let roll = startingRoll(p.loadoutSeed ?? seed, bg.id, startYear);
        for (const rule of rareStartRules[bg.id] || []) {
            const rate = startYear >= 2006 ? (rule.laterRate ?? rule.rate) : rule.rate;
            roll -= rate;
            if (roll < 0) {
                if (itemById[rule.id]?.year <= startYear) {
                    rareWeapon = rule.id;
                    delete goods[baseWeapon];
                    const oldAmmo = itemById[baseWeapon].ammo;
                    const rounds = goods[oldAmmo] || 8;
                    delete goods[oldAmmo];
                    goods[rule.id] = 1;
                    goods[itemById[rule.id].ammo] = rounds;
                }
                break;
            }
        }
    }
    for (const id of [c.item, ...(v ? [v.item] : []), ...(o.id === 'displaced' ? ['bread'] : []), ...(p.kit === 'medicine' ? ['bandage', 'bandage'] : ['water'])])
        goods[id] = (goods[id] || 0) + 1;
    const capacity = 12 + itemById[bagId].capacity;
    let cash = p.debug ? 100000 : bg.cash + o.cash + c.cash;
    const ammunition = [...new Set(Object.keys(goods).filter(id => itemById[id].category === 'Weapon').map(id => itemById[id].ammo).filter(Boolean))], purchaseIds = ['bread', 'water', 'bandage', ...ammunition];
    for (const [id, n] of Object.entries(p.purchases || {}))
        if (purchaseIds.includes(id) && itemById[id].year <= startYear && Number.isInteger(n) && n > 0 && n <= 30 && itemById[id].price * n <= cash && (p.debug || Object.entries(goods).reduce((mass, [good, q]) => mass + itemById[good].weight * q, 0) + itemById[id].weight * n <= capacity)) {
            goods[id] = (goods[id] || 0) + n;
            cash -= itemById[id].price * n;
        }
    for (const id of Object.keys(goods))
        if (itemById[id].year > startYear)
            delete goods[id];
    const mass = Object.entries(goods).reduce((n, [id, q]) => n + itemById[id].weight * q, 0);
    return { bg, goods, cash, bagId, mass, capacity, ammunition, purchaseIds, rareWeapon, weaponCondition: rareWeapon ? 55 : bg.condition ?? 90, rep: { ...bg.rep, civilian: (bg.rep.civilian || 0) + o.rep }, companions: (p.companions?.length ? p.companions : (p.companion ? [bg.companion] : [])).filter(id => id === bg.companion && npcs.some(n => n.id === id)).slice(0, 1) };
}
