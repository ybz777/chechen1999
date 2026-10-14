import { english } from './messages.mjs';
import { playerPortraits } from './characters.mjs';
import { isHistorical, drawHistorical, acquisitionFor } from './distribution.mjs';
import { items, itemById, npcs } from './data.mjs';
import * as core from './engine.mjs';
const names = { federal: [english("phrase.3fa814b227dfa8"), english("phrase.3f2db9a5d690c3"), english("phrase.2d6fc8326da623"), english("phrase.f82578ee7624ea"), english("phrase.493c93bece75a3"), english("phrase.aee2ee18efdac5"), english("phrase.bd2e86ce81ae00"), english("phrase.087dc7896b9791")], ichkeria: [english("phrase.5458e81536981a"), english("phrase.90a9b7f3f645aa"), english("phrase.a587b5263c95d4"), english("phrase.14ae40b75abaa8"), english("phrase.0c7f7589a57b92"), english("phrase.311aaae3685881"), english("phrase.741d72fb2ec0ec"), english("phrase.c0a92fa2173ce2")], local: [english("phrase.a5ec03d3e184f6"), english("phrase.d7970b80f626b2"), english("phrase.e8e956ff7c3143"), english("phrase.043d721fb51c99"), english("phrase.b8c0adbd341eb5"), english("phrase.f099f95fdd306d"), english("phrase.af04102c4a44bb"), english("phrase.07ccc7e845f137")], civilian: [english("phrase.b805b99eb38107"), english("phrase.de5214a00e45eb"), english("phrase.3af7596fe853da"), english("phrase.9005f31e4d12a8"), english("phrase.8d2da916bf134c"), english("phrase.675fc69c860d25"), english("phrase.a49c1ae575a0cd"), english("phrase.5c9ebdaf3ca35b")] };
export function randomIdentity(s, f) { return names[f][Math.floor(core.random(s) * names[f].length)] + ' ' + (10 + Math.floor(core.random(s) * 90)); }
export function factionPortrait(f) { return npcs.find(n => n.id === (f === 'federal' ? 'lev' : f === 'ichkeria' ? 'umar' : f === 'local' ? 'malik' : 'boris')).image; }
function draw(s, choices) { const pool = choices.filter(id => itemById[id] && itemById[id].year <= core.year(s)); return pool[Math.floor(core.random(s) * pool.length)] || 'akm'; }
export function primaryFor(s, t) {
    const special = /special|recon|scout|assault|sniper|security/i.test(t.equipment + ' ' + t.description);
    const faction = t.faction === 'local' ? 'federal' : t.faction;
    const security = /security|special|police|OMON|SOBR/i.test(t.equipment + ' ' + t.description) && t.faction === 'federal';
    const historical = drawHistorical(acquisitionFor(s, 'primary', t.faction, { security, militia: t.faction === 'ichkeria' }), () => core.random(s));
    if (historical)
        return historical.id;
    if (/sniper|marksman|precision/i.test(t.equipment + ' ' + t.description) && itemById.svd.year <= core.year(s) && core.random(s) < .7)
        return 'svd';
    if (core.random(s) < (special ? .14 : .035)) {
        const rare = items.filter(i => !isHistorical(i) && i.slot === 'primary' && i.category === english("phrase.1710782c5d15b9") && i.rarity >= 4 && i.rarity <= 5 && i.lootEligible !== false && i.year <= core.year(s) && i.sources.includes(faction));
        if (rare.length)
            return rare[Math.floor(core.random(s) * rare.length)].id;
    }
    if (/machine gun/i.test(t.equipment) && core.random(s) < .16)
        return draw(s, ['rpk74', 'pkm']);
    return draw(s, t.faction === 'ichkeria' ? ['akm', 'akm', 'akm', 'akm', 'akm', 'akm', 'akms', 'ak74', 'ak74', 'aks74u'] : t.platform === 'armored' ? ['aks74u', 'aks74u', 'ak74', 'akm'] : ['ak74', 'ak74', 'ak74', 'ak74', 'ak74', 'ak74', 'ak74m', 'aks74', 'aks74u', 'akm', 'akm', 'akm']);
}
// A single flat manifest owns the gear. Personnel reference UIDs in that manifest.
export function personnelManifest(s, t, people, loan) {
    const all = [];
    const add = (p, id, qty = 1, loaded = 0) => {
        const i = itemById[id];
        if (!i || i.year > core.year(s))
            return;
        const equipment = !!i.slot;
        for (let n = 0; n < (equipment ? qty : 1); n++) {
            const x = { uid: 'personnel-' + ++s.serial, id, qty: equipment ? 1 : qty, condition: 55 + Math.floor(core.random(s) * 41), loaded, ...(loan ? { loan } : {}) };
            all.push(x);
            p.gearUids.push(x.uid);
        }
    };
    people.forEach((p, n) => {
        p.name ||= randomIdentity(s, t.faction);
        p.role ||= n === 0 && people.length > 3 ? english("phrase.e0b6c242c88773") : /medical/i.test(t.description) ? english("phrase.044f7f1e76e1ed") : t.platform === 'armored' ? english("phrase.5726e4351fe659") : english("phrase.43f3059fa70821");
        p.gearUids = [];
        const primary = primaryFor(s, t), gun = itemById[primary], rounds = Math.max(1, Math.floor((gun.feed || 10) * (.4 + core.random(s) * .6)));
        add(p, primary, 1, rounds);
        if (gun.ammo) {
            add(p, gun.ammo, 20 + Math.floor(core.random(s) * 41));
        }
        if (core.random(s) < (p.role === english("phrase.e0b6c242c88773") ? .6 : .22)) {
            const pistol = drawHistorical(acquisitionFor(s, 'sidearm', t.faction, { security: /security|special|police|OMON|SOBR/i.test(t.equipment + ' ' + t.description) && t.faction === 'federal', militia: t.faction === 'ichkeria' }), () => core.random(s))?.id || draw(s, ['pm', 'pm', 'pm', 'pm', 'pm', 'pm', 'aps', ...(core.year(s) >= 2003 ? ['mp443', 'gsh18'] : [])]);
            add(p, pistol, 1, Math.floor(core.magazineSize(pistol) * core.random(s)));
            add(p, itemById[pistol].ammo, 8 + Math.floor(core.random(s) * 13));
        }
        add(p, draw(s, t.faction === 'ichkeria' ? ['afghanka', 'flora', 'coat'] : ['flora', 'afghanka']));
        add(p, 'boots');
        add(p, 'bag');
        if (loan || core.random(s) < (t.faction === 'ichkeria' ? .45 : .8))
            add(p, 'ssh68');
        if (loan || core.random(s) < (t.faction === 'ichkeria' ? .3 : .7))
            add(p, draw(s, ['6b5', ...(core.year(s) >= 2003 ? ['6b23'] : [])]));
        if (core.random(s) < .65)
            add(p, 'knife');
        if (core.random(s) < .5)
            add(p, 'rgd5', 1 + Math.floor(core.random(s) * 2));
        add(p, draw(s, ['ration', 'tin', 'bread', 'hardtack']), 1 + Math.floor(core.random(s) * 2));
        if (core.random(s) < .85)
            add(p, 'water', 1 + Math.floor(core.random(s) * 2));
        if (core.random(s) < .7)
            add(p, 'bandage', 1 + Math.floor(core.random(s) * 3));
        if (p.role === english("phrase.044f7f1e76e1ed") || core.random(s) < .12)
            add(p, 'medkit');
        if (core.random(s) < .55)
            add(p, 'papers');
        if (core.random(s) < .18)
            add(p, draw(s, ['torch', 'radio', 'compass']));
        if (/bedroll|ration sacks/i.test(t.description) && core.random(s) < .6)
            add(p, 'blanket');
        p.cash = core.random(s) < .75 ? Math.floor((p.role === english("phrase.e0b6c242c88773") ? 70 : 5) + core.random(s) * (p.role === english("phrase.e0b6c242c88773") ? 550 : 210)) : 0;
    });
    return all;
}
function teammatePortrait(s, f) { const ids = f === 'civilian' ? playerPortraits.map(p => p.id) : [1, 2, 6, 8, 10, 11, 14, 18, 19, 20].map(n => 'player-' + String(n).padStart(2, '0')); const choices = playerPortraits.filter(p => ids.includes(p.id) && !s.party.some(person => person.image === p.image)); const pool = choices.length ? choices : playerPortraits; return pool[Math.floor(core.random(s) * pool.length)].image; }
export function makeTeammate(s, enemy, faction, gear, temporary) {
    const p = { id: (temporary ? 'mission-soldier-' : 'recruit-') + ++s.serial, name: enemy.name || randomIdentity(s, faction), image: teammatePortrait(s, faction), role: enemy.role || english("phrase.a439863df1f8e5"), faction, health: Math.max(35, Math.round(enemy.health / 55 * 100)), morale: temporary ? 75 : 50, hunger: 80, thirst: 85, energy: 80, skills: { combat: 3 + Math.floor(core.random(s) * 3), medical: enemy.role === english("phrase.044f7f1e76e1ed") ? 5 : 1 + Math.floor(core.random(s) * 2), scouting: 2 + Math.floor(core.random(s) * 3), survival: 3, negotiation: 2, social: 2 }, stance: 'support', personalCash: enemy.cash || 0, inventory: [], equipment: {}, ...(temporary ? { temporary } : {}) };
    for (const x of gear) {
        const slot = itemById[x.id].slot;
        if (slot && !p.equipment[slot]) {
            p.inventory.push(x);
            p.equipment[slot] = x.uid;
        }
        else if (temporary)
            p.inventory.push(x);
        else
            s.party[0].inventory.push(x);
    }
    p.activeWeaponSlot = p.equipment.primary ? 'primary' : 'sidearm';
    return p;
}
export function civilianTeammate(s, id) {
    const npc = npcs.find(n => n.id === id), p = { id: npc?.id || 'recruit-' + ++s.serial, name: npc?.name || randomIdentity(s, 'civilian'), image: npc?.image || teammatePortrait(s, 'civilian'), role: npc?.role || (/clinic/i.test(s.site) ? english("phrase.25877b98fccba1") : /workshop|garage/i.test(s.site) ? english("phrase.57d04c6969ddd7") : /village|farm/i.test(s.site) ? english("phrase.2564353b784e0a") : english("phrase.a439863df1f8e5")), faction: npc?.faction || 'civilian', health: 80, morale: 55, hunger: 75, thirst: 80, energy: 75, skills: { combat: 1 + Math.floor(core.random(s) * 3), medical: /medic|clinician|doctor/i.test(npc?.role || s.site) ? 5 : 2, scouting: 2 + Math.floor(core.random(s) * 3), survival: 3, negotiation: 2, social: 3 }, stance: 'support', inventory: [], equipment: {} };
    for (const id of ['bag', 'coat', 'knife', 'boots']) {
        const x = { uid: 'recruit-kit-' + ++s.serial, id, qty: 1, condition: 60 + Math.floor(core.random(s) * 31), loaded: 0 };
        p.inventory.push(x);
        p.equipment[itemById[id].slot] = x.uid;
    }
    return p;
}
