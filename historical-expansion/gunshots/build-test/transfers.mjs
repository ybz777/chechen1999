import { syncWallet, creditRubles } from './currency.mjs';
import { itemById } from './data.mjs';
import * as core from './engine.mjs';
export const stackMass = (x) => itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
export const containerMass = (xs) => xs.reduce((n, x) => n + stackMass(x), 0);
export function container(s, id) { if (id === 'inventory' || id === 'shared' && s.inventoryMode === 'unified') {
    const p = s.party[0];
    return { items: p.inventory, person: p, capacity: core.capacity(p) };
} if (id === 'shared')
    return { items: s.shared, capacity: 40 }; if (id === 'cargo') {
    return s.vehicle?.location === s.location ? { items: s.vehicle.cargo, capacity: s.vehicle.capacity } : null;
} if (id === 'base') {
    if (!s.shelters.includes(s.location) || s.bases[s.location]?.abandoned)
        return null;
    return { items: s.storage[s.location] ||= [], capacity: s.bases[s.location]?.facilities.includes('warehouse') ? 160 : s.bases[s.location] ? 80 : 20 };
} const p = s.party.find(p => p.id === id); return p ? { items: p.inventory, person: p, capacity: core.capacity(p) } : null; }
export function moveItem(s, cmd) {
    const from = cmd.from === 'shared' && s.inventoryMode === 'unified' ? 'inventory' : cmd.from, to = cmd.to === 'shared' && s.inventoryMode === 'unified' ? 'inventory' : cmd.to, slot = cmd.slot;
    const source = container(s, from), dest = container(s, to);
    if (!source || !dest) {
        core.log(s, 'That equipment or local storage is unavailable.');
        return;
    }
    const x = source.items.find(x => x.uid === cmd.uid);
    if (!x)
        return;
    const item = itemById[x.id], qty = cmd.qty ?? x.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > x.qty || (item.slot || item.category === 'Magazine') && qty !== 1)
        return;
    if (slot && (!dest.person || item.slot !== slot)) {
        core.log(s, 'That equipment slot is incompatible with this item.');
        return;
    }
    const copy = core.clone(s), a = container(copy, from), destination = s.inventoryMode === 'unified' && dest.person && dest.person.id !== 'player' && !slot ? 'inventory' : to, b = container(copy, destination), row = a.items.find(y => y.uid === x.uid), same = a.items === b.items;
    const moved = { ...row, qty };
    if (!same) {
        if (qty === row.qty)
            a.items.splice(a.items.indexOf(row), 1);
        else {
            row.qty -= qty;
            moved.uid = 'transfer-' + ++copy.serial;
        }
        if (a.person)
            for (const key of Object.keys(a.person.equipment))
                if (a.person.equipment[key] === row.uid)
                    delete a.person.equipment[key];
        b.items.push(moved);
    }
    if (b.person) {
        if (slot) {
            const previous = b.items.find(y => y.uid === b.person.equipment[slot] && y.uid !== moved.uid);
            if (previous && b.person.id !== 'player' && s.inventoryMode === 'unified') {
                b.items.splice(b.items.indexOf(previous), 1);
                copy.party[0].inventory.push(previous);
            }
            b.person.equipment[slot] = moved.uid;
            if (slot === 'primary' || slot === 'sidearm')
                b.person.activeWeaponSlot = slot;
        }
        else if (same)
            for (const key of Object.keys(b.person.equipment))
                if (b.person.equipment[key] === row.uid)
                    delete b.person.equipment[key];
    }
    for (const p of copy.party) {
        const old = s.party.find(y => y.id === p.id);
        const excess = core.weight(p) - core.capacity(p), oldExcess = Math.max(0, core.weight(old) - core.capacity(old));
        if (!s.debug && excess > 1e-8 && excess > oldExcess + 1e-8) {
            core.log(s, 'Transfer refused: carrying capacity would be exceeded. Keep the backpack equipped or clear space in Inventory.');
            return;
        }
    }
    if (!s.debug && !b.person && containerMass(b.items) > b.capacity + 1e-8) {
        core.log(s, 'Transfer refused: storage capacity would be exceeded.');
        return;
    }
    if (item.id === 'rubles' && !same) {
        if (a.person?.id === 'player')
            copy.cash -= qty;
        if (b.person?.id === 'player')
            copy.cash += qty;
        syncWallet(copy);
    }
    s.cash = copy.cash;
    s.party = copy.party;
    s.storage = copy.storage;
    s.shared = copy.shared;
    s.vehicle = copy.vehicle;
    s.serial = copy.serial;
    core.log(s, qty + ' × ' + item.name + (slot ? ' equipped in ' + slot : ' moved to ' + (destination === 'inventory' ? 'Inventory' : destination)) + '.');
    return true;
}
export function takeLoot(s, uid) {
    const b = s.battle;
    if (!b || !b.finished || b.claimed || b.retreated || s.dead || s.combat || s.claimed.includes(b.id))
        return;
    if (b.location && b.location !== s.location) {
        core.log(s, 'Return to the completed encounter location to collect its remaining supplies.');
        return;
    }
    let taken = 0;
    for (const x of [...b.loot]) {
        if (uid && x.uid !== uid)
            continue;
        const item = itemById[x.id], individual = !!item.slot || item.category === 'Magazine', unitMass = item.weight + (item.ammo ? itemById[item.ammo].weight * x.loaded : 0), room = s.debug ? Infinity : Math.max(0, core.capacity(s.party[0]) - core.weight(s.party[0]));
        const amount = Math.min(x.qty, uid ? 1 : x.qty, unitMass > 0 ? Math.floor((room + 1e-8) / unitMass) : x.qty);
        if (amount <= 0)
            continue;
        const moved = { ...x, qty: individual ? 1 : amount };
        if (amount === x.qty)
            b.loot.splice(b.loot.indexOf(x), 1);
        else {
            x.qty -= amount;
            moved.uid = 'claimed-' + ++s.serial;
        }
        if (moved.id === 'rubles')
            creditRubles(s, moved.qty);
        else
            s.party[0].inventory.push(moved);
        taken += moved.qty;
    }
    b.claimed = b.loot.length === 0;
    if (b.claimed && !s.claimed.includes(b.id))
        s.claimed.push(b.id);
    core.log(s, `Collected ${taken} unit${taken === 1 ? '' : 's'} into Inventory.${b.loot.length ? ' ' + b.loot.reduce((n, x) => n + x.qty, 0) + (uid ? ' units remain saved for later selection.' : ' units remain at this encounter; Inventory is at carrying capacity. Clear space to collect more.') : ' Encounter loot is fully collected.'}`);
}
