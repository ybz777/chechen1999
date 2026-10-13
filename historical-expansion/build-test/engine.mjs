import { recordCombatFire } from './combatAudio.mjs';
import { drawHistorical, acquisitionFor, isHistorical } from './distribution.mjs';
import { syncWallet, creditRubles } from './currency.mjs';
import { openPersonnelContact, personalCount } from './squad.mjs';
import { weaponPerformance } from './performance.mjs';
import { economyStock, economyPrice, economyAccessible, economySource, selectedTrader, traderStatus, traderById } from './economy.mjs';
import { backgrounds } from './characters.mjs';
import { enforceRules } from './rules.mjs';
import { items, itemById, locations, locationById, factions, npcs } from './data.mjs';
import { events, eventById } from './events.mjs';
export const VERSION = 1;
export const clone = (s) => JSON.parse(JSON.stringify(s));
export function random(s) { s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0; return s.seed / 4294967296; }
export const day = (s) => Math.floor(s.time / 1440);
export const year = (s) => new Date(s.time * 60000).getUTCFullYear();
export function log(s, message) { s.history.unshift(`${new Date(s.time * 60000).toISOString().slice(0, 16).replace('T', ' ')} · ${message}`); s.history = s.history.slice(0, 200); }
export function newGame(startYear = 1999, seed = Date.now() >>> 0) { const s = { version: VERSION, seed, serial: 0, time: Date.UTC(startYear, 10, 12, 7, 30) / 60000, location: 'slep', site: 'Tent camp', weather: 'Overcast', health: 88, hunger: 75, thirst: 80, fatigue: 76, morale: 55, bleeding: 0, injuries: [], cash: 380, faction: null, rep: { civilian: 0, federal: 0, ichkeria: 0, local: 0 }, party: [{ id: 'player', name: 'Survivor', inventory: [], equipment: {}, health: 88 }], storage: {}, shelters: [], discovered: locations.filter(l => !l.hidden).map(l => l.id), seen: {}, searched: {}, quests: {}, offers: [], pending: null, combat: null, history: [], merchant: {}, vehicle: null, npcMemory: {}, outcome: null, scouted: {}, resolved: {}, dead: false }; for (const [id, qty] of [['bread', 2], ['water', 2], ['bandage', 2], ['knife', 1], ['coat', 1], ['bag', 1], ['papers', 1], ['matches', 1]])
    add(s, id, qty, 90, 0); for (const slot of ['melee', 'clothing', 'backpack']) {
    const st = s.party[0].inventory.find(x => itemById[x.id].slot === slot);
    s.party[0].equipment[slot] = st.uid;
} log(s, 'You arrive alone in Ingushetia. Find food, shelter and trusted contacts before heading east. Events and characters are fictional.'); stock(s); return s; }
export const person = (s, id = 'player') => s.party.find(p => p.id === id);
export const equipped = (p, slot) => p.inventory.find(x => x.uid === p.equipment[slot]);
export const activeWeapon = (p) => equipped(p, p.activeWeaponSlot || 'primary') || equipped(p, p.activeWeaponSlot === 'sidearm' ? 'primary' : 'sidearm');
export const weight = (p) => p.inventory.reduce((sum, x) => sum + itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0), 0);
export const capacity = (p) => 12 + (itemById[equipped(p, 'backpack')?.id || '']?.capacity || 0);
export const magazineSize = (id) => itemById[id]?.category === 'Magazine' ? itemById[id].capacity : (itemById[id]?.feed || 0);
export const ownedQuantity = (s, id) => [...s.party.flatMap(p => p.inventory), ...Object.values(s.storage).flat(), ...(s.shared || []), ...(s.vehicle?.cargo || [])].reduce((n, x) => n + (x.id === id ? x.qty : 0) + (itemById[x.id].ammo === id ? x.loaded : 0), 0);
export const supplyPerson = (s, id, pid = 'player') => person(s, person(s, pid)?.temporary && person(s, pid).inventory.some(x => x.id === id) ? pid : s.inventoryMode === 'unified' && !itemById[id]?.slot && itemById[id]?.category !== 'Magazine' ? 'player' : pid);
export const quantity = (s, id, pid = 'player') => supplyPerson(s, id, pid).inventory.filter(x => x.id === id).reduce((n, x) => n + x.qty, 0);
export function add(s, id, qty = 1, condition = 80, index = 0) { const p = s.party[index], i = itemById[id]; if (!i || qty <= 0)
    return false; if (id === 'rubles')
    return creditRubles(s, qty); if (!s.debug && weight(p) + i.weight * qty > capacity(p)) {
    log(s, `Cannot carry ${qty} × ${i.name}: reduce your load.`);
    return false;
} const existing = !i.slot && i.category !== 'Magazine' && p.inventory.find(x => x.id === id && x.condition === condition); if (existing)
    existing.qty += qty;
else if (i.slot || i.category === 'Magazine') {
    for (let n = 0; n < qty; n++)
        p.inventory.push({ uid: `i-${++s.serial}`, id, qty: 1, condition, loaded: 0 });
}
else
    p.inventory.push({ uid: `i-${++s.serial}`, id, qty, condition, loaded: 0 }); return true; }
export function remove(s, id, qty = 1, pid = 'player', uid) { const p = supplyPerson(s, id, pid); if (id === 'rubles') {
    if (s.cash < qty)
        return false;
    s.cash -= qty;
    syncWallet(s);
    return true;
} if (!p || p.inventory.filter(x => x.id === id && (!uid || x.uid === uid)).reduce((n, x) => n + x.qty, 0) < qty)
    return false; for (const x of [...p.inventory]) {
    if (x.id !== id || uid && x.uid !== uid)
        continue;
    const taken = Math.min(qty, x.qty);
    x.qty -= taken;
    qty -= taken;
    if (x.qty === 0) {
        for (const slot in p.equipment)
            if (p.equipment[slot] === x.uid)
                delete p.equipment[slot];
        p.inventory = p.inventory.filter(y => y.uid !== x.uid);
    }
    if (!qty)
        break;
} return true; }
export function advance(s, minutes) { if (s.completing)
    return; const previous = s.time; s.time += minutes; for (const [date, note] of milestones) {
    const mark = Date.parse(date) / 60000;
    if (previous < mark && s.time >= mark)
        log(s, note);
} const skill = s.profile?.skills?.survival || 2; s.hunger -= minutes * .014 * (1 - skill * .025); s.thirst -= minutes * .024 * (1 - skill * .025); s.fatigue -= minutes * .012; s.health -= s.bleeding * minutes * .035; if (s.injuries.some(i => i.startsWith('Severe')))
    s.fatigue -= minutes * .006; if (s.hunger < 0)
    s.health += s.hunger * .08; if (s.thirst < 0)
    s.health += s.thirst * .15; if (s.fatigue < 0)
    s.health += s.fatigue * .05; if (random(s) < minutes / 480)
    s.weather = (new Date(s.time * 60000).getUTCMonth() < 3 || new Date(s.time * 60000).getUTCMonth() > 10 ? ['Overcast', 'Snow', 'Clear', 'Cold wind', 'Fog'] : ['Overcast', 'Rain', 'Clear', 'Wind', 'Fog'])[Math.floor(random(s) * 5)]; for (const p of s.party.slice(1)) {
    if (p.hunger !== undefined)
        p.hunger = Math.max(0, p.hunger - minutes * .012);
    if (p.thirst !== undefined)
        p.thirst = Math.max(0, p.thirst - minutes * .02);
    if (p.energy !== undefined)
        p.energy = Math.max(0, p.energy - minutes * .01);
    if ((p.hunger === 0 || p.thirst === 0) && !s.debug)
        p.health = Math.max(0, p.health - minutes * .005);
} normalize(s); }
export function normalize(s) { for (const k of ['health', 'hunger', 'thirst', 'fatigue', 'morale'])
    s[k] = Math.max(0, Math.min(100, s[k])); s.bleeding = Math.max(0, s.bleeding); s.cash = Math.max(0, Math.round(s.cash)); s.dead = s.health <= 0; person(s).health = s.health; enforceRules(s); if (s.currencyMode)
    syncWallet(s); }
export function requirement(s, req) { if (!req)
    return ''; for (const token of req.split(',')) {
    const [kind, key, value] = token.split(':');
    if (kind === 'item' && quantity(s, key) < +value)
        return `Needs ${value} × ${itemById[key]?.name || key}`;
    if (kind === 'cash' && s.cash < +key)
        return `Needs ₽${key}`;
    if (kind === 'rep' && s.rep[key] < +value)
        return `Needs ${value} reputation with ${factions[key].name}`;
} return ''; }
export function siteContext(site) { return /market|shop|bakery|square/i.test(site) ? 'market' : /hospital|clinic|medical/i.test(site) ? 'clinic' : /checkpoint/i.test(site) ? 'checkpoint' : /garage|repair|workshop|factory|tool/i.test(site) ? 'workshop' : /path|ridge|trail|gorge|forest|creek|spring|bridge|orchard/i.test(site) ? 'outdoors' : /camp|shelter|hut|house|stairwell|cellar/i.test(site) ? 'shelter' : 'street'; }
export function eventContexts(e) { if (e.contexts)
    return e.contexts; const t = e.title.toLowerCase(); return /medical|medicine|bandage|wounded|clinic|sick|hospital|antibiotic|patient|surgeon/.test(t) ? ['clinic'] : /checkpoint|inspection|papers|patrol|question|detention|document/.test(t) || e.category === 'Federal' ? ['checkpoint'] : /market|trader|vendor|bargain|price|bread|flour|seller|ration|stolen|tin/.test(t) ? ['market'] : /tool|mechanic|lada|garage|spare|repair|battery|receiver/.test(t) ? ['workshop'] : /ridge|creek|spring|squall|ice|bridge|cow|orchard|tracks|forest|path|ledge|whiteout|snow|dust|guide|shepherd|smuggler/.test(t) || e.category === 'Nature' ? ['outdoors'] : /shelter|hut|cellar|stove|roof|stairwell|school|teacher|blanket|child|family|camp/.test(t) || e.category === 'Camp' ? ['shelter'] : ['street', 'shelter']; }
export function eligible(s, e) { if (ambushExclusive(s))
    return false; if (e.locations && !e.locations.includes(s.location) || e.sitePatterns && !e.sitePatterns.some(p => s.site.toLowerCase().includes(p.toLowerCase())) || e.questRequired && (s.quests[e.questRequired] || 0) < (e.questMinimum || 1))
    return false; const currentHour = new Date(s.time * 60000).getUTCHours(); if (e.hours && (e.hours[0] < e.hours[1] ? currentHour < e.hours[0] || currentHour >= e.hours[1] : currentHour < e.hours[0] && currentHour >= e.hours[1]))
    return false; const scheduled = s.activity?.kind; const activity = scheduled === 'idle' || scheduled === 'service' ? 'meet' : scheduled; const contexts = scheduled === 'wait' ? ['outdoors', 'street', 'checkpoint'] : activity === 'travel' ? ['checkpoint', 'outdoors', 'street'] : [siteContext(s.site)]; if (!eventContexts(e).some(c => contexts.includes(c)) || e.activities && !e.activities.includes(scheduled === 'wait' ? 'travel' : activity || 'meet'))
    return false; if (e.once && s.seen[e.id])
    return false; const hour = new Date(s.time * 60000).getUTCHours(), month = new Date(s.time * 60000).getUTCMonth(); const weatherRules = { 'Whiteout on the ridge': ['Snow', 'Fog'], 'The sudden squall': ['Rain'], 'Wet firewood': ['Rain', 'Snow', 'Fog'], 'The dust front': ['Wind', 'Clear'], 'An unstable roof in snow': ['Snow'], 'The swollen spring': ['Rain'], 'A creek after rain': ['Rain'] }; if (weatherRules[e.title] && !weatherRules[e.title].includes(s.weather))
    return false; if (e.title === 'A night without lights' && hour >= 6 && hour < 19)
    return false; if (e.title === 'Ice below the bridge' && month > 2 && month < 10)
    return false; if (e.title === 'The partisan messenger' && year(s) > 2007)
    return false; if (e.title === 'An affordable Lada' && s.vehicle)
    return false; if (e.title === 'Pressure to return' && year(s) > 2004)
    return false; if (e.title === 'The suspect radio' && !quantity(s, 'radio'))
    return false; if (e.category === 'Federal' && year(s) === 1999 && !['grozny', 'tolstoy', 'chervlennaya', 'shelkovskaya', 'gudermes'].includes(s.location))
    return false; return e.year <= year(s) && e.terrain.includes(locationById[s.location].terrain) && (!s.seen[e.id] || day(s) - s.seen[e.id] > 14) && !(e.category === 'Local' && year(s) < 2000); }
export function eventWeight(s, e) { const siteBoost = e.traderEvent && /farm store/i.test(s.site) ? 3 : 1; const background = backgrounds.find(b => b.id === s.profile?.background); return e.weight * siteBoost * (background?.eventCategories.includes(e.category) ? 1.4 : 1); }
export function encounter(s) { if (ambushExclusive(s) || s.pending || s.combat || s.roamingPopup || s.tradeOpen)
    return; const pool = events.filter(e => eligible(s, e)); if (!pool.length) {
    log(s, 'You find no new contacts here today. Try a different location or return later.');
    return;
} const total = pool.reduce((n, e) => n + eventWeight(s, e), 0); let roll = random(s) * total; let selected = pool[0]; for (const e of pool) {
    roll -= eventWeight(s, e);
    if (roll <= 0) {
        selected = e;
        break;
    }
} s.pending = selected.id; log(s, `Encounter: ${selected.title}`); }
export function loot(s, source) { const historical = drawHistorical(acquisitionFor(s, 'search', source), () => random(s)); if (historical) {
    if (add(s, historical.id, 1, 45 + Math.floor(random(s) * 40)))
        log(s, 'Recovered a scarce legacy firearm: ' + historical.name + '. It is unloaded.');
    return;
} const available = items.filter(i => !isHistorical(i) && i.year <= year(s) && i.sources.includes(source) && i.price > 0 && random(s) < 1 / i.rarity); const rare = available.filter(i => i.rarity >= 3), common = available.filter(i => i.rarity < 3); const pool = random(s) < .12 && rare.length ? rare : common; if (!pool.length) {
    log(s, 'Nothing usable remains.');
    return;
} const item = pool[Math.floor(random(s) * pool.length)]; const qty = item.category === 'Ammunition' ? 3 + Math.floor(random(s) * 10) : 1; if (add(s, item.id, qty, 45 + Math.floor(random(s) * 50)))
    log(s, `Recovered ${qty} × ${item.name} (${source} provenance).`); }
export function effects(s, code) { for (const token of code.split(',')) {
    const [kind, key, v] = token.split(':');
    const n = +(v || key);
    if (kind === 'cache') {
        createDiscoveryLoot(s, token.slice(6));
    }
    else if (kind === 'trader') {
        const t = traderById[key];
        if (t && !ambushExclusive(s) && t.route?.includes(s.location) && t.year <= year(s) && traderStatus(s, t).accessible) {
            s.roamingPopup = { id: key, city: s.location };
            (s.traderCooldowns ||= {})[key] = s.time;
        }
    }
    else if (kind === 'personnel') {
        openPersonnelContact(s, key);
    }
    else if (kind === 'contact') {
        const t = traderById[key];
        if (t && t.city === s.location) {
            const c = s;
            c.discoveredMerchants ||= [];
            if (!c.discoveredMerchants.includes(key))
                c.discoveredMerchants.push(key);
            c.trust ||= {};
            c.trust[t.npc] = Math.max(2, c.trust[t.npc] || 0);
            log(s, 'A private introduction reveals ' + t.name + '.');
        }
    }
    else if (kind === 'item') {
        if (+v < 0)
            remove(s, key, -(+v));
        else
            add(s, key, +v);
    }
    else if (kind === 'rep') {
        s.rep[key] += +v;
    }
    else if (kind === 'unlock') {
        if (!s.discovered.includes(key)) {
            s.discovered.push(key);
            log(s, `Discovered: ${locationById[key]?.name || key}`);
        }
    }
    else if (kind === 'quest') {
        if (!(s.quests[key] >= 2 && +v === 1))
            s.quests[key] = +v;
    }
    else if (kind === 'offer') {
        if (!s.offers.includes(key))
            s.offers.push(key);
    }
    else if (kind === 'recruit') {
        const npc = npcs.find(p => p.id === key);
        if (npc && !s.party.some(p => p.id === key) && !s.fallen?.includes(key) && !s.npcMemory['recruited:' + key] && personalCount(s) < 8) {
            s.npcMemory['recruited:' + key] = 1;
            s.party.push({ id: key, name: npc.name, inventory: [], equipment: {}, health: 80 });
            log(s, `${npc.name} joins your small group.`);
        }
    }
    else if (kind === 'loot')
        loot(s, key);
    else if (kind === 'combat')
        startCombat(s, 'civilian', key === 'looter' ? 1 : 2, 'Armed confrontation');
    else if (kind === 'vehicle' && !s.vehicle)
        s.vehicle = { id: key, fuel: 5, condition: 55, location: s.location, cargo: [], capacity: 90 };
    else if (['health', 'hunger', 'thirst', 'fatigue', 'morale', 'bleeding', 'cash'].includes(kind))
        s[kind] += n;
} normalize(s); }
export function distance(a, b) { const l = locationById[a], r = locationById[b]; return Math.sqrt(((l.lat - r.lat) * 111) ** 2 + ((l.lon - r.lon) * 81) ** 2); }
export function route(s, to) { const l = locationById[to]; if (!l || !locationById[s.location].links.includes(to) || !s.discovered.includes(to))
    return null; const km = distance(s.location, to) * 1.25; const mountain = l.terrain === 'mountain' || locationById[s.location].terrain === 'mountain'; const usingVehicle = !!s.vehicle && s.vehicle.location === s.location && s.vehicle.condition > 25 && s.vehicle.fuel >= km * .09; const loadFactor = weight(person(s)) / capacity(person(s)) > .8 ? .85 : 1; const speed = usingVehicle ? (mountain ? 14 : 27) * (s.vehicle.condition / 100) : (mountain ? 2.4 : 4.2) * loadFactor; const weather = ['Rain', 'Fog', 'Snow'].includes(s.weather) ? 1.4 : 1; const siege = to === 'grozny' && year(s) === 1999; return { km, minutes: Math.ceil(km / speed * 60 * weather * (siege ? 1.5 : 1)), danger: l.danger + (siege ? .15 : 0), usingVehicle, fuel: usingVehicle ? km * .09 : 0, mountain }; }
export function startCombat(s, faction, count, title) { delete s.lastCombat; s.combat = { faction, count, enemy: count * 55, cover: 0, enemyCover: .15, log: ['You can seek cover, attempt to disengage, negotiate or surrender.'], title, round: 0, range: locationById[s.location].terrain === 'urban' ? 60 : locationById[s.location].terrain === 'mountain' ? 180 : 110, enemyAmmo: faction === 'civilian' ? '9x18' : faction === 'ichkeria' ? '762x39' : '545', initial: count, personnel: Array.from({ length: count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false })) }; }
export function combatActions(s) { const p = person(s), gun = activeWeapon(p), utility = equipped(p, 'utility'), v = gun ? weaponPerformance(s, p, gun) : null; return [{ id: 'advance', label: 'Close the distance under cover', disabled: (s.combat?.range || 60) <= 15 ? 'Already at close range' : '' }, { id: 'backstep', label: 'Create distance under cover', disabled: '' }, { id: 'melee', label: 'Close with melee weapon', disabled: (s.combat?.range || 60) > 15 ? 'Close the distance first' : !equipped(p, 'melee') ? 'No melee weapon' : '' }, { id: 'fire', label: v?.explosive ? 'Fire primary heavy weapon' : 'Fire equipped weapon', disabled: v?.reason || (!gun ? 'Equip a weapon' : '') }, { id: 'reload', label: 'Reload', disabled: !gun || !itemById[gun.id].ammo || !quantity(s, itemById[gun.id].ammo) && !p.inventory.some(x => itemById[x.id].magazineFor?.includes(gun.id) && x.loaded > 0) ? 'No matching ammunition' : '' }, { id: 'grenade', label: 'Use RGD-5', disabled: quantity(s, 'rgd5') ? '' : 'No grenade carried' }, { id: 'launcher', label: 'Fire under-barrel launcher', disabled: !utility || utility.condition <= 0 || !itemById[utility.id].compatibleWith?.includes(gun?.id || '') || utility.loaded < 1 ? 'Needs compatible launcher, AK and round' : '' }, { id: 'reload-launcher', label: 'Load under-barrel round', disabled: !utility || !itemById[utility.id].ammo || !quantity(s, itemById[utility.id].ammo) || utility.loaded >= magazineSize(utility.id) ? 'No empty launcher and matching round' : '' }, ...p.inventory.filter(x => ['primary', 'sidearm'].includes(itemById[x.id].slot || '') && x.condition > 0 && x.uid !== gun?.uid).map(x => ({ id: 'switch:' + x.uid, label: 'Switch to ' + itemById[x.id].name, disabled: '' })), { id: 'cover', label: 'Take cover', disabled: '' }, { id: 'suppress', label: 'Suppress', disabled: !gun || gun.loaded < 3 || !v?.suppression || v.explosive ? 'Needs an automatic firearm and 3 rounds' : '' }, { id: 'escape', label: 'Attempt escape · ' + Math.round(escapeChance(s) * 100) + '%', disabled: '' }, { id: 'negotiate', label: 'Negotiate disengagement', disabled: '' }, { id: 'demand', label: 'Demand surrender', disabled: '' }, { id: 'surrender', label: 'Surrender', disabled: '' }, { id: 'companion', label: 'Order companions', disabled: s.party.length < 2 ? 'You are alone' : '' }]; }
export function opposingRoster(c) { c.initial ||= c.count; c.personnel ||= Array.from({ length: c.count }, (_, n) => ({ id: 'enemy-' + n, health: Math.min(55, Math.max(0, c.enemy - n * 55)), status: 'hostile', injured: false })); return c.personnel; }
export function damageOpponents(c, damage) { for (const p of opposingRoster(c)) {
    if (p.status !== 'hostile')
        continue;
    const n = Math.min(p.health, damage);
    p.health -= n;
    damage -= n;
    p.injured = p.health > 0 && p.health < 55;
    if (p.health <= 0)
        p.status = 'incapacitated';
    if (damage <= 0)
        break;
} syncOpponents(c); }
export function syncOpponents(c) { const roster = opposingRoster(c); c.count = roster.filter(p => p.status === 'hostile' && p.health > 0).length; c.enemy = roster.filter(p => p.status === 'hostile').reduce((n, p) => n + p.health, 0); }
export function escapeChance(s) { if (s.debug)
    return 1; const c = s.combat; return Math.max(.05, Math.min(.9, .35 + c.cover * .5 + s.fatigue * .002 - (c.escapeDifficulty || 0) * .18 - s.injuries.length * .025)); }
export function surrenderChance(s) { if (s.debug)
    return 1; const c = s.combat; return Math.max(.04, Math.min(.9, .1 + (s.profile?.skills?.negotiation || 2) * .055 + c.cover * .18 + (1 - c.enemy / ((c.initial || c.count) * 55)) * .35 - Math.max(0, c.count - s.party.length) * .025)); }
function fireOpportunity(s, p, x) { const v = weaponPerformance(s, p, x), c = s.combat; if (v.reason)
    return; for (let n = 0; n < v.shots; n++) {
    x.loaded--;
    x.condition = Math.max(0, x.condition - .7 * 100 / (itemById[x.id].durability || 100));
    if (!s.debug && random(s) > v.reliability) {
        c.log.push(p.name + ': reliability failure; ammunition spent.');
        continue;
    }
    recordCombatFire(s, p, x, 1);
    if (s.debug || random(s) < v.aimedHitChance) {
        const dmg = v.damage * (.75 + random(s) * .5);
        damageOpponents(c, dmg);
        c.log.push(p.name + ' connects (' + Math.round(dmg) + ' ' + (v.explosive ? 'area' : 'projectile') + ' damage).');
    }
    else
        c.log.push(p.name + ' misses through cover.');
} if (itemById[x.id].singleUse && v.shots) {
    p.inventory = p.inventory.filter(st => st.uid !== x.uid);
    for (const slot of Object.keys(p.equipment))
        if (p.equipment[slot] === x.uid)
            delete p.equipment[slot];
    c.log.push('Single-use tube and sealed munition consumed.');
} }
function reload(s, slot) { const gun = slot ? equipped(person(s), slot) : activeWeapon(person(s)); if (!gun || !itemById[gun.id].ammo)
    return false; const ammo = itemById[gun.id].ammo, max = gun.id === 'shotgun' ? 2 : gun.id === 'pm' ? 8 : 30; const n = Math.min(magazineSize(gun.id) - gun.loaded, itemById[gun.id].reloadRounds || Infinity, quantity(s, ammo)); if (n <= 0)
    return false; remove(s, ammo, n); gun.loaded += n; log(s, `Loaded ${n} compatible rounds.`); return true; }
export function protectionAtHit(p, area, damage, penetration) { const slot = area === 'head' ? 'head' : area === 'torso' ? 'armor' : null, stack = slot ? equipped(p, slot) : undefined; if (!stack)
    return { damage, protected: false }; const item = itemById[stack.id]; if (!item.coverage?.includes(area))
    return { damage, protected: false }; const stops = (item.armorTier || 1) >= penetration && stack.condition > 35; damage *= stops ? Math.max(.18, .36 - (item.protection || .2) * stack.condition / 100 * .35) : .9; stack.condition = Math.max(0, stack.condition - 8 * 100 / (item.durability || 100)); return { damage, protected: stops }; }
function enemyTurn(s) { const c = s.combat; const night = new Date(s.time * 60000).getUTCHours() < 6 || new Date(s.time * 60000).getUTCHours() > 19; if (random(s) < .57 - c.cover * .35 - (night ? .12 : 0) - (itemById[equipped(person(s), 'clothing')?.id || '']?.camouflage || 0)) {
    let damage = (8 + random(s) * 12) * (1 + Math.max(0, c.count - 1) * .16);
    const hit = random(s), area = hit < .12 ? 'head' : hit < .65 ? 'torso' : 'limbs', penetration = c.faction === 'civilian' ? 1 : 3;
    const baseDamage = damage;
    const protection = protectionAtHit(person(s), area, damage, penetration);
    damage = protection.damage;
    if (protection.protected)
        c.log.push('Armor reduces injury at the covered hit location.');
    s.health -= damage;
    s.morale -= 3;
    if (random(s) < .3) {
        s.bleeding += 1;
        s.injuries.push(damage > 15 ? 'Severe fragment wound' : 'Moderate fragment wound');
    }
    if (s.party.length > 1 && random(s) < .15) {
        const companion = s.party[1];
        let companionDamage = baseDamage * .4;
        companionDamage = protectionAtHit(companion, area, companionDamage, penetration).damage;
        companion.health = Math.max(0, companion.health - companionDamage);
        companion.injuries ||= [];
        const wound = companionDamage > 12 ? 'Severe combat injury' : 'Moderate combat injury';
        if (!companion.injuries.includes(wound))
            companion.injuries.push(wound);
        c.log.push(`${companion.name} is injured while helping you move.`);
    }
    c.log.push(`Incoming fire causes ${Math.round(damage)} injury. Protection absorbs part of the impact.`);
}
else
    c.log.push('Incoming fire strikes the surrounding cover.'); }
export function resolveReloadTurn(s) { if (!s.combat)
    return; s.combat.round++; enemyTurn(s); advance(s, 2); if (s.dead) {
    s.combat.resolution = 'death';
    s.lastCombat = clone(s.combat);
    s.outcome = { title: 'The confrontation ends your journey', text: 'Incoming fire during the reload ends this campaign.', image: '/art/outcome-death.png' };
    s.combat = null;
} }
function combatStep(s, action) {
    const c = s.combat, allowed = combatActions(s).find(a => a.id === action);
    if (!allowed || allowed.disabled) {
        log(s, allowed?.disabled || 'Unknown combat action.');
        return;
    }
    opposingRoster(c);
    c.round++;
    let ended = false;
    const p = person(s), gun = activeWeapon(p);
    if (action === 'fire')
        fireOpportunity(s, p, gun);
    if (action === 'advance') {
        c.range = Math.max(10, (c.range || 60) - 25);
        s.fatigue -= 3;
        c.log.push('You move closer: ' + c.range + ' metres.');
    }
    if (action === 'backstep') {
        c.range = (c.range || 60) + 40;
        c.cover = Math.max(0, c.cover - .05);
        s.fatigue -= 4;
        c.log.push('You create space; range is now approximately ' + c.range + ' metres.');
    }
    if (action === 'melee') {
        const blade = equipped(p, 'melee');
        blade.condition = Math.max(0, blade.condition - 2);
        s.fatigue -= 6;
        if (s.debug || random(s) < .45 + c.cover * .2)
            damageOpponents(c, (itemById[blade.id].damage || 7) * blade.condition / 100);
        else
            c.log.push('The close approach fails.');
    }
    if (action === 'reload')
        reload(s);
    if (action === 'reload-launcher')
        reload(s, 'utility');
    if (action.startsWith('switch:')) {
        const next = p.inventory.find(x => x.uid === action.slice(7));
        const slot = itemById[next.id].slot;
        p.equipment[slot] = next.uid;
        p.activeWeaponSlot = slot;
        c.log.push('Active weapon changed to ' + itemById[next.id].name + '. Both weapons remain in inventory.');
    }
    if (action === 'grenade') {
        remove(s, 'rgd5');
        damageOpponents(c, 35 + random(s) * 25);
        c.log.push('A grenade forces opponents from cover.');
    }
    if (action === 'launcher') {
        const u = equipped(p, 'utility');
        u.loaded--;
        u.condition = Math.max(0, u.condition - 2);
        const loaded = { ...u, loaded: 1 }, v = weaponPerformance(s, p, loaded);
        if (s.debug || random(s) < v.aimedHitChance)
            damageOpponents(c, v.damage * (.75 + random(s) * .5));
        c.log.push('Under-barrel round spent; encounter area damage resolved.');
    }
    if (action === 'cover') {
        c.cover = Math.min(.85, c.cover + .3);
        c.log.push('You move behind more substantial cover.');
    }
    if (action === 'suppress') {
        gun.loaded -= 3;
        recordCombatFire(s, p, gun, 3);
        const v = weaponPerformance(s, p, gun);
        c.cover = Math.min(.85, c.cover + v.suppression);
        c.enemyCover = Math.min(.55, c.enemyCover + v.suppression * .5);
        gun.condition = Math.max(0, gun.condition - 1);
        c.log.push('Three rounds provide ' + Math.round(v.suppression * 100) + '% modeled suppression.');
    }
    if (action === 'escape') {
        if (random(s) < escapeChance(s)) {
            for (const enemy of opposingRoster(c))
                if (enemy.status === 'hostile')
                    enemy.status = 'escaped';
            syncOpponents(c);
            c.resolution = 'escape';
            ended = true;
            log(s, 'You break contact; no loot may be collected.');
        }
        else
            c.log.push('The retreat route is exposed.');
    }
    if (action === 'negotiate') {
        if (s.debug || random(s) < .15 + Math.max(0, s.rep[c.faction]) * .015 + (s.profile?.skills?.negotiation || 2) * .04) {
            c.resolution = 'agreement';
            ended = true;
            log(s, 'A tense agreement permits disengagement.');
        }
        else
            c.log.push('No agreement is reached.');
    }
    if (action === 'demand') {
        if (random(s) < surrenderChance(s)) {
            for (const enemy of opposingRoster(c))
                if (enemy.status === 'hostile')
                    enemy.status = 'surrendered';
            syncOpponents(c);
            c.resolution = 'enemy-surrender';
            s.rep[c.faction] -= c.faction === 'civilian' ? 10 : 3;
            ended = true;
            c.log.push('Remaining opponents surrender. Their surrendered equipment may be collected.');
        }
        else
            c.log.push('The demand is rejected.');
    }
    if (action === 'surrender') {
        s.cash = Math.floor(s.cash * .55);
        if (gun)
            remove(s, gun.id, 1, p.id, gun.uid);
        s.morale -= 15;
        c.resolution = 'player-surrender';
        ended = true;
        c.log.push('You surrender equipment and money and are released.');
    }
    if (action === 'companion')
        for (const companion of s.party.slice(1)) {
            const g = activeWeapon(companion);
            if (g && g.loaded > 0 && companion.health > 0 && companion.stance !== 'medic')
                fireOpportunity(s, companion, g);
            else
                c.cover = Math.min(.85, c.cover + .04);
        }
    if (!ended && c.enemy > 0) {
        const medic = s.party.find(p => p.id !== 'player' && p.health > 0 && p.stance === 'medic');
        if (medic && s.health < 75 && quantity(s, 'bandage')) {
            remove(s, 'bandage');
            s.health = Math.min(100, s.health + 3 + (medic.skills?.medical || 2));
            s.bleeding = Math.max(0, s.bleeding - 1);
            c.log.push(medic.name + ' provides first aid using one group bandage.');
        }
        for (const companion of s.party.slice(1)) {
            const g = activeWeapon(companion);
            if (companion.health > 0 && companion.stance !== 'medic' && g && g.loaded > 0)
                fireOpportunity(s, companion, g);
            else if (companion.health > 0)
                c.cover = Math.min(.85, c.cover + .025);
        }
        if (c.enemy > 0)
            enemyTurn(s);
    }
    if (c.enemy <= 0 && !c.resolution) {
        c.resolution = 'eliminated';
        s.rep[c.faction] -= 5;
        s.morale -= 3;
        ended = true;
        log(s, 'All hostiles incapacitated; supplies require explicit collection.');
    }
    syncOpponents(c);
    advance(s, 3);
    if (ended || s.dead) {
        const image = s.dead ? 'death' : c.resolution === 'eliminated' ? 'victory' : c.resolution === 'enemy-surrender' || c.resolution === 'agreement' ? 'agreement' : c.resolution === 'player-surrender' ? 'surrender' : 'retreat';
        s.outcome = { image: '/art/outcome-' + image + '.png', title: s.dead ? 'The road ends here' : 'After the confrontation', text: c.log.slice(-4).join(' ') + ' Ammunition, casualties and injuries are recorded.' };
        s.lastCombat = clone(c);
        s.combat = null;
    }
    else
        c.log = c.log.slice(-30);
}
export function legacyMerchantAccessible(s) { return /market|shop|square|clinic|hospital|medical|repair|workshop|garage|camp|aid|bakery|farm store/i.test(s.site) || (s.location === 'cache' && (s.quests.specialist >= 1 || s.trust?.kheda >= 2)); }
export const merchantAccessible = (s) => economyAccessible(s);
export const merchantType = (s) => economySource(s);
export const stock = (s) => economyStock(s);
export const price = (s, id, sell = false) => economyPrice(s, id, sell);
export const targets = (s) => [{ id: 'patrol', title: 'Road patrol', faction: 'federal', count: 3, risk: 'Very high', reward: 'Military supplies', available: locationById[s.location].terrain !== 'camp' && s.location !== 'nazran' }, { id: 'courier', title: 'Armed woodland group', faction: 'ichkeria', count: 2, risk: 'High', reward: 'Limited ammunition', available: ['mountain', 'forest'].includes(locationById[s.location].terrain) }, { id: 'local-post', title: 'Local guarded transport', faction: 'local', count: 2, risk: 'High', reward: 'Trade goods', available: year(s) >= 2000 && ['urban', 'village'].includes(locationById[s.location].terrain) }, { id: 'wreck', title: 'Abandoned civilian vehicle', faction: 'civilian', count: 0, risk: 'Low; unstable wreckage', reward: 'Fuel and repair material', available: ['urban', 'plain', 'village'].includes(locationById[s.location].terrain) }].filter(t => t.available && (!s.resolved[`${s.location}:${t.id}`] || day(s) - s.resolved[`${s.location}:${t.id}`] > 7));
export function act(original, cmd) {
    const s = clone(original);
    s.npcMemory ||= {};
    s.outcome ||= null;
    if (s.vehicle) {
        s.vehicle.cargo ||= [];
        s.vehicle.capacity ||= 90;
    }
    if (s.dead) {
        log(s, 'This campaign has ended. Load an earlier save or start a new survivor.');
        return s;
    }
    if (s.combat && cmd.type !== 'combat') {
        log(s, 'Resolve or disengage from combat first.');
        return s;
    }
    if (s.outcome && cmd.type !== 'acknowledge') {
        log(s, 'Review the confrontation outcome before continuing.');
        return s;
    }
    if (s.pending && cmd.type !== 'choice') {
        log(s, 'Choose how to handle the current encounter first.');
        return s;
    }
    const p = person(s, cmd.person || 'player');
    switch (cmd.type) {
        case 'acknowledge': {
            s.outcome = null;
            break;
        }
        case 'talk': {
            const npc = npcs.find(n => n.id === cmd.npc);
            if (!npc || npc.faction === 'local' && year(s) < 2000) {
                log(s, 'This contact is not available in the current period.');
                break;
            }
            const memoryKey = `${npc.id}:${cmd.topic || 'work'}`;
            if ((s.npcMemory[memoryKey] || 0) >= day(s)) {
                log(s, `${npc.name} has no further news today.`);
                break;
            }
            s.npcMemory[memoryKey] = day(s);
            advance(s, 20);
            log(s, `${npc.name}, ${npc.role}, remembers your visit.`);
            if (cmd.topic === 'decline') {
                s.morale += 1;
                log(s, 'You leave without committing to the request.');
                break;
            }
            if (cmd.topic === 'route') {
                if (s.quests.detour !== 2)
                    s.quests.detour = 1;
                if (['umar', 'kheda'].includes(npc.id) && !s.discovered.includes('cache'))
                    s.discovered.push('cache');
                log(s, `${npc.name} shares a route clue; check your map and journal.`);
                break;
            }
            if (cmd.topic === 'trade') {
                s.rep.civilian += 1;
                log(s, 'The contact describes the local market. Visit the right site for medical or mechanical stock.');
                break;
            }
            if (cmd.topic === 'recruit') {
                const required = { seda: 5, umar: 8, boris: 6, ilya: 10 }[npc.id];
                if (!required || s.rep.civilian < required || personalCount(s) >= 8 || s.party.some(p => p.id === npc.id) || s.fallen?.includes(npc.id) || s.npcMemory['recruited:' + npc.id]) {
                    log(s, 'This person cannot join now. Available travelers need trust and space in your small group.');
                    break;
                }
                s.party.push({ id: npc.id, name: npc.name, inventory: [], equipment: {}, health: 80 });
                if (npc.id === 'ilya')
                    s.rep.federal -= 4;
                log(s, `${npc.name} agrees to travel with you.`);
                break;
            }
            if (npc.id === 'aisa' || npc.id === 'seda') {
                s.quests['medical-route'] = 1;
                log(s, 'The clinician directs you to the local clinic or hospital site for treatment.');
            }
            else if (npc.id === 'ruslan' || npc.id === 'boris') {
                if (s.quests.vehicle !== 2)
                    s.quests.vehicle = 1;
                log(s, 'A mechanic can sell a worn Lada for ₽2200. Tools and spare parts keep it running.');
            }
            else if (npc.id === 'fatima' || npc.id === 'zara') {
                if (s.quests.teacher !== 2)
                    s.quests.teacher = 1;
                log(s, 'Bring teaching materials to the aid contact in Nazran.');
            }
            else if (npc.id === 'timur') {
                if (s.quests.parts !== 2 && !s.quests.parts && add(s, 'spares'))
                    s.quests.parts = 1;
                log(s, 'A civilian workshop in Shali needs these vehicle spares.');
            }
            else if (npc.id === 'umar') {
                if (!s.discovered.includes('cache'))
                    s.discovered.push('cache');
                log(s, 'Umar points out a hidden forestry shelter in the gorge.');
            }
            else if (npc.id === 'lev' || npc.id === 'malik') {
                const f = npc.faction;
                if (!s.offers.includes(f))
                    s.offers.push(f);
                log(s, `${npc.name} offers an introduction. Joining still requires 8 reputation.`);
            }
            else if (npc.id === 'kheda') {
                if (!s.discovered.includes('cache'))
                    s.discovered.push('cache');
                s.quests.specialist = 1;
                log(s, 'A specialist trader visits the hidden forestry shelter.');
            }
            else {
                log(s, 'The contact shares market news. Trade through the Market panel at an appropriate local site.');
            }
            s.rep.civilian += 1;
            break;
        }
        case 'site': {
            if (!locationById[s.location].sites.includes(cmd.site))
                break;
            s.site = cmd.site;
            advance(s, 10);
            stock(s);
            log(s, `Entered ${s.site}.`);
            break;
        }
        case 'search': {
            const key = `${s.location}:${s.site}`;
            if (s.searched[key] === day(s)) {
                log(s, 'This site has already been searched today.');
                break;
            }
            s.searched[key] = day(s);
            advance(s, 40);
            if (random(s) < .65)
                encounter(s);
            else
                loot(s, locationById[s.location].source);
            break;
        }
        case 'meet': {
            advance(s, 25);
            encounter(s);
            break;
        }
        case 'choice': {
            const e = eventById[s.pending || ''], c = e && eventChoices(s, e)[cmd.index];
            if (!c)
                break;
            const unmet = requirement(s, c.requires);
            if (unmet) {
                log(s, unmet);
                break;
            }
            const chance = eventChoiceChance(s, c), elapsed = c.minutes ?? 30;
            advance(s, elapsed);
            const success = c.chance === undefined || random(s) < chance;
            effects(s, success ? c.effects : c.failure ?? 'morale:-3');
            const next = success ? c.next : c.failureNext;
            log(s, `${e.title}: ${c.label}${success ? '' : ' — the attempt fails'}.`);
            if (next && e.stages?.some(st => st.id === next)) {
                const notes = s.eventStage?.eventId === e.id ? s.eventStage.notes : [];
                s.eventStage = { eventId: e.id, stage: next, notes: [...notes, success ? 'The previous choice succeeded.' : 'The previous attempt failed.'] };
            }
            else {
                s.pending = null;
                delete s.eventStage;
                s.seen[e.id] = day(s);
            }
            break;
        }
        case 'travel': {
            const r = route(s, cmd.to);
            if (!r) {
                log(s, 'This destination has no discovered direct route.');
                break;
            }
            if (s.health < 20 || s.fatigue < 12) {
                log(s, 'Recover before attempting this journey.');
                break;
            }
            if (weight(person(s)) > capacity(person(s))) {
                log(s, 'Reduce your load before travel.');
                break;
            }
            const origin = s.location;
            const interrupted = random(s) < r.danger * .13;
            advance(s, interrupted ? Math.ceil(r.minutes / 3) : r.minutes);
            if (r.usingVehicle) {
                s.vehicle.fuel = Math.max(0, s.vehicle.fuel - r.fuel * (interrupted ? .33 : 1));
                s.vehicle.condition = Math.max(0, s.vehicle.condition - (r.mountain ? 5 : 2));
            }
            if (!s.dead && !interrupted) {
                s.location = cmd.to;
                s.site = locationById[cmd.to].sites[0];
                if (r.usingVehicle)
                    s.vehicle.location = cmd.to;
                log(s, `Reached ${locationById[cmd.to].name} after ${Math.round(r.minutes / 60 * 10) / 10} hours.`);
                stock(s);
                if (random(s) < r.danger * .65)
                    encounter(s);
            }
            else if (interrupted) {
                log(s, `Road closure interrupts your journey from ${locationById[origin].name}. You return to shelter; choose another route.`);
                encounter(s);
            }
            break;
        }
        case 'equip': {
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x || itemById[x.id].slot !== cmd.slot) {
                log(s, 'That item does not fit this equipment slot.');
                break;
            }
            p.equipment[cmd.slot] = x.uid;
            if (cmd.slot === 'primary' || cmd.slot === 'sidearm')
                p.activeWeaponSlot = cmd.slot;
            advance(s, 3);
            log(s, `${p.name} equips ${itemById[x.id].name}.`);
            break;
        }
        case 'unequip': {
            delete p.equipment[cmd.slot];
            log(s, `${p.name} clears the ${cmd.slot} slot.`);
            break;
        }
        case 'reload': {
            if (p.id === 'player') {
                if (reload(s, cmd.slot))
                    advance(s, 2);
                else
                    log(s, 'Equip a weapon, carry compatible ammunition and leave space in its magazine.');
            }
            else {
                const gun = cmd.slot ? equipped(p, cmd.slot) : activeWeapon(p);
                if (gun && itemById[gun.id].ammo) {
                    const n = Math.min(magazineSize(gun.id) - gun.loaded, itemById[gun.id].reloadRounds || Infinity, quantity(s, itemById[gun.id].ammo, p.id));
                    remove(s, itemById[gun.id].ammo, n, p.id);
                    gun.loaded += n;
                    log(s, `${p.name} loads ${n} rounds.`);
                }
            }
            break;
        }
        case 'use': {
            const i = itemById[cmd.id];
            if (!i || !quantity(s, i.id, p.id))
                break;
            if (p.id !== 'player') {
                if (!['medical', 'bandage'].includes(i.effect || '')) {
                    log(s, 'Companion provisions come from Inventory; use medical items here.');
                    break;
                }
                remove(s, i.id, 1, p.id);
                p.health = Math.min(100, p.health + (i.effect === 'medical' ? 22 : 5));
                advance(s, 5);
                log(s, `${p.name} receives first aid.`);
                break;
            }
            if (i.raw) {
                log(s, 'Raw food must be traded for a prepared meal.');
                break;
            }
            if (i.effect === 'food') {
                if (i.id === 'rice') {
                    log(s, 'Raw rice cannot be eaten directly. Obtain a prepared meal from a vendor.');
                    break;
                }
                if (i.id === 'rice') {
                    remove(s, 'water');
                    remove(s, 'matches');
                    advance(s, 25);
                }
                remove(s, i.id);
                s.hunger += i.nutrition ?? (i.id === 'tea' ? 3 : i.id === 'sugar' ? 8 : i.id === 'rice' ? 32 : i.id === 'ration' ? 35 : 24);
                s.morale += i.id === 'tea' ? 6 : 2;
            }
            else if (i.effect === 'water') {
                remove(s, i.id);
                s.thirst += 35;
            }
            else if (i.effect === 'bandage') {
                remove(s, i.id);
                s.bleeding = Math.max(0, s.bleeding - 4);
                s.health += 5;
            }
            else if (i.effect === 'medical') {
                remove(s, i.id);
                s.health += 22;
                s.bleeding = Math.max(0, s.bleeding - 2); /* Lasting injuries require clinical care. */
            }
            else {
                log(s, 'This item is used through equipment, quests or shelter actions.');
                break;
            }
            advance(s, 5);
            log(s, `Used ${i.name}.`);
            break;
        }
        case 'transfer': {
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const to = person(s, cmd.to);
            if (!to || weight(to) + itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0) > capacity(to)) {
                log(s, 'The recipient cannot carry this stack.');
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            to.inventory.push(x);
            log(s, `Transferred ${itemById[x.id].name} to ${to.name}.`);
            break;
        }
        case 'drop': {
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (x) {
                if (x.id === 'rubles')
                    s.cash = Math.max(0, s.cash - 1);
                x.qty--;
                if (!x.qty) {
                    p.inventory = p.inventory.filter(y => y.uid !== x.uid);
                    for (const slot of Object.keys(p.equipment))
                        if (p.equipment[slot] === x.uid)
                            delete p.equipment[slot];
                }
                log(s, 'Left behind one ' + itemById[x.id].name + '.');
            }
            break;
        }
        case 'buy': {
            executeTrade(s, cmd);
            break;
        }
        case 'sell': {
            executeTrade(s, cmd);
            break;
        }
        case 'barter': {
            executeBarter(s, cmd);
            break;
        }
        case 'shelter': {
            if (s.shelters.includes(s.location)) {
                log(s, 'You already have a temporary shelter here.');
                break;
            }
            if (s.cash < 140) {
                log(s, 'Need ₽140 to arrange a modest room.');
                break;
            }
            s.cash -= 140;
            s.shelters.push(s.location);
            s.storage[s.location] = [];
            advance(s, 60);
            log(s, 'A temporary room gives you secure storage, rest and a place to boil water.');
            break;
        }
        case 'rest': {
            const safe = s.shelters.includes(s.location) || locationById[s.location].terrain === 'camp';
            const hours = cmd.hours || 6;
            advance(s, hours * 60);
            if (s.dead) {
                log(s, 'You could not recover before your reserves ran out.');
                break;
            }
            s.fatigue += hours * (safe ? 13 : 7);
            s.health += s.bleeding === 0 ? hours * (safe ? 1.5 : .4) : 0;
            s.morale += safe ? 3 : -2;
            log(s, `Rested ${hours} hours ${safe ? 'under cover' : 'in an exposed emergency shelter'}. Hunger and thirst continue to matter.`);
            if (!safe && random(s) < locationById[s.location].danger * .3)
                encounter(s);
            break;
        }
        case 'store': {
            if (!s.shelters.includes(s.location)) {
                log(s, 'Arrange a shelter here before storing supplies.');
                break;
            }
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const base = s.bases?.[s.location], limit = base && !base.abandoned ? (base.facilities.includes('warehouse') ? 160 : 80) : 20;
            const mass = (stack) => itemById[stack.id].weight * stack.qty + (itemById[stack.id].ammo ? itemById[itemById[stack.id].ammo].weight * stack.loaded : 0);
            if ((s.storage[s.location] || []).reduce((n, x) => n + mass(x), 0) + mass(x) > limit) {
                log(s, 'Shelter storage capacity exceeded. Upgrade a permanent base warehouse or move supplies.');
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            s.storage[s.location].push(x);
            log(s, `Stored ${itemById[x.id].name}.`);
            break;
        }
        case 'retrieve': {
            const store = s.storage[s.location] || [], x = store.find(x => x.uid === cmd.uid);
            if (!x || weight(p) + itemById[x.id].weight * x.qty > capacity(p)) {
                log(s, 'Not enough carrying capacity.');
                break;
            }
            s.storage[s.location] = store.filter(i => i.uid !== x.uid);
            p.inventory.push(x);
            log(s, 'Retrieved stored supplies.');
            break;
        }
        case 'boil': {
            log(s, 'Player crafting and repairs are unavailable. Obtain supplies through trade or arrange a professional service.');
            break;
        }
        case 'craft': {
            log(s, 'Player crafting and repairs are unavailable. Obtain supplies through trade or arrange a professional service.');
            break;
        }
        case 'repair': {
            log(s, 'Player crafting and repairs are unavailable. Obtain supplies through trade or arrange a professional service.');
            break;
        }
        case 'treat': {
            if (s.cash < 180) {
                log(s, 'Clinic treatment costs ₽180.');
                break;
            }
            if (merchantType(s) !== 'medical' && !s.bases?.[s.location]?.facilities.includes('medical room')) {
                log(s, 'Visit a clinic or hospital site for treatment.');
                break;
            }
            s.cash -= 180;
            advance(s, 60);
            s.health += 35;
            s.bleeding = 0;
            s.injuries = s.injuries.slice(1);
            log(s, 'A clinician treats your wounds.');
            break;
        }
        case 'deliver': {
            let done = false;
            if (s.location === 'nazran' && s.quests.letter === 1 && quantity(s, 'letter')) {
                remove(s, 'letter');
                s.quests.letter = 2;
                s.rep.civilian += 5;
                s.cash += 100;
                log(s, 'The family letter reaches its recipient.');
                done = true;
            }
            if (s.location === 'nazran' && s.quests.teacher === 1) {
                s.quests.teacher = 2;
                s.rep.civilian += 5;
                s.cash += 120;
                log(s, 'The teacher reaches the regional aid contact.');
                done = true;
            }
            if (s.location === 'shali' && s.quests.parts === 1 && quantity(s, 'spares')) {
                remove(s, 'spares');
                s.quests.parts = 2;
                s.rep.civilian += 4;
                s.cash += 280;
                log(s, 'Repair parts delivered to Shali.');
                done = true;
            }
            if (['tolstoy', 'chervlennaya'].includes(s.location) && s.quests['federal-water'] === 1 && quantity(s, 'water')) {
                remove(s, 'water');
                s.quests['federal-water'] = 2;
                s.rep.federal += 6;
                s.cash += 90;
                log(s, 'Water delivery completed.');
                done = true;
            }
            if (!done)
                log(s, 'No accepted delivery can be completed here. Check the journal.');
            else
                advance(s, 30);
            break;
        }
        case 'join': {
            const f = cmd.faction;
            if (!s.offers.includes(f) || s.rep[f] < 8 || year(s) < factions[f].year || (f === 'ichkeria' && year(s) > 2007)) {
                log(s, 'An introduction and 8 reputation are required.');
                break;
            }
            s.faction = f;
            advance(s, 60);
            log(s, `Affiliated with ${factions[f].name}. Supply access now depends on your standing.`);
            break;
        }
        case 'decline': {
            s.offers = s.offers.filter(f => f !== cmd.faction);
            log(s, 'You decline the invitation and remain free to travel.');
            break;
        }
        case 'supplies': {
            if (!s.faction || s.rep[s.faction] < 8) {
                log(s, 'Faction standing is too low.');
                break;
            }
            const facilities = { federal: ['tolstoy', 'chervlennaya', 'gudermes', ...(year(s) >= 2000 ? ['grozny'] : [])], ichkeria: ['vedeno', 'shatoy', 'cache'], local: ['grozny', 'shali', 'gudermes'], civilian: ['slep', 'nazran', 'shali', 'argun'] };
            if (!facilities[s.faction].includes(s.location)) {
                log(s, `Supply contacts are at ${facilities[s.faction].map(id => locationById[id].name).join(', ')}.`);
                break;
            }
            const key = `supply:${s.faction}`;
            if (s.searched[key] === day(s)) {
                log(s, 'Your daily supply allocation has been collected.');
                break;
            }
            s.searched[key] = day(s);
            loot(s, s.faction === 'local' ? 'federal' : s.faction);
            advance(s, 30);
            break;
        }
        case 'scout': {
            const target = targets(s).find(t => t.id === cmd.target);
            if (!target)
                break;
            s.scouted[`${s.location}:${target.id}`] = day(s);
            advance(s, 40);
            log(s, `Scouted ${target.title}: ${target.count ? `${target.count} armed people` : 'no armed occupants'}, ${target.risk}.`);
            break;
        }
        case 'engage': {
            const target = targets(s).find(t => t.id === cmd.target);
            if (!target || s.scouted[`${s.location}:${target.id}`] !== day(s)) {
                log(s, 'Scout this target today before approaching.');
                break;
            }
            s.resolved[`${s.location}:${target.id}`] = day(s);
            if (target.count)
                startCombat(s, target.faction, target.count, target.title);
            else {
                loot(s, 'mechanic');
                advance(s, 30);
            }
            break;
        }
        case 'avoid': {
            s.resolved[`${s.location}:${cmd.target}`] = day(s);
            advance(s, 10);
            log(s, 'You mark the target and take an alternate path.');
            break;
        }
        case 'combat': {
            combatStep(s, cmd.action);
            break;
        }
        case 'load-cargo': {
            if (!s.vehicle || s.vehicle.location !== s.location) {
                log(s, 'Your vehicle must be here.');
                break;
            }
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const cargoWeight = s.vehicle.cargo.reduce((n, i) => n + itemById[i.id].weight * i.qty + (itemById[i.id].ammo ? itemById[itemById[i.id].ammo].weight * i.loaded : 0), 0);
            const extra = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
            if (cargoWeight + extra > s.vehicle.capacity) {
                log(s, 'The car cannot carry this load.');
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            s.vehicle.cargo.push(x);
            advance(s, 5);
            log(s, `Loaded ${itemById[x.id].name} into the car.`);
            break;
        }
        case 'unload-cargo': {
            if (!s.vehicle || s.vehicle.location !== s.location) {
                log(s, 'Your parked vehicle is elsewhere.');
                break;
            }
            const x = s.vehicle.cargo.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const extra = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
            if (weight(p) + extra > capacity(p)) {
                log(s, 'Reduce your carried load first.');
                break;
            }
            s.vehicle.cargo = s.vehicle.cargo.filter(i => i.uid !== x.uid);
            p.inventory.push(x);
            advance(s, 5);
            log(s, 'Unloaded vehicle cargo.');
            break;
        }
        case 'refuel': {
            if (!s.vehicle || s.vehicle.location !== s.location || !quantity(s, 'fuel')) {
                log(s, 'Need your vehicle here and a litre of petrol.');
                break;
            }
            remove(s, 'fuel');
            s.vehicle.fuel = Math.min(35, s.vehicle.fuel + 1);
            advance(s, 5);
            log(s, 'Added one litre of petrol.');
            break;
        }
        case 'vehicle-repair': {
            log(s, 'Player crafting and repairs are unavailable. Obtain supplies through trade or arrange a professional service.');
            break;
        }
        case 'buy-vehicle': {
            if (merchantType(s) !== 'mechanic' || s.cash < 2200 || s.vehicle) {
                log(s, 'Visit a mechanic with ₽2200 and no owned vehicle.');
                break;
            }
            s.cash -= 2200;
            s.vehicle = { id: 'lada', fuel: 4, condition: 55, location: s.location, cargo: [], capacity: 90 };
            advance(s, 30);
            log(s, 'Bought a worn Lada with modest fuel.');
            break;
        }
    }
    stock(s);
    normalize(s);
    return s;
}
export function serialize(s) { return JSON.stringify({ schema: 'stranded-chechnya', version: VERSION, savedAt: Date.now(), state: s }); }
export function deserialize(raw) { const save = JSON.parse(raw); if (save.schema !== 'stranded-chechnya' || save.version !== VERSION || save.state?.version !== VERSION)
    throw new Error('This file is not a compatible Chechnya campaign.'); const s = save.state; s.npcMemory ||= {}; s.outcome ||= null; for (const p of s.party || []) {
    const old = p.inventory?.find(x => x.uid === p.equipment?.utility);
    if (old?.id === 'rpg7') {
        delete p.equipment.utility;
        p.equipment.primary = old.uid;
        p.activeWeaponSlot = 'primary';
    }
} validateSaveState(s); if (!locationById[s.location] || !Array.isArray(s.party) || !s.party.length || !Number.isFinite(s.time) || !s.rep || !s.storage || !s.merchant || !Array.isArray(s.history))
    throw new Error('Damaged save data.'); const uids = new Set(); for (const p of s.party) {
    if (!Array.isArray(p.inventory) || !p.equipment)
        throw new Error('Damaged character data.');
    for (const x of p.inventory) {
        if (!itemById[x.id] || !Number.isFinite(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || !Number.isFinite(x.loaded) || uids.has(x.uid))
            throw new Error('Invalid inventory data.');
        uids.add(x.uid);
    }
    for (const [slot, uid] of Object.entries(p.equipment)) {
        const x = p.inventory.find(i => i.uid === uid);
        if (!x || itemById[x.id].slot !== slot)
            throw new Error('Invalid equipment in save.');
    }
} if (s.pending && !eventById[s.pending])
    throw new Error('Missing saved event.'); normalize(s); return s; }
export const milestones = [['2000-02-06T00:00:00Z', 'Historical context: federal forces announced control of Grozny in February 2000. Fighting and civilian insecurity continued.'], ['2000-06-12T00:00:00Z', 'Historical context: a pro-Moscow administration emerged in 2000. Fictional local networks become available in this chapter.'], ['2002-05-01T00:00:00Z', 'Historical context: camp-closure and return pressures increased during 2002. Aid and displacement remain central to your journey.'], ['2007-10-31T00:00:00Z', 'Historical context: the separatist movement fragmented further in 2007. New Ichkerian affiliation offers are now disabled; existing personal contacts persist.'], ['2009-04-16T00:00:00Z', 'Historical context: the counterterrorism operation in Chechnya formally ended in April 2009. Insecurity did not end overnight.']];
function validateSaveState(s) {
    if (!s || typeof s !== 'object')
        throw new Error('Missing campaign state.');
    for (const key of ['seed', 'serial', 'time', 'health', 'hunger', 'thirst', 'fatigue', 'morale', 'bleeding', 'cash'])
        if (!Number.isFinite(s[key]))
            throw new Error('Invalid numeric campaign data.');
    for (const key of ['party', 'shelters', 'discovered', 'offers', 'history', 'injuries'])
        if (!Array.isArray(s[key]))
            throw new Error('Invalid campaign collection.');
    for (const key of ['storage', 'rep', 'merchant', 'seen', 'searched', 'quests', 'scouted', 'resolved', 'npcMemory'])
        if (!s[key] || typeof s[key] !== 'object' || Array.isArray(s[key]))
            throw new Error('Invalid campaign record.');
    if (s.party.length < 1 || s.party.length > 18 || s.party[0].id !== 'player' || new Set(s.party.map(p => p.id)).size !== s.party.length)
        throw new Error('Invalid squad identities.');
    if (s.discovered.some(id => !locationById[id]) || s.shelters.some(id => !locationById[id]) || s.offers.some(id => !factions[id]) || s.faction && !factions[s.faction])
        throw new Error('Unknown world record.');
    for (const key of Object.keys(factions))
        if (!Number.isFinite(s.rep[key]))
            throw new Error('Invalid reputation.');
    const uids = new Set();
    const check = (x) => { if (!x || !itemById[x.id] || itemById[x.id].year > year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > magazineSize(x.id) || typeof x.uid !== 'string' || uids.has(x.uid))
        throw new Error('Invalid saved item stack.'); uids.add(x.uid); };
    for (const p of s.party) {
        if (!Array.isArray(p.inventory) || !p.equipment || !Number.isFinite(p.health))
            throw new Error('Invalid saved character.');
        p.inventory.forEach(check);
    }
    for (const [id, stacks] of Object.entries(s.storage)) {
        if (!locationById[id] || !Array.isArray(stacks))
            throw new Error('Invalid shelter store.');
        stacks.forEach(check);
    }
    for (const m of Object.values(s.merchant)) {
        if (!m || !Number.isFinite(m.day) || !m.stock)
            throw new Error('Invalid merchant.');
        for (const [id, n] of Object.entries(m.stock))
            if (!itemById[id] || !Number.isInteger(n) || n < 0 || itemById[id].year > year(s))
                throw new Error('Invalid merchant stock.');
    }
    if (s.vehicle && (!locationById[s.vehicle.location] || !Number.isFinite(s.vehicle.condition) || !Number.isFinite(s.vehicle.fuel) || s.vehicle.fuel < 0))
        throw new Error('Invalid vehicle.');
    if (s.vehicle) {
        if (!Array.isArray(s.vehicle.cargo) || !Number.isFinite(s.vehicle.capacity))
            throw new Error('Invalid vehicle storage.');
        s.vehicle.cargo.forEach(check);
    }
    if (s.combat && (!factions[s.combat.faction] || !Number.isFinite(s.combat.enemy) || !Array.isArray(s.combat.log)))
        throw new Error('Invalid confrontation.');
}
export function ambushExclusive(s) { const c = s; return c.activity?.kind === 'wait' || !!c.target || !!c.combat?.encounterId && !!c.ambush?.prepared; }
export function eventChoices(s, e) { return s.eventStage?.eventId === e.id ? e.stages?.find(st => st.id === s.eventStage.stage)?.choices || e.choices : e.choices; }
export function eventNarrative(s, e) { return s.eventStage?.eventId === e.id ? e.stages?.find(st => st.id === s.eventStage.stage)?.narrative || e.narrative : e.narrative; }
export function eventChoiceChance(s, c) { if (s.debug)
    return 1; if (c.chance === undefined)
    return 1; if (c.skill) {
    const skill = s.profile?.skills?.[c.skill] || 2;
    return s.debug ? 1 : Math.max(.05, Math.min(.95, c.chance + (skill - 2) * .035 + (s.fatigue - 60) * .001 - s.injuries.length * .03 + Math.min(.08, s.rep.civilian * .002)));
} return Math.max(.05, Math.min(.95, c.chance + s.fatigue * .002 - s.injuries.length * .04)); }
function createDiscoveryLoot(s, code) { const c = s, goods = code.split(';').map(part => part.split(':')); if (c.battle?.loot.length)
    (c.battlefields ||= {})[c.battle.id] = clone(c.battle); const loot = []; const scarce = drawHistorical(acquisitionFor(s, 'cache', /military|armory|guard|equipment/i.test(s.site) ? 'federal' : merchantType(s), { security: /military|armory|guard|equipment/i.test(s.site) }), () => random(s)); if (scarce)
    goods.push([scarce.id, '1']); for (const [id, n] of goods) {
    const i = itemById[id], q = +n;
    if (!i || i.year > year(s) || !Number.isInteger(q) || q < 1)
        continue;
    for (let k = 0; k < (i.slot || i.category === 'Magazine' ? q : 1); k++)
        loot.push({ uid: 'loot-' + ++s.serial, id, qty: i.slot || i.category === 'Magazine' ? 1 : q, condition: 75, loaded: 0 });
} c.battle = { id: 'discovery-' + ++s.serial, location: s.location, target: s.pending || 'exploration', count: 0, claimed: false, finished: true, retreated: false, loot, resolution: 'discovery' }; c.lootOpen = false; log(s, 'Discovered supplies await explicit collection; nothing has been added to your carried inventory.'); }
export function tradableStacks(s) { const p = person(s); return p.inventory.filter(x => itemById[x.id]?.price > 0 && itemById[x.id].category !== 'Quest' && itemById[x.id].category !== 'Currency' && !x.loan && !Object.values(p.equipment).includes(x.uid) && x.loaded === 0); }
function executeTrade(s, cmd) { const tx = typeof cmd.transactionId === 'string' ? cmd.transactionId : 'trade-' + ++s.serial; if (s.recentTrades?.includes(tx))
    return; const fail = (message) => { s.tradeResult = { id: tx, ok: false, message: 'Trade failed — ' + message }; log(s, s.tradeResult.message); }; const qty = cmd.qty ?? 1, i = itemById[cmd.id], t = selectedTrader(s); if (!i || !Number.isInteger(qty) || qty < 1 || qty > 30 || !Number.isFinite(s.cash))
    return fail('invalid item, quantity or currency.'); if (!t || !traderStatus(s, t).accessible)
    return fail('this seller is closed, unavailable or no longer visiting.'); if (i.rarity >= 4 && (s.trust?.[t.npc] || 0) < 3 && !s.quests.specialist && !(t.specialty === 'firearms' && i.rarity <= 4))
    return fail('rare stock requires contact trust or an introduction.'); const inv = stock(s), record = s.merchant[s.location + ':' + t.source + ':' + t.id], cost = price(s, i.id, cmd.type === 'sell') * qty; if (!record || (!Number.isFinite(record.cash) || record.cash < 0) || !Number.isFinite(cost) || cost <= 0)
    return fail('invalid seller balance or item value.'); if (cmd.type === 'buy') {
    if ((inv[i.id] || 0) < qty)
        return fail('requested ' + qty + ' units but only ' + (inv[i.id] || 0) + ' are in stock.');
    if (s.debug && s.cash < cost) {
        log(s, 'Debug financial assistance supplies ₽' + (cost - s.cash) + ' for this purchase.');
        s.cash = cost;
    }
    if (s.cash < cost)
        return fail('insufficient funds. Need ₽' + cost + ' but have ₽' + s.cash + '.');
    if (!s.debug && weight(person(s)) + i.weight * qty > capacity(person(s)))
        return fail('the purchase exceeds carrying capacity.');
    if (!add(s, i.id, qty))
        return fail('the inventory cannot accept this purchase.');
    s.cash -= cost;
    record.cash += cost;
    inv[i.id] -= qty;
}
else {
    const rows = tradableStacks(s).filter(x => x.id === i.id && (!cmd.uid || x.uid === cmd.uid));
    if (rows.reduce((n, x) => n + x.qty, 0) < qty)
        return fail('offered quantity is unavailable; equipped, loaded and quest items cannot be sold.');
    if (s.debug && record.cash < cost) {
        log(s, 'Debug financial assistance supplies the seller’s missing funds for this sale.');
        record.cash = cost;
    }
    if (record.cash < cost)
        return fail('the seller has ₽' + record.cash + ' but needs ₽' + cost + '.');
    if ((inv[i.id] || 0) + qty > 999)
        return fail('the seller cannot store that quantity.');
    let left = qty;
    for (const x of rows) {
        const n = Math.min(left, x.qty);
        x.qty -= n;
        left -= n;
        if (!left)
            break;
    }
    person(s).inventory = person(s).inventory.filter(x => x.qty > 0);
    s.cash += cost;
    record.cash -= cost;
    inv[i.id] = (inv[i.id] || 0) + qty;
} s.recentTrades = [...(s.recentTrades || []), tx].slice(-128); advance(s, 5); s.tradeResult = { id: tx, ok: true, message: 'Trade successful — ' + (cmd.type === 'buy' ? 'purchased ' : 'sold ') + qty + ' × ' + i.name + ' for ₽' + cost + '.' }; log(s, s.tradeResult.message); }
function executeBarter(s, cmd) { const tx = typeof cmd.transactionId === 'string' ? cmd.transactionId : 'barter-' + ++s.serial; if (s.recentTrades?.includes(tx))
    return; const fail = (m) => { s.tradeResult = { id: tx, ok: false, message: 'Trade failed — ' + m }; log(s, s.tradeResult.message); }; const t = selectedTrader(s), give = itemById[cmd.give], get = itemById[cmd.get], qty = cmd.qty ?? 1; if (!t || !traderStatus(s, t).accessible)
    return fail('this seller is closed or unavailable.'); if (!give || !get || give.price <= 0 || give.id === get.id || !Number.isInteger(qty) || qty < 1 || qty > 30)
    return fail('choose distinct valid goods and quantities.'); if (get.rarity >= 4 && (s.trust?.[t.npc] || 0) < 3 && !s.quests.specialist && !(t.specialty === 'firearms' && get.rarity <= 4))
    return fail('rare stock requires contact trust or an introduction.'); const inv = stock(s), needed = Math.ceil(price(s, get.id) * qty / price(s, give.id, true)), rows = tradableStacks(s).filter(x => x.id === give.id); if ((inv[get.id] || 0) < qty)
    return fail('the requested stock is unavailable.'); if (rows.reduce((n, x) => n + x.qty, 0) < needed)
    return fail('seller needs ' + needed + ' × ' + give.name + ' from available inventory.'); if (!s.debug && weight(person(s)) - give.weight * needed + get.weight * qty > capacity(person(s)))
    return fail('the exchange exceeds carrying capacity.'); if ((inv[give.id] || 0) + needed > 999)
    return fail('the seller cannot store that quantity.'); let remaining = needed; for (const x of rows) {
    const n = Math.min(x.qty, remaining);
    x.qty -= n;
    remaining -= n;
    if (!remaining)
        break;
} person(s).inventory = person(s).inventory.filter(x => x.qty > 0); add(s, get.id, qty); inv[get.id] -= qty; inv[give.id] = (inv[give.id] || 0) + needed; s.recentTrades = [...(s.recentTrades || []), tx].slice(-128); advance(s, 10); s.tradeResult = { id: tx, ok: true, message: 'Trade successful — bartered ' + needed + ' × ' + give.name + ' for ' + qty + ' × ' + get.name + '.' }; log(s, s.tradeResult.message); }
