import { english, literal } from './messages.mjs';
import { ownVehicle, vehicleEffect, vehicleDefaults } from './vehicles.mjs';
import { migrateAmmunition } from './ammunitionMigration.mjs';
import { recordCombatFire, recordCombatEffect } from './combatAudio.mjs';
import { drawHistorical, acquisitionFor, isHistorical } from './distribution.mjs';
import { syncWallet, creditRubles } from './currency.mjs';
import { openPersonnelContact, personalCount } from './squad.mjs';
import { weaponPerformance } from './performance.mjs';
import { economyStock, economyPrice, economyAccessible, economySource, selectedTrader, traderStatus, traderById } from './economy.mjs';
import { backgrounds } from './characters.mjs';
import { enforceRules } from './rules.mjs';
import { items, itemById, locations, locationById, factions, npcs } from './data.mjs';
import { events, eventById } from './events.mjs';
export const VERSION = 2;
export const clone = (s) => JSON.parse(JSON.stringify(s));
export function random(s) { s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0; return s.seed / 4294967296; }
export const day = (s) => Math.floor(s.time / 1440);
export const year = (s) => new Date(s.time * 60000).getUTCFullYear();
export function log(s, message) { s.history.unshift(`${new Date(s.time * 60000).toISOString().slice(0, 16).replace('T', ' ')} · ${message}`); s.history = s.history.slice(0, 200); }
export function newGame(startYear = 1999, seed = Date.now() >>> 0) { const s = { version: VERSION, ammunitionSchema: 1, seed, serial: 0, time: Date.UTC(startYear, 10, 12, 7, 30) / 60000, location: 'slep', site: english("phrase.e64159376715dc"), weather: english("phrase.721c455d6dc41c"), health: 88, hunger: 75, thirst: 80, fatigue: 76, morale: 55, bleeding: 0, injuries: [], cash: 380, faction: null, rep: { civilian: 0, federal: 0, ichkeria: 0, local: 0 }, party: [{ id: 'player', name: english("phrase.51b40c9947e473"), inventory: [], equipment: {}, health: 88 }], storage: {}, shelters: [], discovered: locations.filter(l => !l.hidden).map(l => l.id), seen: {}, searched: {}, quests: {}, offers: [], pending: null, combat: null, history: [], merchant: {}, vehicle: null, npcMemory: {}, outcome: null, scouted: {}, resolved: {}, dead: false }; for (const [id, qty] of [['bread', 2], ['water', 2], ['bandage', 2], ['knife', 1], ['coat', 1], ['bag', 1], ['papers', 1], ['matches', 1]])
    add(s, id, qty, 90, 0); for (const slot of ['melee', 'clothing', 'backpack']) {
    const st = s.party[0].inventory.find(x => itemById[x.id].slot === slot);
    s.party[0].equipment[slot] = st.uid;
} log(s, english("phrase.9d8c7010447406")); stock(s); return s; }
export const person = (s, id = 'player') => s.party.find(p => p.id === id);
export const equipped = (p, slot) => p.inventory.find(x => x.uid === p.equipment[slot]);
export const activeWeapon = (p) => equipped(p, p.activeWeaponSlot || 'primary') || equipped(p, p.activeWeaponSlot === 'sidearm' ? 'primary' : 'sidearm');
export const weight = (p) => p.inventory.reduce((sum, x) => sum + itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0), 0);
export const capacity = (p) => 12 + (itemById[equipped(p, 'backpack')?.id || '']?.capacity || 0);
export const magazineSize = (id) => itemById[id]?.feed || 0;
export const ownedQuantity = (s, id) => itemById[id]?.category === english("phrase.a62394ba4acc97") ? (s.ownedVehicles || []).filter(v => v.id === id).length : [...s.party.flatMap(p => p.inventory), ...Object.values(s.storage).flat(), ...(s.shared || []), ...(s.ownedVehicles?.filter(v => !['stolen', 'destroyed'].includes(v.status || '')).flatMap(v => v.cargo) || s.vehicle?.cargo || [])].reduce((n, x) => n + (x.id === id ? x.qty : 0) + (itemById[x.id].ammo === id ? x.loaded : 0), 0);
export const supplyPerson = (s, id, pid = 'player') => person(s, person(s, pid)?.temporary && person(s, pid).inventory.some(x => x.id === id) ? pid : s.inventoryMode === 'unified' && !itemById[id]?.slot ? 'player' : pid);
export const quantity = (s, id, pid = 'player') => supplyPerson(s, id, pid).inventory.filter(x => x.id === id).reduce((n, x) => n + x.qty, 0);
export function add(s, id, qty = 1, condition = 80, index = 0) { const p = s.party[index], i = itemById[id]; if (!i || i.category === english("phrase.a62394ba4acc97") || qty <= 0)
    return false; if (id === 'rubles')
    return creditRubles(s, qty); if (!s.debug && weight(p) + i.weight * qty > capacity(p)) {
    log(s, english("phrase.8345f1911e4deb", { p0: qty, p1: i.name }));
    return false;
} const existing = !i.slot && p.inventory.find(x => x.id === id && x.condition === condition); if (existing)
    existing.qty += qty;
else if (i.slot) {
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
} const skill = s.profile?.skills?.survival || 2; s.hunger -= minutes * .014 * (1 - skill * .025); s.thirst -= minutes * .024 * (1 - skill * .025); s.fatigue -= minutes * .012; s.health -= s.bleeding * minutes * .035; if (s.injuries.some(i => i.startsWith(english("phrase.aa93f64a309c41"))))
    s.fatigue -= minutes * .006; if (s.hunger < 0)
    s.health += s.hunger * .08; if (s.thirst < 0)
    s.health += s.thirst * .15; if (s.fatigue < 0)
    s.health += s.fatigue * .05; if (random(s) < minutes / 480)
    s.weather = (new Date(s.time * 60000).getUTCMonth() < 3 || new Date(s.time * 60000).getUTCMonth() > 10 ? [english("phrase.721c455d6dc41c"), english("phrase.4f946da92e825d"), english("phrase.83b12c2216efb4"), english("phrase.78a13e14cf3e44"), english("phrase.14394e978d84aa")] : [english("phrase.721c455d6dc41c"), english("phrase.a6d20aa6a4c73f"), english("phrase.83b12c2216efb4"), english("phrase.d151346fe7eea3"), english("phrase.14394e978d84aa")])[Math.floor(random(s) * 5)]; for (const p of s.party.slice(1)) {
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
    if (kind === 'vehicle') {
        const c = s;
        if (key === 'payable' && !c.activity?.obstacle?.payable)
            return english("phrase.85eff40612401b");
        if (key === 'seat' && (!c.activity?.vehicle || !c.vehicle || c.party.length + (c.activity.passengers || 0) >= (itemById[c.vehicle.id].vehicleSpec?.passengers || 0)))
            return english("phrase.544934afcf1ce7");
        if (key === 'controlled' && (!c.activity?.vehicle || !c.vehicle?.control))
            return english("phrase.ecf2f986766864");
        if (!['payable', 'seat', 'controlled'].includes(key) && c.activity?.obstacle?.kind !== key)
            return english("phrase.98285b89422ea3", { p0: key });
    }
    if (kind === 'item' && quantity(s, key) < +value)
        return english("phrase.bf89a804bf4d7f", { p0: value, p1: itemById[key]?.name || key });
    if (kind === 'cash' && s.cash < +key)
        return english("phrase.b51890f0d034af", { p0: key });
    if (kind === 'rep' && s.rep[key] < +value)
        return english("phrase.6e11d3d9dce93c", { p0: value, p1: factions[key].name });
} return ''; }
export function siteContext(site) { return /market|shop|bakery|square/i.test(site) ? 'market' : /hospital|clinic|medical/i.test(site) ? 'clinic' : /checkpoint/i.test(site) ? 'checkpoint' : /garage|repair|workshop|factory|tool/i.test(site) ? 'workshop' : /path|ridge|trail|gorge|forest|creek|spring|bridge|orchard/i.test(site) ? 'outdoors' : /camp|shelter|hut|house|stairwell|cellar/i.test(site) ? 'shelter' : 'street'; }
export function eventContexts(e) { if (e.contexts)
    return e.contexts; const t = e.title.toLowerCase(); return /medical|medicine|bandage|wounded|clinic|sick|hospital|antibiotic|patient|surgeon/.test(t) ? ['clinic'] : /checkpoint|inspection|papers|patrol|question|detention|document/.test(t) || e.category === english("phrase.f0f802c2defd20") ? ['checkpoint'] : /market|trader|vendor|bargain|price|bread|flour|seller|ration|stolen|tin/.test(t) ? ['market'] : /tool|mechanic|lada|garage|spare|repair|battery|receiver/.test(t) ? ['workshop'] : /ridge|creek|spring|squall|ice|bridge|cow|orchard|tracks|forest|path|ledge|whiteout|snow|dust|guide|shepherd|smuggler/.test(t) || e.category === english("phrase.c71ce8ccf3b449") ? ['outdoors'] : /shelter|hut|cellar|stove|roof|stairwell|school|teacher|blanket|child|family|camp/.test(t) || e.category === english("phrase.3016539813b709") ? ['shelter'] : ['street', 'shelter']; }
export function eligible(s, e) { if (e.vehicleRequired && (!s.activity?.vehicle || !s.vehicle))
    return false; if (e.id === 'road-abandoned-vehicle' && s.activity?.kind === 'search' && !/garage|repair|yard|depot|house|store|farm|factory|workshop/i.test(s.site))
    return false; if (ambushExclusive(s))
    return false; if (e.locations && !e.locations.includes(s.location) || e.sitePatterns && !e.sitePatterns.some(p => s.site.toLowerCase().includes(p.toLowerCase())) || e.questRequired && (s.quests[e.questRequired] || 0) < (e.questMinimum || 1))
    return false; const currentHour = new Date(s.time * 60000).getUTCHours(); if (e.hours && (e.hours[0] < e.hours[1] ? currentHour < e.hours[0] || currentHour >= e.hours[1] : currentHour < e.hours[0] && currentHour >= e.hours[1]))
    return false; const scheduled = s.activity?.kind; const activity = scheduled === 'idle' || scheduled === 'service' ? 'meet' : scheduled; const contexts = scheduled === 'wait' ? ['outdoors', 'street', 'checkpoint'] : activity === 'travel' ? ['checkpoint', 'outdoors', 'street'] : [siteContext(s.site)]; if (!eventContexts(e).some(c => contexts.includes(c)) || e.activities && !e.activities.includes(scheduled === 'wait' ? 'travel' : activity || 'meet'))
    return false; if (e.once && s.seen[e.id])
    return false; const hour = new Date(s.time * 60000).getUTCHours(), month = new Date(s.time * 60000).getUTCMonth(); const weatherRules = { 'Whiteout on the ridge': [english("phrase.4f946da92e825d"), english("phrase.14394e978d84aa")], 'The sudden squall': [english("phrase.a6d20aa6a4c73f")], 'Wet firewood': [english("phrase.a6d20aa6a4c73f"), english("phrase.4f946da92e825d"), english("phrase.14394e978d84aa")], 'The dust front': [english("phrase.d151346fe7eea3"), english("phrase.83b12c2216efb4")], 'An unstable roof in snow': [english("phrase.4f946da92e825d")], 'The swollen spring': [english("phrase.a6d20aa6a4c73f")], 'A creek after rain': [english("phrase.a6d20aa6a4c73f")] }; if (weatherRules[e.title] && !weatherRules[e.title].includes(s.weather))
    return false; if (e.title === english("phrase.55ec51ccd46654") && hour >= 6 && hour < 19)
    return false; if (e.title === english("phrase.acc93d86d58467") && month > 2 && month < 10)
    return false; if (e.title === english("phrase.98e1e475dc2f9d") && year(s) > 2007)
    return false; if (e.title === english("phrase.f70a627c456635") && s.vehicle)
    return false; if (e.title === english("phrase.5e3f2138db236f") && year(s) > 2004)
    return false; if (e.title === english("phrase.4d12042cff345c") && !quantity(s, 'radio'))
    return false; if (e.category === english("phrase.f0f802c2defd20") && year(s) === 1999 && !['grozny', 'tolstoy', 'chervlennaya', 'shelkovskaya', 'gudermes'].includes(s.location))
    return false; return e.year <= year(s) && e.terrain.includes(locationById[s.location].terrain) && (!s.seen[e.id] || day(s) - s.seen[e.id] > 14) && !(e.category === english("phrase.8c31e6e7223097") && year(s) < 2000); }
export function eventWeight(s, e) { const siteBoost = e.traderEvent && /farm store/i.test(s.site) ? 3 : 1; const background = backgrounds.find(b => b.id === s.profile?.background); return e.weight * siteBoost * (background?.eventCategories.includes(e.category) ? 1.4 : 1); }
export function encounter(s) { if (ambushExclusive(s) || s.pending || s.combat || s.roamingPopup || s.tradeOpen)
    return; const pool = events.filter(e => eligible(s, e)); if (!pool.length) {
    log(s, english("phrase.5949e46dcceb26"));
    return;
} const total = pool.reduce((n, e) => n + eventWeight(s, e), 0); let roll = random(s) * total; let selected = pool[0]; for (const e of pool) {
    roll -= eventWeight(s, e);
    if (roll <= 0) {
        selected = e;
        break;
    }
} s.pending = selected.id; log(s, english("phrase.8aa5ab83b75893", { p0: selected.title })); }
export function loot(s, source) { const device = drawHistorical(acquisitionFor(s, 'search', source), () => random(s), english("phrase.919a92533fbe1d")); if (device) {
    if (add(s, device.id, 1, 45 + Math.floor(random(s) * 40)))
        log(s, english("phrase.b9a0e3dbba0158", { p0: device.name }));
    return;
} const historical = drawHistorical(acquisitionFor(s, 'search', source), () => random(s)); if (historical) {
    if (add(s, historical.id, 1, 45 + Math.floor(random(s) * 40)))
        log(s, english("phrase.c8d05fba77b695", { p0: historical.name }));
    return;
} const available = items.filter(i => !isHistorical(i) && i.year <= year(s) && i.sources.includes(source) && i.price > 0 && random(s) < 1 / i.rarity); const rare = available.filter(i => i.rarity >= 3), common = available.filter(i => i.rarity < 3); const pool = random(s) < .12 && rare.length ? rare : common; if (!pool.length) {
    log(s, english("phrase.00c1eb8217345c"));
    return;
} const item = pool[Math.floor(random(s) * pool.length)]; const qty = item.category === english("phrase.f5ba1f5823a375") ? 3 + Math.floor(random(s) * 10) : 1; if (add(s, item.id, qty, 45 + Math.floor(random(s) * 50)))
    log(s, english("phrase.6d389818b315e1", { p0: qty, p1: item.name, p2: source })); }
export function effects(s, code) { for (const token of code.split(',')) {
    const [kind, key, v] = token.split(':');
    const n = +(v || key);
    if (kind === 'cache') {
        createDiscoveryLoot(s, token.slice(6));
    }
    else if (kind === 'trader') {
        const t = traderById[key];
        if (t && !ambushExclusive(s)) {
            s.requestedTrader = { id: key, city: s.location };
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
            log(s, english("phrase.343baa77ec7857", { p0: t.name }));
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
            log(s, english("phrase.4c113c85dd4211", { p0: locationById[key]?.name || key }));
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
        if (npc && !s.party.some(p => p.id === key) && !s.fallen?.includes(key) && !s.npcMemory[english("phrase.dafb4d6e321c19", { p0: key })] && personalCount(s) < 8) {
            s.npcMemory[english("phrase.dafb4d6e321c19", { p0: key })] = 1;
            s.party.push({ id: key, name: npc.name, inventory: [], equipment: {}, health: 80 });
            log(s, english("phrase.3f5dc3d498297f", { p0: npc.name }));
        }
    }
    else if (kind === 'loot')
        loot(s, key);
    else if (kind === 'combat')
        startCombat(s, 'civilian', key === 'looter' ? 1 : 2, english("phrase.3793cf3065ac43"));
    else if (kind === 'vehicle') {
        vehicleDefaults(s);
        vehicleEffect(s, key);
    }
    else if (['health', 'hunger', 'thirst', 'fatigue', 'morale', 'bleeding', 'cash'].includes(kind))
        s[kind] += n;
} normalize(s); }
export function distance(a, b) { const l = locationById[a], r = locationById[b]; return Math.sqrt(((l.lat - r.lat) * 111) ** 2 + ((l.lon - r.lon) * 81) ** 2); }
export function route(s, to) { const l = locationById[to]; if (!l || !locationById[s.location].links.includes(to) || !s.discovered.includes(to))
    return null; const km = distance(s.location, to) * 1.25; const mountain = l.terrain === 'mountain' || locationById[s.location].terrain === 'mountain'; const usingVehicle = !!s.vehicle && s.vehicle.location === s.location && s.vehicle.condition > 25 && s.vehicle.fuel >= km * .09; const loadFactor = weight(person(s)) / capacity(person(s)) > .8 ? .85 : 1; const speed = usingVehicle ? (mountain ? 14 : 27) * (s.vehicle.condition / 100) : (mountain ? 2.4 : 4.2) * loadFactor; const weather = [english("phrase.a6d20aa6a4c73f"), english("phrase.14394e978d84aa"), english("phrase.4f946da92e825d")].includes(s.weather) ? 1.4 : 1; const siege = to === 'grozny' && year(s) === 1999; return { km, minutes: Math.ceil(km / speed * 60 * weather * (siege ? 1.5 : 1)), danger: l.danger + (siege ? .15 : 0), usingVehicle, fuel: usingVehicle ? km * .09 : 0, mountain }; }
export function startCombat(s, faction, count, title) { delete s.lastCombat; s.combat = { faction, count, enemy: count * 55, cover: 0, enemyCover: .15, log: [english("phrase.1ffdbc2f63f211")], title, round: 0, range: locationById[s.location].terrain === 'urban' ? 60 : locationById[s.location].terrain === 'mountain' ? 180 : 110, enemyAmmo: faction === 'civilian' ? '9x18' : faction === 'ichkeria' ? '762x39' : '545', initial: count, personnel: Array.from({ length: count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false })) }; }
export function combatActions(s) { const p = person(s), gun = activeWeapon(p), utility = equipped(p, 'utility'), v = gun ? weaponPerformance(s, p, gun) : null; return [{ id: 'advance', label: english("phrase.f72b8a7d20f1ae"), disabled: (s.combat?.range || 60) <= 15 ? english("phrase.46d622691a04a3") : '' }, { id: 'backstep', label: english("phrase.211e47dcab1815"), disabled: '' }, { id: 'melee', label: english("phrase.f47a73831fd95c"), disabled: (s.combat?.range || 60) > 15 ? english("phrase.c974177999f9f4") : !equipped(p, 'melee') ? english("phrase.fc0c2c1efeb776") : '' }, { id: 'fire', label: v?.explosive ? english("phrase.07c73175b570cc") : english("phrase.1f875c69291ded"), disabled: v?.reason || (!gun ? english("phrase.4ba7a445aec5de") : '') }, { id: 'reload', label: english("phrase.bdc090ec61e3fc"), disabled: !gun || !itemById[gun.id].ammo || !quantity(s, itemById[gun.id].ammo) ? english("phrase.c83e5814f7d3d6") : '' }, { id: 'grenade', label: english("phrase.cb8110adec87bc"), disabled: quantity(s, 'rgd5') ? '' : english("phrase.eb05700e81e924") }, { id: 'launcher', label: english("phrase.eb3181bc2b910e"), disabled: !utility || utility.condition <= 0 || !itemById[utility.id].compatibleWith?.includes(gun?.id || '') || utility.loaded < 1 ? english("phrase.5e30d8c25d5359") : '' }, { id: 'reload-launcher', label: english("phrase.4ee764dd76ba3f"), disabled: !utility || !itemById[utility.id].ammo || !quantity(s, itemById[utility.id].ammo) || utility.loaded >= magazineSize(utility.id) ? english("phrase.3770ef37774c01") : '' }, ...p.inventory.filter(x => ['primary', 'sidearm'].includes(itemById[x.id].slot || '') && x.condition > 0 && x.uid !== gun?.uid).map(x => ({ id: english("phrase.59a5dacab74bf2", { p0: x.uid }), label: english("phrase.4c4ff539bda508", { p0: itemById[x.id].name }), disabled: '' })), { id: 'cover', label: english("phrase.b1e9cc6deb8685"), disabled: '' }, { id: 'suppress', label: english("phrase.60b199879b9917"), disabled: !gun || gun.loaded < 3 || !v?.suppression || v.explosive ? english("phrase.4c5172aa674c7c") : '' }, { id: 'escape', label: english("phrase.b45331da00227c", { p0: Math.round(escapeChance(s) * 100) }), disabled: '' }, { id: 'negotiate', label: english("phrase.8ddf1aaf6b4b81"), disabled: '' }, { id: 'demand', label: english("phrase.9e6b06478cf66e"), disabled: '' }, { id: 'surrender', label: english("phrase.a406dbe32ed06e"), disabled: '' }, { id: 'companion', label: english("phrase.b804820ee42ba8"), disabled: s.party.length < 2 ? english("phrase.bdb2dc09a8c7b9") : '' }]; }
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
        c.log.push(english("phrase.4b36eaed7d37ee", { p0: literal(p.name) }));
        continue;
    }
    recordCombatFire(s, p, x, 1);
    if (s.debug || random(s) < v.aimedHitChance) {
        const dmg = v.damage * (.75 + random(s) * .5);
        damageOpponents(c, dmg);
        c.log.push(english("phrase.37e13d803b9fbd", { p0: literal(p.name), p1: Math.round(dmg), p2: (v.explosive ? 'area' : 'projectile') }));
    }
    else
        c.log.push(english("phrase.bb0c1015b21cde", { p0: literal(p.name) }));
} if (itemById[x.id].singleUse && v.shots) {
    p.inventory = p.inventory.filter(st => st.uid !== x.uid);
    for (const slot of Object.keys(p.equipment))
        if (p.equipment[slot] === x.uid)
            delete p.equipment[slot];
    c.log.push(english("phrase.235bf037b7fe25"));
} }
function reload(s, slot) { const gun = slot ? equipped(person(s), slot) : activeWeapon(person(s)); if (!gun || !itemById[gun.id].ammo)
    return false; const ammo = itemById[gun.id].ammo, max = gun.id === 'shotgun' ? 2 : gun.id === 'pm' ? 8 : 30; const n = Math.min(magazineSize(gun.id) - gun.loaded, itemById[gun.id].reloadRounds || Infinity, quantity(s, ammo)); if (n <= 0)
    return false; remove(s, ammo, n); gun.loaded += n; if (itemById[gun.id].category === english("phrase.1710782c5d15b9"))
    recordCombatEffect(s, gun.id, 'mechanical', 'reload'); log(s, english("phrase.3121801a149fbf", { p0: n })); return true; }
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
        c.log.push(english("phrase.bf45f0777542ec"));
    s.health -= damage;
    s.morale -= 3;
    if (random(s) < .3) {
        s.bleeding += 1;
        s.injuries.push(damage > 15 ? english("phrase.6e596e9b0a6d7d") : english("phrase.926ada633db36b"));
    }
    if (s.party.length > 1 && random(s) < .15) {
        const companion = s.party[1];
        let companionDamage = baseDamage * .4;
        companionDamage = protectionAtHit(companion, area, companionDamage, penetration).damage;
        companion.health = Math.max(0, companion.health - companionDamage);
        companion.injuries ||= [];
        const wound = companionDamage > 12 ? english("phrase.410d13fbc804b5") : english("phrase.df2a397445a891");
        if (!companion.injuries.includes(wound))
            companion.injuries.push(wound);
        c.log.push(english("phrase.213c0d3ecc9f43", { p0: companion.name }));
    }
    c.log.push(english("phrase.519555a08a9764", { p0: Math.round(damage) }));
}
else
    c.log.push(english("phrase.4b158c635f4ab9")); }
export function resolveReloadTurn(s) { if (!s.combat)
    return; s.combat.round++; enemyTurn(s); advance(s, 2); if (s.dead) {
    s.combat.resolution = 'death';
    s.lastCombat = clone(s.combat);
    s.outcome = { title: english("phrase.2bfd3627894cc3"), text: english("phrase.f35db3ea7d97b2"), image: '/art/outcome-death.png' };
    s.combat = null;
} }
function combatStep(s, action) {
    const c = s.combat, allowed = combatActions(s).find(a => a.id === action);
    if (!allowed || allowed.disabled) {
        const empty = activeWeapon(person(s));
        if (action === 'fire' && empty && empty.condition > 0 && empty.loaded === 0 && [english("phrase.1710782c5d15b9")].includes(itemById[empty.id].category))
            recordCombatEffect(s, empty.id, 'mechanical', 'dryfire');
        log(s, allowed?.disabled || english("phrase.1b3df07cafff0f"));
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
        c.log.push(english("phrase.2fb1cfe2aba5a8", { p0: c.range }));
    }
    if (action === 'backstep') {
        c.range = (c.range || 60) + 40;
        c.cover = Math.max(0, c.cover - .05);
        s.fatigue -= 4;
        c.log.push(english("phrase.1bc26adc21d56f", { p0: c.range }));
    }
    if (action === 'melee') {
        const blade = equipped(p, 'melee');
        blade.condition = Math.max(0, blade.condition - 2);
        s.fatigue -= 6;
        if (s.debug || random(s) < .45 + c.cover * .2)
            damageOpponents(c, (itemById[blade.id].damage || 7) * blade.condition / 100);
        else
            c.log.push(english("phrase.72a5f95ee618a0"));
    }
    if (action === 'reload')
        reload(s);
    if (action === 'reload-launcher')
        reload(s, 'utility');
    if (action.startsWith(english("phrase.24c2c5870f1af6"))) {
        const next = p.inventory.find(x => x.uid === action.slice(7));
        const slot = itemById[next.id].slot;
        p.equipment[slot] = next.uid;
        p.activeWeaponSlot = slot;
        c.log.push(english("phrase.574f33d339a948", { p0: itemById[next.id].name }));
    }
    if (action === 'grenade') {
        remove(s, 'rgd5');
        recordCombatEffect(s, 'rgd5', 'hand-grenade', 'detonate');
        damageOpponents(c, 35 + random(s) * 25);
        c.log.push(english("phrase.15578a92e27543"));
    }
    if (action === 'launcher') {
        const u = equipped(p, 'utility');
        u.loaded--;
        recordCombatEffect(s, u.id, 'grenade-launcher', 'fire');
        u.condition = Math.max(0, u.condition - 2);
        const loaded = { ...u, loaded: 1 }, v = weaponPerformance(s, p, loaded);
        if (s.debug || random(s) < v.aimedHitChance)
            damageOpponents(c, v.damage * (.75 + random(s) * .5));
        c.log.push(english("phrase.d4522a206a532e"));
    }
    if (action === 'cover') {
        c.cover = Math.min(.85, c.cover + .3);
        c.log.push(english("phrase.b4131a952c7b81"));
    }
    if (action === 'suppress') {
        gun.loaded -= 3;
        recordCombatFire(s, p, gun, 3);
        const v = weaponPerformance(s, p, gun);
        c.cover = Math.min(.85, c.cover + v.suppression);
        c.enemyCover = Math.min(.55, c.enemyCover + v.suppression * .5);
        gun.condition = Math.max(0, gun.condition - 1);
        c.log.push(english("phrase.b1af6feeb0deb6", { p0: Math.round(v.suppression * 100) }));
    }
    if (action === 'escape') {
        if (random(s) < escapeChance(s)) {
            for (const enemy of opposingRoster(c))
                if (enemy.status === 'hostile')
                    enemy.status = 'escaped';
            syncOpponents(c);
            c.resolution = 'escape';
            ended = true;
            log(s, english("phrase.6bfe8132a2b1fa"));
        }
        else
            c.log.push(english("phrase.3a2d9b7181457e"));
    }
    if (action === 'negotiate') {
        if (s.debug || random(s) < .15 + Math.max(0, s.rep[c.faction]) * .015 + (s.profile?.skills?.negotiation || 2) * .04) {
            c.resolution = 'agreement';
            ended = true;
            log(s, english("phrase.064ea3f5cb8d93"));
        }
        else
            c.log.push(english("phrase.d140605b6f3d38"));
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
            c.log.push(english("phrase.3b8a4ffcbf8344"));
        }
        else
            c.log.push(english("phrase.e862f6bd0959a8"));
    }
    if (action === 'surrender') {
        s.cash = Math.floor(s.cash * .55);
        if (gun)
            remove(s, gun.id, 1, p.id, gun.uid);
        s.morale -= 15;
        c.resolution = 'player-surrender';
        ended = true;
        c.log.push(english("phrase.def9c5e5071336"));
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
            c.log.push(english("phrase.45f6fd19d717e2", { p0: medic.name }));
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
        log(s, english("phrase.fb1ad7a3bafe66"));
    }
    syncOpponents(c);
    advance(s, 3);
    if (ended || s.dead) {
        const image = s.dead ? 'death' : c.resolution === 'eliminated' ? 'victory' : c.resolution === 'enemy-surrender' || c.resolution === 'agreement' ? 'agreement' : c.resolution === 'player-surrender' ? 'surrender' : 'retreat';
        s.outcome = { image: '/art/outcome-' + image + '.png', title: s.dead ? english("phrase.fa5bfa2626e866") : english("phrase.c234ce174f26e0"), text: english("phrase.0ca1936f0cdfbe", { p0: c.log.slice(-4).join(' ') }) };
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
export const targets = (s) => [{ id: 'patrol', title: english("phrase.7e4d54a324551d"), faction: 'federal', count: 3, risk: english("phrase.0a84a4fa1d288e"), reward: english("phrase.d5368394e05a76"), available: locationById[s.location].terrain !== 'camp' && s.location !== 'nazran' }, { id: 'courier', title: english("phrase.afc1d94d2b518d"), faction: 'ichkeria', count: 2, risk: english("phrase.c4ebc6d4a5832c"), reward: english("phrase.bd84cff6b4ccf1"), available: ['mountain', 'forest'].includes(locationById[s.location].terrain) }, { id: 'local-post', title: english("phrase.5d8643082b02c4"), faction: 'local', count: 2, risk: english("phrase.c4ebc6d4a5832c"), reward: english("phrase.fab2a2fa52bcdf"), available: year(s) >= 2000 && ['urban', 'village'].includes(locationById[s.location].terrain) }, { id: 'wreck', title: english("phrase.93b5c115490baa"), faction: 'civilian', count: 0, risk: english("phrase.8d2a24ca7fcb99"), reward: english("phrase.494ebe36d4c0f1"), available: ['urban', 'plain', 'village'].includes(locationById[s.location].terrain) }].filter(t => t.available && (!s.resolved[`${s.location}:${t.id}`] || day(s) - s.resolved[`${s.location}:${t.id}`] > 7));
export function act(original, cmd) {
    const s = clone(original);
    s.npcMemory ||= {};
    s.outcome ||= null;
    if (s.vehicle) {
        s.vehicle.cargo ||= [];
        s.vehicle.capacity ||= 90;
    }
    if (s.dead) {
        log(s, english("phrase.0ca3992fa2359d"));
        return s;
    }
    if (s.combat && cmd.type !== 'combat') {
        log(s, english("phrase.25e1f41bc0f6f9"));
        return s;
    }
    if (s.outcome && cmd.type !== 'acknowledge') {
        log(s, english("phrase.523c7552072d4b"));
        return s;
    }
    if (s.pending && cmd.type !== 'choice') {
        log(s, english("phrase.666a2e14cdca2d"));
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
                log(s, english("phrase.a8a522b5379d7f"));
                break;
            }
            const memoryKey = `${npc.id}:${cmd.topic || 'work'}`;
            if ((s.npcMemory[memoryKey] || 0) >= day(s)) {
                log(s, english("phrase.f86d18e7388806", { p0: npc.name }));
                break;
            }
            s.npcMemory[memoryKey] = day(s);
            advance(s, 20);
            log(s, english("phrase.1e6191c2e7e225", { p0: npc.name, p1: npc.role }));
            if (cmd.topic === 'decline') {
                s.morale += 1;
                log(s, english("phrase.63a0851eb21581"));
                break;
            }
            if (cmd.topic === 'route') {
                if (s.quests.detour !== 2)
                    s.quests.detour = 1;
                if (['umar', 'kheda'].includes(npc.id) && !s.discovered.includes('cache'))
                    s.discovered.push('cache');
                log(s, english("phrase.017b48d6acb56a", { p0: npc.name }));
                break;
            }
            if (cmd.topic === 'trade') {
                s.rep.civilian += 1;
                log(s, english("phrase.963b52feeaa402"));
                break;
            }
            if (cmd.topic === 'recruit') {
                const required = { seda: 5, umar: 8, boris: 6, ilya: 10 }[npc.id];
                if (!required || s.rep.civilian < required || personalCount(s) >= 8 || s.party.some(p => p.id === npc.id) || s.fallen?.includes(npc.id) || s.npcMemory[english("phrase.dafb4d6e321c19", { p0: npc.id })]) {
                    log(s, english("phrase.ca3cd5b3fd007a"));
                    break;
                }
                s.party.push({ id: npc.id, name: npc.name, inventory: [], equipment: {}, health: 80 });
                if (npc.id === 'ilya')
                    s.rep.federal -= 4;
                log(s, english("phrase.152e178d69935e", { p0: npc.name }));
                break;
            }
            if (npc.id === 'aisa' || npc.id === 'seda') {
                s.quests['medical-route'] = 1;
                log(s, english("phrase.57837e4fea6934"));
            }
            else if (npc.id === 'ruslan' || npc.id === 'boris') {
                if (s.quests.vehicle !== 2)
                    s.quests.vehicle = 1;
                log(s, english("phrase.cdc2f2ad7b2bed"));
            }
            else if (npc.id === 'fatima' || npc.id === 'zara') {
                if (s.quests.teacher !== 2)
                    s.quests.teacher = 1;
                log(s, english("phrase.e8ecd3c64ed700"));
            }
            else if (npc.id === 'timur') {
                if (s.quests.parts !== 2 && !s.quests.parts && add(s, 'spares'))
                    s.quests.parts = 1;
                log(s, english("phrase.0b3755afbcd17c"));
            }
            else if (npc.id === 'umar') {
                if (!s.discovered.includes('cache'))
                    s.discovered.push('cache');
                log(s, english("phrase.db49047962d892"));
            }
            else if (npc.id === 'lev' || npc.id === 'malik') {
                const f = npc.faction;
                if (!s.offers.includes(f))
                    s.offers.push(f);
                log(s, english("phrase.e5322e1c11e49a", { p0: npc.name }));
            }
            else if (npc.id === 'kheda') {
                if (!s.discovered.includes('cache'))
                    s.discovered.push('cache');
                s.quests.specialist = 1;
                log(s, english("phrase.ac160018ad6ed9"));
            }
            else {
                log(s, english("phrase.a3fcbec91bc786"));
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
            log(s, english("phrase.fbf9559e6d4915", { p0: s.site }));
            break;
        }
        case 'search': {
            const key = `${s.location}:${s.site}`;
            if (s.searched[key] === day(s)) {
                log(s, english("phrase.8a5d408a60650f"));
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
            effects(s, success ? c.effects : c.failure ?? english("phrase.42a9c946b3893d"));
            const next = success ? c.next : c.failureNext;
            log(s, `${e.title}: ${c.label}${success ? '' : english("phrase.cc54b4d27fba32")}.`);
            if (next && e.stages?.some(st => st.id === next)) {
                const notes = s.eventStage?.eventId === e.id ? s.eventStage.notes : [];
                s.eventStage = { eventId: e.id, stage: next, notes: [...notes, success ? english("phrase.546e353651bcaf") : english("phrase.e39d8b00d332d6")] };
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
                log(s, english("phrase.6b60434d9eccc3"));
                break;
            }
            if (s.health < 20 || s.fatigue < 12) {
                log(s, english("phrase.e0a19e81f20184"));
                break;
            }
            if (weight(person(s)) > capacity(person(s))) {
                log(s, english("phrase.c2764678632e90"));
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
                log(s, english("phrase.bafaa030bed433", { p0: locationById[cmd.to].name, p1: Math.round(r.minutes / 60 * 10) / 10 }));
                stock(s);
                if (random(s) < r.danger * .65)
                    encounter(s);
            }
            else if (interrupted) {
                log(s, english("phrase.cfb441cd85be20", { p0: locationById[origin].name }));
                encounter(s);
            }
            break;
        }
        case 'equip': {
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x || itemById[x.id].slot !== cmd.slot) {
                log(s, english("phrase.8152a6d528b616"));
                break;
            }
            p.equipment[cmd.slot] = x.uid;
            if (cmd.slot === 'primary' || cmd.slot === 'sidearm')
                p.activeWeaponSlot = cmd.slot;
            advance(s, 3);
            log(s, english("phrase.59037e767f0790", { p0: literal(p.name), p1: itemById[x.id].name }));
            break;
        }
        case 'unequip': {
            delete p.equipment[cmd.slot];
            log(s, english("phrase.03f98145633319", { p0: literal(p.name), p1: cmd.slot }));
            break;
        }
        case 'reload': {
            if (p.id === 'player') {
                if (reload(s, cmd.slot))
                    advance(s, 2);
                else
                    log(s, english("phrase.ea7ea94182062d"));
            }
            else {
                const gun = cmd.slot ? equipped(p, cmd.slot) : activeWeapon(p);
                if (gun && itemById[gun.id].ammo) {
                    const n = Math.min(magazineSize(gun.id) - gun.loaded, itemById[gun.id].reloadRounds || Infinity, quantity(s, itemById[gun.id].ammo, p.id));
                    remove(s, itemById[gun.id].ammo, n, p.id);
                    gun.loaded += n;
                    log(s, english("phrase.96535a178220cb", { p0: literal(p.name), p1: n }));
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
                    log(s, english("phrase.ca07d37da69c88"));
                    break;
                }
                remove(s, i.id, 1, p.id);
                p.health = Math.min(100, p.health + (i.effect === 'medical' ? 22 : 5));
                advance(s, 5);
                log(s, english("phrase.0353076edea297", { p0: literal(p.name) }));
                break;
            }
            if (i.raw) {
                log(s, english("phrase.409dbcab4d169a"));
                break;
            }
            if (i.effect === 'food') {
                if (i.id === 'rice') {
                    log(s, english("phrase.583105ab5cb33a"));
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
                log(s, english("phrase.dd4062fb41c505"));
                break;
            }
            advance(s, 5);
            log(s, english("phrase.a5765c762527cd", { p0: i.name }));
            break;
        }
        case 'transfer': {
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const to = person(s, cmd.to);
            if (!to || weight(to) + itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0) > capacity(to)) {
                log(s, english("phrase.567df5e0932efe"));
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            to.inventory.push(x);
            log(s, english("phrase.91b6a411e5b1a1", { p0: itemById[x.id].name, p1: to.name }));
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
                log(s, english("phrase.09ff13a46f9821", { p0: itemById[x.id].name }));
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
                log(s, english("phrase.61c7d2ff83ec15"));
                break;
            }
            if (s.cash < 140) {
                log(s, english("phrase.9d2244af32cfa2"));
                break;
            }
            s.cash -= 140;
            s.shelters.push(s.location);
            s.storage[s.location] = [];
            advance(s, 60);
            log(s, english("phrase.bc26c863056ab3"));
            break;
        }
        case 'rest': {
            const safe = s.shelters.includes(s.location) || locationById[s.location].terrain === 'camp';
            const hours = cmd.hours || 6;
            advance(s, hours * 60);
            if (s.dead) {
                log(s, english("phrase.b979f8264e5379"));
                break;
            }
            s.fatigue += hours * (safe ? 13 : 7);
            s.health += s.bleeding === 0 ? hours * (safe ? 1.5 : .4) : 0;
            s.morale += safe ? 3 : -2;
            log(s, english("phrase.859ff3389783aa", { p0: hours, p1: safe ? 'under cover' : 'in an exposed emergency shelter' }));
            if (!safe && random(s) < locationById[s.location].danger * .3)
                encounter(s);
            break;
        }
        case 'store': {
            if (!s.shelters.includes(s.location)) {
                log(s, english("phrase.9b78b1bde6fc2d"));
                break;
            }
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const base = s.bases?.[s.location], limit = base && !base.abandoned ? (base.facilities.includes('warehouse') ? 160 : 80) : 20;
            const mass = (stack) => itemById[stack.id].weight * stack.qty + (itemById[stack.id].ammo ? itemById[itemById[stack.id].ammo].weight * stack.loaded : 0);
            if ((s.storage[s.location] || []).reduce((n, x) => n + mass(x), 0) + mass(x) > limit) {
                log(s, english("phrase.01aa44c4a799a5"));
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            s.storage[s.location].push(x);
            log(s, english("phrase.bb91a2e8c63d12", { p0: itemById[x.id].name }));
            break;
        }
        case 'retrieve': {
            const store = s.storage[s.location] || [], x = store.find(x => x.uid === cmd.uid);
            if (!x || weight(p) + itemById[x.id].weight * x.qty > capacity(p)) {
                log(s, english("phrase.cb6a90538157cf"));
                break;
            }
            s.storage[s.location] = store.filter(i => i.uid !== x.uid);
            p.inventory.push(x);
            log(s, english("phrase.235db0f665392f"));
            break;
        }
        case 'boil': {
            log(s, english("phrase.607c8e72a1da9a"));
            break;
        }
        case 'craft': {
            log(s, english("phrase.607c8e72a1da9a"));
            break;
        }
        case 'repair': {
            log(s, english("phrase.607c8e72a1da9a"));
            break;
        }
        case 'treat': {
            if (s.cash < 180) {
                log(s, english("phrase.72897a7691a1ef"));
                break;
            }
            if (merchantType(s) !== 'medical' && !s.bases?.[s.location]?.facilities.includes(english("phrase.802bd336498679"))) {
                log(s, english("phrase.7e48102acb727f"));
                break;
            }
            s.cash -= 180;
            advance(s, 60);
            s.health += 35;
            s.bleeding = 0;
            s.injuries = s.injuries.slice(1);
            log(s, english("phrase.41c93f9a36e7b1"));
            break;
        }
        case 'deliver': {
            let done = false;
            if (s.location === 'nazran' && s.quests.letter === 1 && quantity(s, 'letter')) {
                remove(s, 'letter');
                s.quests.letter = 2;
                s.rep.civilian += 5;
                s.cash += 100;
                log(s, english("phrase.f12092fc7ca49d"));
                done = true;
            }
            if (s.location === 'nazran' && s.quests.teacher === 1) {
                s.quests.teacher = 2;
                s.rep.civilian += 5;
                s.cash += 120;
                log(s, english("phrase.ad3b9f37634f7f"));
                done = true;
            }
            if (s.location === 'shali' && s.quests.parts === 1 && quantity(s, 'spares')) {
                remove(s, 'spares');
                s.quests.parts = 2;
                s.rep.civilian += 4;
                s.cash += 280;
                log(s, english("phrase.2ff2ce8d62d83a"));
                done = true;
            }
            if (['tolstoy', 'chervlennaya'].includes(s.location) && s.quests['federal-water'] === 1 && quantity(s, 'water')) {
                remove(s, 'water');
                s.quests['federal-water'] = 2;
                s.rep.federal += 6;
                s.cash += 90;
                log(s, english("phrase.78aba3b3782429"));
                done = true;
            }
            if (!done)
                log(s, english("phrase.21c45374277dcb"));
            else
                advance(s, 30);
            break;
        }
        case 'join': {
            const f = cmd.faction;
            if (!s.offers.includes(f) || s.rep[f] < 8 || year(s) < factions[f].year || (f === 'ichkeria' && year(s) > 2007)) {
                log(s, english("phrase.d5c163dca9ad56"));
                break;
            }
            s.faction = f;
            advance(s, 60);
            log(s, english("phrase.48b80b930a9fdc", { p0: factions[f].name }));
            break;
        }
        case 'decline': {
            s.offers = s.offers.filter(f => f !== cmd.faction);
            log(s, english("phrase.7b79bf0ec317a6"));
            break;
        }
        case 'supplies': {
            if (!s.faction || s.rep[s.faction] < 8) {
                log(s, english("phrase.e8221c5d522158"));
                break;
            }
            const facilities = { federal: ['tolstoy', 'chervlennaya', 'gudermes', ...(year(s) >= 2000 ? ['grozny'] : [])], ichkeria: ['vedeno', 'shatoy', 'cache'], local: ['grozny', 'shali', 'gudermes'], civilian: ['slep', 'nazran', 'shali', 'argun'] };
            if (!facilities[s.faction].includes(s.location)) {
                log(s, english("phrase.d22c274c9219d5", { p0: facilities[s.faction].map(id => locationById[id].name).join(', ') }));
                break;
            }
            const key = english("phrase.b9da58b82869bd", { p0: s.faction });
            if (s.searched[key] === day(s)) {
                log(s, english("phrase.489d3740c7a418"));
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
            log(s, english("phrase.6fe68f0a78de88", { p0: target.title, p1: target.count ? `${target.count} armed people` : 'no armed occupants', p2: target.risk }));
            break;
        }
        case 'engage': {
            const target = targets(s).find(t => t.id === cmd.target);
            if (!target || s.scouted[`${s.location}:${target.id}`] !== day(s)) {
                log(s, english("phrase.cec57cc7d832be"));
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
            log(s, english("phrase.1517e578661b48"));
            break;
        }
        case 'combat': {
            combatStep(s, cmd.action);
            break;
        }
        case 'load-cargo': {
            if (!s.vehicle || s.vehicle.location !== s.location) {
                log(s, english("phrase.cc13a7669b137b"));
                break;
            }
            const x = p.inventory.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const cargoWeight = s.vehicle.cargo.reduce((n, i) => n + itemById[i.id].weight * i.qty + (itemById[i.id].ammo ? itemById[itemById[i.id].ammo].weight * i.loaded : 0), 0);
            const extra = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
            if (cargoWeight + extra > s.vehicle.capacity) {
                log(s, english("phrase.bf2c7667f4a596"));
                break;
            }
            for (const slot of Object.keys(p.equipment))
                if (p.equipment[slot] === x.uid)
                    delete p.equipment[slot];
            p.inventory = p.inventory.filter(i => i.uid !== x.uid);
            s.vehicle.cargo.push(x);
            advance(s, 5);
            log(s, english("phrase.eb1d291bfadaa9", { p0: itemById[x.id].name }));
            break;
        }
        case 'unload-cargo': {
            if (!s.vehicle || s.vehicle.location !== s.location) {
                log(s, english("phrase.6186f78442d9fe"));
                break;
            }
            const x = s.vehicle.cargo.find(x => x.uid === cmd.uid);
            if (!x)
                break;
            const extra = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
            if (weight(p) + extra > capacity(p)) {
                log(s, english("phrase.6e123001c35840"));
                break;
            }
            s.vehicle.cargo = s.vehicle.cargo.filter(i => i.uid !== x.uid);
            p.inventory.push(x);
            advance(s, 5);
            log(s, english("phrase.a5418353c05efa"));
            break;
        }
        case 'refuel': {
            if (!s.vehicle || s.vehicle.location !== s.location || !quantity(s, 'fuel')) {
                log(s, english("phrase.fd1b0a1fb6c81c"));
                break;
            }
            remove(s, 'fuel');
            s.vehicle.fuel = Math.min(35, s.vehicle.fuel + 1);
            advance(s, 5);
            log(s, english("phrase.352658003bfa2d"));
            break;
        }
        case 'vehicle-repair': {
            log(s, english("phrase.607c8e72a1da9a"));
            break;
        }
        case 'buy-vehicle': {
            if (merchantType(s) !== 'mechanic' || s.cash < 2200 || s.vehicle) {
                log(s, english("phrase.8ef0280e320647"));
                break;
            }
            s.cash -= 2200;
            s.vehicle = { id: 'lada', fuel: 4, condition: 55, location: s.location, cargo: [], capacity: 90 };
            advance(s, 30);
            log(s, english("phrase.145aa43acf8dae"));
            break;
        }
    }
    stock(s);
    normalize(s);
    return s;
}
export function serialize(s) { const saved = clone(s); saved.version = VERSION; saved.ammunitionSchema = 1; delete saved.combatFireCue; return JSON.stringify({ schema: 'stranded-chechnya', version: VERSION, savedAt: Date.now(), state: saved }); }
export function deserialize(raw) { const save = JSON.parse(raw); if (save.schema !== 'stranded-chechnya' || ![1, VERSION].includes(save.version) || save.state?.version !== save.version)
    throw new Error(english("phrase.9d5f68e5d59514")); const s = save.state; if (save.version === 1)
    migrateAmmunition(s); s.version = VERSION; s.ammunitionSchema = 1; delete s.combatFireCue; if (!Number.isSafeInteger(s.combatAudioSerial) || s.combatAudioSerial < 0)
    delete s.combatAudioSerial; s.npcMemory ||= {}; s.outcome ||= null; for (const p of s.party || []) {
    const old = p.inventory?.find(x => x.uid === p.equipment?.utility);
    if (old?.id === 'rpg7') {
        delete p.equipment.utility;
        p.equipment.primary = old.uid;
        p.activeWeaponSlot = 'primary';
    }
} validateSaveState(s); if (!locationById[s.location] || !Array.isArray(s.party) || !s.party.length || !Number.isFinite(s.time) || !s.rep || !s.storage || !s.merchant || !Array.isArray(s.history))
    throw new Error(english("phrase.de1f1274f12fd0")); const uids = new Set(); for (const p of s.party) {
    if (!Array.isArray(p.inventory) || !p.equipment)
        throw new Error(english("phrase.07c5c23cbaaae7"));
    for (const x of p.inventory) {
        if (!itemById[x.id] || !Number.isFinite(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || !Number.isFinite(x.loaded) || uids.has(x.uid))
            throw new Error(english("phrase.4dc0805bffaedd"));
        uids.add(x.uid);
    }
    for (const [slot, uid] of Object.entries(p.equipment)) {
        const x = p.inventory.find(i => i.uid === uid);
        if (!x || itemById[x.id].slot !== slot)
            throw new Error(english("phrase.a9a8f04d832c8b"));
    }
} if (s.pending && !eventById[s.pending])
    throw new Error(english("phrase.f0ede762e5a22e")); normalize(s); return s; }
export const milestones = [['2000-02-06T00:00:00Z', english("phrase.d48df6beeee301")], ['2000-06-12T00:00:00Z', english("phrase.de1935eacc3f9b")], ['2002-05-01T00:00:00Z', english("phrase.4b9f66acfe89e6")], ['2007-10-31T00:00:00Z', english("phrase.6040ce2c12c5dd")], ['2009-04-16T00:00:00Z', english("phrase.e3c0055a7fb341")]];
function validateSaveState(s) {
    if (!s || typeof s !== 'object')
        throw new Error(english("phrase.28702683705352"));
    for (const key of ['seed', 'serial', 'time', 'health', 'hunger', 'thirst', 'fatigue', 'morale', 'bleeding', 'cash'])
        if (!Number.isFinite(s[key]))
            throw new Error(english("phrase.12383a9daea638"));
    for (const key of ['party', 'shelters', 'discovered', 'offers', 'history', 'injuries'])
        if (!Array.isArray(s[key]))
            throw new Error(english("phrase.f89630bd5f654a"));
    for (const key of ['storage', 'rep', 'merchant', 'seen', 'searched', 'quests', 'scouted', 'resolved', 'npcMemory'])
        if (!s[key] || typeof s[key] !== 'object' || Array.isArray(s[key]))
            throw new Error(english("phrase.fa421fe466bb1f"));
    if (s.party.length < 1 || s.party.length > 18 || s.party[0].id !== 'player' || new Set(s.party.map(p => p.id)).size !== s.party.length)
        throw new Error(english("phrase.f6abef45be9d40"));
    if (s.discovered.some(id => !locationById[id]) || s.shelters.some(id => !locationById[id]) || s.offers.some(id => !factions[id]) || s.faction && !factions[s.faction])
        throw new Error(english("phrase.7483ccbb89a323"));
    for (const key of Object.keys(factions))
        if (!Number.isFinite(s.rep[key]))
            throw new Error(english("phrase.fee7ef6b297b9b"));
    const uids = new Set();
    const check = (x) => { if (!x || !itemById[x.id] || itemById[x.id].year > year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > magazineSize(x.id) || typeof x.uid !== 'string' || uids.has(x.uid))
        throw new Error(english("phrase.01bf740d274aab")); uids.add(x.uid); };
    for (const p of s.party) {
        if (!Array.isArray(p.inventory) || !p.equipment || !Number.isFinite(p.health))
            throw new Error(english("phrase.a53c2ba2d3c0f0"));
        p.inventory.forEach(check);
    }
    for (const [id, stacks] of Object.entries(s.storage)) {
        if (!locationById[id] || !Array.isArray(stacks))
            throw new Error(english("phrase.37355fde10b041"));
        stacks.forEach(check);
    }
    for (const m of Object.values(s.merchant)) {
        if (!m || !Number.isFinite(m.day) || !m.stock)
            throw new Error(english("phrase.239cf1553bddd7"));
        for (const [id, n] of Object.entries(m.stock))
            if (!itemById[id] || !Number.isInteger(n) || n < 0 || itemById[id].year > year(s))
                throw new Error(english("phrase.c150ea3ba1d609"));
    }
    if (s.vehicle && (!locationById[s.vehicle.location] || !Number.isFinite(s.vehicle.condition) || !Number.isFinite(s.vehicle.fuel) || s.vehicle.fuel < 0))
        throw new Error(english("phrase.7f4638c0ee2959"));
    if (s.vehicle) {
        if (!Array.isArray(s.vehicle.cargo) || !Number.isFinite(s.vehicle.capacity))
            throw new Error(english("phrase.8ed5fb15e05d58"));
        s.vehicle.cargo.forEach(check);
    }
    if (s.combat && (!factions[s.combat.faction] || !Number.isFinite(s.combat.enemy) || !Array.isArray(s.combat.log)))
        throw new Error(english("phrase.10928acfaaf453"));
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
    goods.push([scarce.id, '1']); const device = drawHistorical(acquisitionFor(s, 'cache', merchantType(s)), () => random(s), english("phrase.919a92533fbe1d")); if (device)
    goods.push([device.id, '1']); const headwear = drawHistorical(acquisitionFor(s, 'cache', /military|armory|guard|equipment/i.test(s.site) ? 'federal' : merchantType(s), { security: /military|armory|guard|equipment/i.test(s.site) }), () => random(s), english("phrase.0e97ad021672d4")); if (headwear)
    goods.push([headwear.id, '1']); for (const [id, n] of goods) {
    const i = itemById[id], q = +n;
    if (!i || i.year > year(s) || !Number.isInteger(q) || q < 1)
        continue;
    for (let k = 0; k < (i.slot ? q : 1); k++)
        loot.push({ uid: 'loot-' + ++s.serial, id, qty: i.slot ? 1 : q, condition: 75, loaded: 0 });
} c.battle = { id: 'discovery-' + ++s.serial, location: s.location, target: s.pending || 'exploration', count: 0, claimed: false, finished: true, retreated: false, loot, resolution: 'discovery' }; c.lootOpen = false; log(s, english("phrase.cb1cdcc3fc6ea6")); }
export function tradableStacks(s) { const p = person(s); return p.inventory.filter(x => itemById[x.id]?.price > 0 && itemById[x.id].category !== english("phrase.233259128db1f0") && itemById[x.id].category !== english("phrase.3ac1a9ec4fa7a9") && !x.loan && !Object.values(p.equipment).includes(x.uid) && x.loaded === 0); }
function executeTrade(s, cmd) { const tx = typeof cmd.transactionId === 'string' ? cmd.transactionId : 'trade-' + ++s.serial; if (s.recentTrades?.includes(tx))
    return; const fail = (message) => { s.tradeResult = { id: tx, ok: false, message: english("phrase.d55b4498b4697b", { p0: message }) }; log(s, s.tradeResult.message); }; const qty = cmd.qty ?? 1, i = itemById[cmd.id], t = selectedTrader(s); if (!i || !Number.isInteger(qty) || qty < 1 || qty > 30 || !Number.isFinite(s.cash))
    return fail(english("phrase.89669717b932b0")); if (!t || !traderStatus(s, t).accessible)
    return fail(english("phrase.fd170acc1a11f0")); if (i.rarity >= 4 && (s.trust?.[t.npc] || 0) < 3 && !s.quests.specialist && !(t.specialty === 'firearms' && i.rarity <= 4))
    return fail(english("phrase.9c8d3b1751521e")); const inv = stock(s), record = s.merchant[s.location + ':' + t.source + ':' + t.id], cost = price(s, i.id, cmd.type === 'sell') * qty; if (!record || (!Number.isFinite(record.cash) || record.cash < 0) || !Number.isFinite(cost) || cost <= 0)
    return fail(english("phrase.b6f11014cd03e5")); if (cmd.type === 'buy') {
    if ((inv[i.id] || 0) < qty)
        return fail(english("phrase.02a5dd042c136f", { p0: qty, p1: (inv[i.id] || 0) }));
    if (s.debug && s.cash < cost) {
        log(s, english("phrase.eb29da29f7b148", { p0: (cost - s.cash) }));
        s.cash = cost;
    }
    if (s.cash < cost)
        return fail(english("phrase.265718c9d6c0d8", { p0: cost, p1: s.cash }));
    if (!s.debug && weight(person(s)) + i.weight * qty > capacity(person(s)))
        return fail(english("phrase.4998aaac051301"));
    if (i.category === english("phrase.a62394ba4acc97")) {
        if (qty !== 1)
            return fail(english("phrase.f5cb2289a62415"));
        vehicleDefaults(s);
        const condition = 45 + ((record.day + String(t.id).length * 7) % 31), fuel = Math.min(i.vehicleSpec.fuelCapacity, 4 + (record.day % 7));
        if (!ownVehicle(s, i.id, english("phrase.08a4bc1f64f098", { p0: tx }), condition, fuel))
            return fail(english("phrase.982f8d3dd339ed"));
    }
    else if (!add(s, i.id, qty))
        return fail(english("phrase.b8a7cb366c0c13"));
    s.cash -= cost;
    record.cash += cost;
    inv[i.id] -= qty;
}
else {
    const rows = tradableStacks(s).filter(x => x.id === i.id && (!cmd.uid || x.uid === cmd.uid));
    if (rows.reduce((n, x) => n + x.qty, 0) < qty)
        return fail(english("phrase.5490a384d52844"));
    if (s.debug && record.cash < cost) {
        log(s, english("phrase.7bc777b26fce50"));
        record.cash = cost;
    }
    if (record.cash < cost)
        return fail(english("phrase.602fe64cf9bc70", { p0: record.cash, p1: cost }));
    if ((inv[i.id] || 0) + qty > 999)
        return fail(english("phrase.05f557d188fe29"));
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
} s.recentTrades = [...(s.recentTrades || []), tx].slice(-128); advance(s, 5); s.tradeResult = { id: tx, ok: true, message: english("phrase.ac7d5bcad2c4cc", { p0: (cmd.type === 'buy' ? 'purchased ' : 'sold '), p1: qty, p2: i.name, p3: cost }) }; log(s, s.tradeResult.message); }
function executeBarter(s, cmd) { const tx = typeof cmd.transactionId === 'string' ? cmd.transactionId : 'barter-' + ++s.serial; if (s.recentTrades?.includes(tx))
    return; const fail = (m) => { s.tradeResult = { id: tx, ok: false, message: english("phrase.d55b4498b4697b", { p0: m }) }; log(s, s.tradeResult.message); }; const t = selectedTrader(s), give = itemById[cmd.give], get = itemById[cmd.get], qty = cmd.qty ?? 1; if (!t || !traderStatus(s, t).accessible)
    return fail(english("phrase.4556671c859161")); if (!give || !get || give.price <= 0 || give.id === get.id || !Number.isInteger(qty) || qty < 1 || qty > 30)
    return fail(english("phrase.1cda0d6a562afc")); if (get.rarity >= 4 && (s.trust?.[t.npc] || 0) < 3 && !s.quests.specialist && !(t.specialty === 'firearms' && get.rarity <= 4))
    return fail(english("phrase.9c8d3b1751521e")); if (get.category === english("phrase.a62394ba4acc97"))
    return fail(english("phrase.770279e148559e")); const inv = stock(s), needed = Math.ceil(price(s, get.id) * qty / price(s, give.id, true)), rows = tradableStacks(s).filter(x => x.id === give.id); if ((inv[get.id] || 0) < qty)
    return fail(english("phrase.f5fb586dc6635c")); if (rows.reduce((n, x) => n + x.qty, 0) < needed)
    return fail(english("phrase.e025f1e4fef91d", { p0: needed, p1: give.name })); if (!s.debug && weight(person(s)) - give.weight * needed + get.weight * qty > capacity(person(s)))
    return fail(english("phrase.c5ad2afbc6b26d")); if ((inv[give.id] || 0) + needed > 999)
    return fail(english("phrase.05f557d188fe29")); let remaining = needed; for (const x of rows) {
    const n = Math.min(x.qty, remaining);
    x.qty -= n;
    remaining -= n;
    if (!remaining)
        break;
} person(s).inventory = person(s).inventory.filter(x => x.qty > 0); add(s, get.id, qty); inv[get.id] -= qty; inv[give.id] = (inv[give.id] || 0) + needed; s.recentTrades = [...(s.recentTrades || []), tx].slice(-128); advance(s, 10); s.tradeResult = { id: tx, ok: true, message: english("phrase.446eb0ca349869", { p0: needed, p1: give.name, p2: qty, p3: get.name }) }; log(s, s.tradeResult.message); }
