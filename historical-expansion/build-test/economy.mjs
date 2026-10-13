import { items, itemById, locations, locationById } from './data.mjs';
import { isHistorical, drawHistorical, acquisitionFor } from './distribution.mjs';
const specialties = {
    provisions: { categories: ['Food', 'Water', 'Supplies'], source: 'civilian', hours: [7, 19], price: 1, refresh: 12 },
    medical: { categories: ['Medical'], source: 'medical', hours: [8, 20], price: 1.12, refresh: 24 },
    general: { categories: ['Weapon', 'Ammunition', 'Food', 'Water', 'Supplies', 'Valuables', 'Documents', 'Clothing', 'Tools', 'Materials', 'Communications', 'Backpack', 'Melee'], source: 'civilian', hours: [8, 18], price: 1.04, refresh: 18 },
    clothing: { categories: ['Clothing', 'Protection', 'Backpack'], source: 'civilian', hours: [9, 17], price: 1.05, refresh: 24 },
    surplus: { categories: ['Clothing', 'Protection', 'Ammunition', 'Magazine', 'Supplies', 'Backpack'], source: 'federal', hours: [8, 17], price: 1.14, refresh: 24 },
    firearms: { categories: ['Weapon', 'Ammunition', 'Magazine', 'Optics'], source: 'federal', hours: [10, 18], price: 1.2, refresh: 24 },
    tools: { categories: ['Tools', 'Fuel', 'Materials', 'Supplies', 'Communications'], source: 'mechanic', hours: [8, 18], price: 1.08, refresh: 12 },
    valuables: { categories: ['Valuables', 'Documents', 'Supplies', 'Communications'], source: 'civilian', hours: [10, 16], price: 1.25, refresh: 24 },
    rare: { categories: ['Weapon', 'Launcher', 'Mortar', 'Mine', 'Protection', 'Optics', 'Ammunition', 'Magazine', 'Backpack', 'Tools', 'Communications'], source: 'specialist', hours: [20, 2], price: 1.42, refresh: 36 }
};
export const cityScale = (id) => id === 'grozny' || id === 'nazran' ? 4 : ['gudermes', 'argun', 'shali', 'urus'].includes(id) ? 3 : ['slep', 'achkhoy', 'kurchaloy', 'tolstoy', 'chervlennaya', 'shelkovskaya'].includes(id) ? 2 : 1;
export const traderBudget = (specialty) => specialty === 'rare' ? 16000 : specialty === 'firearms' ? 9000 : specialty === 'surplus' ? 5500 : specialty === 'medical' ? 3500 : 1800;
const names = { provisions: 'Provisions stall', medical: 'Clinic dispensary', general: 'Household counter', clothing: 'Clothing seller', surplus: 'Surplus depot', firearms: 'Licensed arms contact', tools: 'Repair workshop', valuables: 'Barter desk', rare: 'Private equipment contact' };
const make = (city, specialty, n, type = 'static') => { const c = specialties[specialty], id = city + '-' + specialty; return { id, name: locationById[city].name + ' · ' + names[specialty], description: 'A fictional local ' + names[specialty].toLowerCase() + '. Connections and shortages determine the stock.', city, site: specialty === 'medical' ? 'Local clinic' : specialty === 'tools' ? 'Repair yard' : specialty === 'rare' ? 'Private courtyard' : 'Market district', type, specialty, hours: c.hours, refreshHours: c.refresh, price: c.price, source: c.source, npc: id, hidden: type === 'hidden', year: 1999, minimumRep: specialty === 'firearms' ? -5 : -30, minimumTrust: type === 'hidden' ? 2 : 0, image: '/art/' + (specialty === 'tools' ? 'facility-5' : specialty === 'medical' ? 'facility-3' : specialty === 'rare' ? 'facility-9' : 'environment-8') + '.png' }; };
export const traders = locations.flatMap(l => { const scale = cityScale(l.id), specs = l.id === 'cache' ? [] : scale === 4 ? ['provisions', 'medical', 'general', 'clothing', 'tools', 'valuables'] : scale === 3 ? ['provisions', 'medical', 'tools', 'clothing'] : scale === 2 ? ['provisions', 'general'] : ['general']; if (!['slep', 'nazran', 'cache'].includes(l.id) && scale >= 3)
    specs.push('surplus', 'firearms'); return specs.map((sp, n) => make(l.id, sp, n)); });
for (const l of locations) {
    for (const [sp, pattern] of [['medical', /clinic|hospital|medical/i], ['tools', /workshop|repair|garage/i]])
        if (l.sites.some(site => pattern.test(site)) && !traders.some(t => t.city === l.id && t.specialty === sp))
            traders.push(make(l.id, sp, 0));
}
for (const t of traders)
    if (t.source === 'federal' && ['firearms', 'surplus'].includes(t.specialty) && !['grozny', 'tolstoy', 'chervlennaya', 'shelkovskaya', 'gudermes'].includes(t.city))
        t.year = 2000;
for (const t of traders)
    if (['argun-provisions', 'gudermes-provisions'].includes(t.id)) {
        t.name = 'Madina · ' + locationById[t.city].name + ' provisions';
        t.npc = 'madina';
        t.description = 'Madina and her household run a local provisions counter. Earlier trust with Madina remains recognized.';
    }
for (const city of ['grozny', 'gudermes', 'shali', 'argun', 'vedeno', 'cache']) {
    const t = make(city, 'rare', 0, 'hidden');
    t.source = city === 'vedeno' ? 'ichkeria' : 'specialist';
    if (city === 'cache') {
        t.id = 'kheda';
        t.npc = 'kheda';
        t.name = 'Kheda · private specialist';
        t.minimumTrust = 0;
    }
    traders.push(t);
}
export const roamingTraders = [
    { ...make('shali', 'tools', 0, 'roaming'), id: 'boris-roaming', npc: 'boris', name: 'Boris · traveling parts seller', description: 'Boris has stopped with a UAZ full of repair parts. This visit lasts only while he remains in town.', route: ['shali', 'argun', 'gudermes'], image: '/art/trader-boris.png', hours: [7, 19], minimumTrust: 0 },
    { ...make('grozny', 'provisions', 0, 'roaming'), id: 'roaming-provisions', npc: 'roaming-provisions', name: 'Zaira · traveling food seller', description: 'A small cart carries bread, preserves and drinking water between nearby markets.', route: ['grozny', 'argun', 'urus', 'shali'], image: '/art/trader-zaira.png', hours: [6, 18] },
    { ...make('nazran', 'clothing', 0, 'roaming'), id: 'roaming-clothing', npc: 'roaming-clothing', name: 'Suleiman · clothing and barter', description: 'Suleiman visits relief settlements with warm used clothing and ordinary household goods.', route: ['nazran', 'slep', 'achkhoy', 'kurchaloy'], image: '/art/trader-musa.png', hours: [8, 20] }
];
roamingTraders.push(...[['city-food', 'Traveling food cart', 'provisions', 'civilian', ['tolstoy', 'shelkovskaya', 'chervlennaya', 'kurchaloy'], 'food-seller'], ['city-medical', 'Traveling medical supplier', 'medical', 'medical', ['grozny', 'gudermes', 'tolstoy', 'nazran'], 'medical-seller'], ['city-clothing', 'Secondhand clothing seller', 'clothing', 'civilian', ['nazran', 'slep', 'achkhoy', 'kurchaloy', 'tolstoy'], 'clothing-seller'], ['city-surplus', 'Northern surplus intermediary', 'surplus', 'federal', ['tolstoy', 'chervlennaya', 'gudermes'], 'surplus-seller'], ['city-cargo', 'Passing cargo merchant', 'general', 'civilian', ['gudermes', 'argun', 'tolstoy'], 'cargo-seller']].map(([id, name, specialty, source, route, image]) => ({ ...make(route[0], specialty, 0, 'roaming'), id: id, npc: id, name: name, source: source, route: route, image: '/art/city-' + image + '.png', hours: [8, 18], description: 'A temporary local trading visit. Actual stock and cash remain tied to this seller.', minimumRep: source === 'federal' ? 2 : -30 })));
export const traderById = Object.fromEntries([...traders, ...roamingTraders].map(t => [t.id, t]));
export function isOpen(time, hours) { const h = ((time % 1440) + 1440) % 1440 / 60; return hours[0] < hours[1] ? h >= hours[0] && h < hours[1] : h >= hours[0] || h < hours[1]; }
export function nextOpening(time, hours) { if (isOpen(time, hours))
    return time; const day = Math.floor(time / 1440) * 1440, opening = day + hours[0] * 60; return opening > time ? opening : opening + 1440; }
export const clock = (h) => String(h).padStart(2, '0') + ':00';
export function traderStatus(s, t) { const open = isOpen(s.time, t.hours), trust = s.trust?.[t.npc] || 0, rep = s.rep[t.source === 'ichkeria' ? 'ichkeria' : t.source === 'federal' ? 'federal' : 'civilian']; const restrictions = t.year > new Date(s.time * 60000).getUTCFullYear() ? 'Unavailable in this campaign year' : rep < t.minimumRep ? 'Relationship too poor for service' : trust < t.minimumTrust && !s.quests.specialist ? 'Requires contact trust ' + t.minimumTrust : ''; const next = nextOpening(s.time, t.hours), tomorrow = Math.floor(next / 1440) > Math.floor(s.time / 1440); return { open, accessible: open && !restrictions, restrictions, message: restrictions || (open ? 'Open' : 'Closed — Opens ' + (tomorrow ? 'tomorrow at ' : 'at ') + clock(t.hours[0])), hours: clock(t.hours[0]) + '–' + clock(t.hours[1]), next }; }
export function knownTraders(s) { const known = traders.filter(t => t.city === s.location && (t.type === 'static' || (s.discoveredMerchants || []).includes(t.id))); const visit = s.roamingVisit; if (visit?.accepted && visit.city === s.location && visit.expires > s.time) {
    const t = traderById[visit.id];
    if (t)
        known.push({ ...t, city: s.location });
} return known; }
function fallback(s) { const c = s; return knownTraders(c).find(t => t.id === c.merchantId) || knownTraders(c).find(t => t.type === 'static' && t.specialty === (/clinic|hospital/i.test(s.site) ? 'medical' : /garage|repair|workshop/i.test(s.site) ? 'tools' : 'provisions')) || knownTraders(c).find(t => t.type === 'static'); }
export const selectedTrader = (s) => knownTraders(s).find(t => t.id === s.merchantId) || (!s.merchantId || s.merchantId === 'local' ? fallback(s) : undefined);
export const economySource = (s) => selectedTrader(s)?.source || (/clinic|hospital/i.test(s.site) ? 'medical' : /garage|repair|workshop/i.test(s.site) ? 'mechanic' : locationById[s.location].source);
export const economyAccessible = (s) => { const t = selectedTrader(s); return !!t && traderStatus(s, t).accessible; };
// Stock RNG is deterministic by trader/restock interval. Reading the UI never advances campaign RNG.
function rng(seed) { return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
function hash(text) { let n = 2166136261; for (const c of text)
    n = Math.imul(n ^ c.charCodeAt(0), 16777619); return n >>> 0; }
export function stockWeight(rarity) { return rarity <= 2 ? 1 : rarity === 3 ? .72 : rarity === 4 ? .3 : rarity === 5 ? .085 : .018; }
export function stockProfile(t) { const tier = t.type === 'hidden' ? 3 : t.type === 'roaming' ? (t.id === 'city-cargo' || t.specialty === 'tools' ? 1 : 0) : Math.max(0, cityScale(t.city) - 1); return { tier, minKinds: [3, 6, 12, 18][tier], maxKinds: [6, 12, 24, 36][tier], commonMin: [2, 4, 7, 10][tier], commonRange: [3, 5, 8, 11][tier], ammoMin: [10, 30, 50, 80][tier], ammoRange: [16, 31, 61, 101][tier] }; }
export function economyStock(s) {
    const t = selectedTrader(s);
    if (!t || !traderStatus(s, t).accessible)
        return {};
    const key = s.location + ':' + t.source + ':' + t.id, cycle = Math.floor(s.time / (t.refreshHours * 60)), existing = s.merchant[key], current = existing && s.time < (existing.refreshAt ?? (existing.day + 3) * 1440);
    if (current) {
        existing.cash ??= traderBudget(t.specialty);
        existing.stockVersion = 3;
        return existing.stock;
    }
    const roll = rng(hash(t.id + ':' + cycle)), spec = specialties[t.specialty], y = new Date(s.time * 60000).getUTCFullYear(), trust = s.trust?.[t.npc] || 0, inv = {}, profile = stockProfile(t);
    const eligible = items.filter(i => !isHistorical(i) && !(t.specialty === 'general' && i.category === 'Weapon' && i.role !== 'shotgun') && i.year <= y && i.price > 0 && spec.categories.includes(i.category) && (i.sources.includes(t.source) || t.source === 'specialist' && i.sources.includes('federal') || t.specialty === 'clothing' && i.category === 'Protection' && (i.armorTier || 0) <= 1 && trust >= 2 && i.sources.includes('federal')) && (i.rarity < 4 || trust >= 3 || s.quests.specialist || t.specialty === 'firearms' && i.rarity <= 4) && !(t.specialty === 'clothing' && i.category === 'Protection' && i.armorTier > 1));
    const staples = { provisions: ['bread', 'water', 'tin'], medical: ['bandage', 'gauze', 'painkiller'], general: ['bread', 'water', 'matches', 'soap'], clothing: ['coat', 'boots', 'gloves'], tools: ['spares', 'fuel', 'rope'], surplus: ['ration', '545', 'boots'], firearms: ['akm', 'ak74', 'pm'] };
    const candidates = eligible.map(i => ({ i, rank: roll(), chosen: roll() < Math.min(1, stockWeight(i.rarity) * (1 + profile.tier * .2)) }));
    const chosen = candidates.filter(x => (staples[t.specialty] || []).includes(x.i.id));
    for (const x of candidates.filter(x => x.chosen).sort((a, b) => a.rank - b.rank))
        if (chosen.length < profile.maxKinds && !chosen.includes(x))
            chosen.push(x);
    for (const x of candidates.filter(x => x.i.rarity <= 3).sort((a, b) => a.rank - b.rank))
        if (chosen.length < Math.min(profile.minKinds, eligible.length) && !chosen.includes(x))
            chosen.push(x);
    for (const { i } of chosen) {
        inv[i.id] = i.category === 'Ammunition' ? profile.ammoMin + Math.floor(roll() * profile.ammoRange) : i.rarity <= 2 ? profile.commonMin + Math.floor(roll() * profile.commonRange) : i.rarity === 3 ? 1 + Math.floor(roll() * Math.max(1, profile.tier)) : 1;
    }
    const acquisition = acquisitionFor(s, 'merchant', t.source, { specialty: t.specialty, hidden: t.type === 'hidden' });
    const historical = drawHistorical(acquisition, roll);
    if (historical && (historical.rarity < 4 || trust >= 3 || s.quests.specialist || t.specialty === 'firearms' && historical.rarity <= 4))
        inv[historical.id] = 1;
    const ammunition = drawHistorical(acquisition, roll, 'Ammunition');
    if (ammunition)
        inv[ammunition.id] = 3 + Math.floor(roll() * 18);
    for (const id of Object.keys(inv)) {
        const i = itemById[id];
        if (i.ammo && i.category !== 'Magazine') {
            inv[i.ammo] ||= i.singleUse ? 1 : Math.min(profile.ammoMin + profile.ammoRange, i.feed || 30);
            const mag = items.find(m => m.magazineFor?.includes(id) && m.year <= y);
            if (mag)
                inv[mag.id] ||= profile.tier >= 2 ? 3 : 1;
        }
    }
    if (current) {
        let kinds = Object.values(existing.stock).filter(n => n > 0).length;
        for (const [id, q] of Object.entries(inv))
            if (!(id in existing.stock) && kinds < profile.maxKinds) {
                existing.stock[id] = q;
                kinds++;
            }
        existing.cash ??= traderBudget(t.specialty);
        existing.stockVersion = 2;
        return existing.stock;
    }
    s.merchant[key] = { day: Math.floor(s.time / 1440), stock: inv, stockVersion: 3, cash: existing?.cash === undefined ? traderBudget(t.specialty) : Math.min(traderBudget(t.specialty) * 4, existing.cash + Math.floor(traderBudget(t.specialty) * .35)), refreshAt: (cycle + 1) * t.refreshHours * 60 };
    return inv;
}
export function priceModifiers(s) { const t = selectedTrader(s), trust = Math.min(8, s.trust?.[t?.npc || s.merchantId] || 0), rep = Math.max(-20, Math.min(25, s.rep[t?.source === 'federal' ? 'federal' : t?.source === 'ichkeria' ? 'ichkeria' : 'civilian'])), negotiation = s.profile?.skills?.negotiation || 0, danger = locationById[s.location].danger * .12; return { specialty: t?.price || 1, trust: -trust * .012, negotiation: -negotiation * .012, reputation: -rep * .008, danger }; }
export function economyPrice(s, id, sell = false) { const m = priceModifiers(s); return Math.max(1, Math.round(itemById[id].price * (sell ? .48 : Math.max(.65, m.specialty + .15 + m.trust + m.negotiation + m.reputation + m.danger)))); }
export function hiddenDiscoveryChance(s) { if (s.debug)
    return 1; const t = selectedTrader(s); return Math.max(.04, Math.min(.78, .06 + (s.profile.skills.negotiation || 1) * .055 + Math.min(8, s.trust[t?.npc || ''] || 0) * .035 + Math.max(0, s.rep.civilian) * .003)); }
export function roamingCandidate(s) { return roamingTraders.find(t => !s.party.some(p => p.id === t.npc) && !s.fallen.includes(t.npc) && t.route?.[Math.floor(s.time / 1440) % t.route.length] === s.location && isOpen(s.time, t.hours) && (!(s.traderCooldowns?.[t.id]) || s.time - s.traderCooldowns[t.id] >= 1440) && !Object.entries(s.roads).some(([edge, c]) => edge.split(':').includes(s.location) && c.until > s.time)); }
export function roamingPool(s) { if (s.activity?.kind === 'wait' || s.target || s.tradeOpen)
    return []; const ctx = /clinic|medical|hospital/i.test(s.site) ? 'medical' : /farm store|market|shop|bakery|depot|barn/i.test(s.site) ? 'commercial' : 'other'; return roamingTraders.filter(t => !s.party.some(p => p.id === t.npc) && !s.fallen.includes(t.npc) && t.route?.includes(s.location) && t.year <= new Date(s.time * 60000).getUTCFullYear() && traderStatus(s, t).accessible && isOpen(s.time, t.hours) && (!s.traderCooldowns[t.id] || s.time - s.traderCooldowns[t.id] >= 1440) && (!t.id.startsWith('city-') ? t.route[Math.floor(s.time / 1440) % t.route.length] === s.location : ctx === 'commercial' || ctx === 'medical' && t.specialty === 'medical') && !Object.entries(s.roads).some(([edge, c]) => edge.split(':').includes(s.location) && c.until > s.time)); }
export function traderAtSite(s) { const specialty = /farm store|bakery|market/i.test(s.site) ? 'provisions' : /clinic|medical|hospital/i.test(s.site) ? 'medical' : /workshop|repair|factory|garage/i.test(s.site) ? 'tools' : null; return specialty ? knownTraders(s).find(t => t.type === 'static' && t.specialty === specialty) : undefined; }
