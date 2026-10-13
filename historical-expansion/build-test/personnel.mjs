import { playerPortraits } from './characters.mjs';
import { isHistorical, drawHistorical, acquisitionFor } from './distribution.mjs';
import { items, itemById, npcs } from './data.mjs';
import * as core from './engine.mjs';
const names = { federal: ['Andrei', 'Mikhail', 'Sergei', 'Viktor', 'Pavel', 'Dmitri', 'Oleg', 'Nikolai'], ichkeria: ['Aslan', 'Isa', 'Beka', 'Said', 'Vakha', 'Idris', 'Magomed', 'Yunus'], local: ['Mansur', 'Arbi', 'Khamzat', 'Salman', 'Ibragim', 'Ramzan', 'Abdul', 'Deni'], civilian: ['Lina', 'Murat', 'Tamara', 'Rashid', 'Zelim', 'Nina', 'Usman', 'Marina'] };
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
        const rare = items.filter(i => !isHistorical(i) && i.slot === 'primary' && i.category === 'Weapon' && i.rarity >= 4 && i.rarity <= 5 && i.lootEligible !== false && i.year <= core.year(s) && i.sources.includes(faction));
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
        const equipment = !!i.slot || i.category === 'Magazine';
        for (let n = 0; n < (equipment ? qty : 1); n++) {
            const x = { uid: 'personnel-' + ++s.serial, id, qty: equipment ? 1 : qty, condition: 55 + Math.floor(core.random(s) * 41), loaded, ...(loan ? { loan } : {}) };
            all.push(x);
            p.gearUids.push(x.uid);
        }
    };
    people.forEach((p, n) => {
        p.name ||= randomIdentity(s, t.faction);
        p.role ||= n === 0 && people.length > 3 ? 'Section leader' : /medical/i.test(t.description) ? 'Field medic' : t.platform === 'armored' ? 'Vehicle crew' : 'Rifleman';
        p.gearUids = [];
        const primary = primaryFor(s, t), gun = itemById[primary], rounds = Math.max(1, Math.floor((gun.feed || 10) * (.4 + core.random(s) * .6)));
        add(p, primary, 1, rounds);
        if (gun.ammo) {
            add(p, gun.ammo, 20 + Math.floor(core.random(s) * 41));
            const mag = items.find(i => i.magazineFor?.includes(primary) && i.year <= core.year(s));
            if (mag)
                add(p, mag.id, 1 + Math.floor(core.random(s) * 2), Math.floor((mag.capacity || 0) * core.random(s)));
        }
        if (core.random(s) < (p.role === 'Section leader' ? .6 : .22)) {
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
        if (p.role === 'Field medic' || core.random(s) < .12)
            add(p, 'medkit');
        if (core.random(s) < .55)
            add(p, 'papers');
        if (core.random(s) < .18)
            add(p, draw(s, ['torch', 'radio', 'compass']));
        if (/bedroll|ration sacks/i.test(t.description) && core.random(s) < .6)
            add(p, 'blanket');
        p.cash = core.random(s) < .75 ? Math.floor((p.role === 'Section leader' ? 70 : 5) + core.random(s) * (p.role === 'Section leader' ? 550 : 210)) : 0;
    });
    return all;
}
function teammatePortrait(s, f) { const ids = f === 'civilian' ? playerPortraits.map(p => p.id) : [1, 2, 6, 8, 10, 11, 14, 18, 19, 20].map(n => 'player-' + String(n).padStart(2, '0')); const choices = playerPortraits.filter(p => ids.includes(p.id) && !s.party.some(person => person.image === p.image)); const pool = choices.length ? choices : playerPortraits; return pool[Math.floor(core.random(s) * pool.length)].image; }
export function makeTeammate(s, enemy, faction, gear, temporary) {
    const p = { id: (temporary ? 'mission-soldier-' : 'recruit-') + ++s.serial, name: enemy.name || randomIdentity(s, faction), image: teammatePortrait(s, faction), role: enemy.role || 'Traveler', faction, health: Math.max(35, Math.round(enemy.health / 55 * 100)), morale: temporary ? 75 : 50, hunger: 80, thirst: 85, energy: 80, skills: { combat: 3 + Math.floor(core.random(s) * 3), medical: enemy.role === 'Field medic' ? 5 : 1 + Math.floor(core.random(s) * 2), scouting: 2 + Math.floor(core.random(s) * 3), survival: 3, negotiation: 2, social: 2 }, stance: 'support', personalCash: enemy.cash || 0, inventory: [], equipment: {}, ...(temporary ? { temporary } : {}) };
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
    const npc = npcs.find(n => n.id === id), p = { id: npc?.id || 'recruit-' + ++s.serial, name: npc?.name || randomIdentity(s, 'civilian'), image: npc?.image || teammatePortrait(s, 'civilian'), role: npc?.role || (/clinic/i.test(s.site) ? 'Medic' : /workshop|garage/i.test(s.site) ? 'Mechanic' : /village|farm/i.test(s.site) ? 'Local guide' : 'Traveler'), faction: npc?.faction || 'civilian', health: 80, morale: 55, hunger: 75, thirst: 80, energy: 75, skills: { combat: 1 + Math.floor(core.random(s) * 3), medical: /medic|clinician|doctor/i.test(npc?.role || s.site) ? 5 : 2, scouting: 2 + Math.floor(core.random(s) * 3), survival: 3, negotiation: 2, social: 3 }, stance: 'support', inventory: [], equipment: {} };
    for (const id of ['bag', 'coat', 'knife', 'boots']) {
        const x = { uid: 'recruit-kit-' + ++s.serial, id, qty: 1, condition: 60 + Math.floor(core.random(s) * 31), loaded: 0 };
        p.inventory.push(x);
        p.equipment[itemById[id].slot] = x.uid;
    }
    return p;
}
