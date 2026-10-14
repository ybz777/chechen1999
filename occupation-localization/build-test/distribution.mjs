import { english } from './messages.mjs';
import { items, itemById, locationById } from './data.mjs';
export const isHistorical = (i) => !!i.acquisitionProfile;
const rural = (a) => ['forest', 'village', 'mountain', 'plain'].includes(locationById[a.city]?.terrain);
const collectionCity = (city) => ['grozny', 'gudermes', 'argun', 'nazran'].includes(city);
const specialistCity = (city) => ['grozny', 'gudermes', 'argun', 'cache'].includes(city);
// Per-generation probabilities. A draw returns at most one exceptional item;
// ordinary minimum stock filling never guarantees a historical weapon.
export function historicalChance(i, a) {
    if (!isHistorical(i) || i.year > a.year || i.lootEligible === false)
        return 0;
    const p = i.acquisitionProfile;
    if (p === 'historical-unverified')
        return 0;
    if (p === 'western') {
        // Exact-model conflict presence is unverified: no faction issue, patrol, cache or ordinary loot.
        if (a.context !== 'merchant')
            return 0;
        const privateSource = a.hidden && a.specialty === 'rare' && ['grozny', 'gudermes', 'argun', 'cache'].includes(a.city) && a.source !== 'ichkeria';
        // Post-2000 urban dealer appearance is an exceptional provenance assumption, not standard issue.
        const dealer = a.year >= 2000 && a.specialty === 'firearms' && a.source === 'federal' && ['grozny', 'gudermes'].includes(a.city);
        return privateSource ? (i.category === english("phrase.f5ba1f5823a375") ? .012 : .00022) : dealer ? (i.category === english("phrase.f5ba1f5823a375") ? .0008 : .000008) : 0;
    }
    if (p === 'civilian-communications' || p === 'professional-communications') {
        const urban = ['grozny', 'gudermes', 'argun', 'shali', 'nazran', 'slep', 'tolstoy'].includes(a.city);
        if (a.context === 'merchant') {
            if (p === 'civilian-communications' && urban && ['general', 'tools', 'valuables', 'rare'].includes(a.specialty || ''))
                return i.id === 'nokia-5110' ? .32 : .14;
            if (p === 'professional-communications' && ['surplus', 'rare', 'tools'].includes(a.specialty || '') && (urban || a.hidden && a.city === 'cache'))
                return .28;
        }
        const relevant = /workshop|repair|market|house|shop|store|office|depot|cache/i.test(a.site || '');
        if (['search', 'cache'].includes(a.context) && relevant && (urban || a.city === 'cache'))
            return p === 'professional-communications' ? .018 : i.id === 'nokia-5110' ? .025 : .01;
        return 0;
    }
    if (p === 'tank-crew-headwear' || p === 'steel-specialist-headwear') {
        if (a.context === 'merchant' && ((a.specialty === 'rare' && a.hidden && a.source !== 'ichkeria') || a.specialty === 'surplus' && a.source === 'federal' && ['grozny', 'gudermes', 'tolstoy'].includes(a.city)))
            return p === 'tank-crew-headwear' ? .12 : .018;
        if (a.context === 'cache' && a.security && /armory|depot|crew|military/i.test(a.site || ''))
            return p === 'tank-crew-headwear' ? .018 : .002;
        return 0;
    }
    const merchant = a.context === 'merchant', security = a.security && ['federal', 'specialist'].includes(a.source);
    const privateDealer = merchant && a.hidden && a.specialty === 'rare';
    let chance = 0;
    if (merchant) {
        if (privateDealer) {
            if (p === 'legacy')
                chance = .025;
            if (p === 'local' && ['grozny', 'argun', 'vedeno', 'cache'].includes(a.city))
                chance = .035;
            if (p === 'collection' && collectionCity(a.city) && a.source !== 'ichkeria')
                chance = .008;
            if (p === 'foreign' && collectionCity(a.city) && a.source !== 'ichkeria')
                chance = .012;
            if (p === 'police' && specialistCity(a.city) && a.source !== 'ichkeria')
                chance = i.id === 'klin' ? .006 : .012;
            if (p === 'restricted' && specialistCity(a.city) && a.source !== 'ichkeria')
                chance = i.id === 'ots14' ? .0015 : .004;
            if (p === 'security' && ['grozny', 'gudermes', 'cache'].includes(a.city) && a.source !== 'ichkeria')
                chance = i.id === 'sr1' ? .0007 : .0005;
        }
        else if (a.roaming && a.merchantId === 'city-cargo' && p === 'legacy' && ['gudermes', 'argun', 'tolstoy'].includes(a.city))
            chance = i.id === 'sks' ? .006 : i.id === 'tt33' ? .002 : i.id === 'ppsh41' ? .0005 : .0008;
        else if (p === 'police' && a.specialty === 'firearms' && a.source === 'federal' && ['grozny', 'gudermes'].includes(a.city))
            chance = i.id === 'klin' ? .002 : .008;
    }
    else if (a.context === 'primary' || a.context === 'sidearm') {
        if (a.context === 'primary' && i.slot !== 'primary' || a.context === 'sidearm' && i.slot !== 'sidearm')
            return 0;
        if (a.source === 'ichkeria' && a.militia) {
            if (p === 'local')
                chance = .018;
            if (p === 'legacy')
                chance = i.id === 'sks' ? .008 : i.id === 'ppsh41' ? .002 : i.id === 'tt33' ? .045 : i.id === 'nagant1895' ? .003 : 0;
        }
        if (security) {
            if (p === 'police')
                chance = i.id === 'klin' ? .004 : .014;
            if (p === 'restricted')
                chance = i.id === 'ots14' ? .001 : .006;
            if (p === 'security')
                chance = i.id === 'sr1' ? .002 : .0008;
        }
    }
    else if (a.context === 'cargo') {
        if (a.source === 'ichkeria' && p === 'local')
            chance = .008;
        if (a.source === 'ichkeria' && p === 'legacy')
            chance = .004;
        if (security && p === 'police')
            chance = .006;
        if (security && p === 'restricted')
            chance = i.id === 'ots14' ? .0008 : .002;
        if (security && p === 'security')
            chance = .0004;
    }
    else if (a.context === 'reward') {
        if (!a.rareContact)
            return 0;
        if (a.source === 'ichkeria' && p === 'local')
            chance = .012;
        if (a.source === 'ichkeria' && p === 'legacy')
            chance = .006;
        if (security && p === 'police')
            chance = .008;
        if (security && p === 'restricted')
            chance = i.id === 'ots14' ? .0008 : .003;
        if (security && p === 'security')
            chance = .0005;
    }
    else {
        const site = a.site || '', oldStore = /house|farm|barn|shed|storehouse|cellar|armory|cache|cupboard|tower|abandoned|collection/i.test(site);
        if (p === 'legacy' && oldStore && (rural(a) || a.context === 'cache'))
            chance = .009;
        if (p === 'local' && ['grozny', 'argun', 'vedeno', 'shatoy', 'cache'].includes(a.city) && oldStore)
            chance = .012;
        if (p === 'collection' && a.context === 'cache' && collectionCity(a.city) && /collection|private/i.test(site))
            chance = .004;
        if (security && a.context === 'cache' && specialistCity(a.city)) {
            if (p === 'police')
                chance = .004;
            if (p === 'restricted')
                chance = i.id === 'ots14' ? .0004 : .0015;
            if (p === 'security')
                chance = .0002;
        }
    }
    // Ammunition is an independent inventory item, never attached or granted
    // with an empty weapon. A matching merchant may offer it separately.
    if (i.category === english("phrase.f5ba1f5823a375"))
        chance *= merchant ? 3 : 2;
    return chance;
}
export function drawHistorical(a, roll, category = english("phrase.1710782c5d15b9")) {
    const pool = items.filter(i => i.category === category).map(i => ({ i, p: historicalChance(i, a) })).filter(x => x.p > 0);
    const total = pool.reduce((n, x) => n + x.p, 0);
    if (!total)
        return;
    // Weight normalization is defensive; individual rates are designed below 1.
    const scale = total > 1 ? 1 / total : 1;
    let n = roll();
    for (const x of pool) {
        n -= x.p * scale;
        if (n < 0)
            return x.i;
    }
}
export function acquisitionFor(s, context, source, extra = {}) {
    return { context, source, city: s.location, site: s.site, year: new Date(s.time * 60000).getUTCFullYear(), ...extra };
}
export function validateHistoricalStock(stock, a) {
    for (const id of Object.keys(stock)) {
        const i = itemById[id];
        if (i && isHistorical(i) && historicalChance(i, a) === 0)
            delete stock[id];
    }
    return stock;
}
