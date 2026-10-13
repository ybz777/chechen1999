import { syncWallet, cashLoot } from './currency.mjs';
import { personnelManifest } from './personnel.mjs';
import { squadCommand, squadDefaults, updateMissionAfterCombat, personalCount } from './squad.mjs';
import { retaliationDefaults, recordFactionKills, planHunt, triggerHunt, huntCommand } from './retaliation.mjs';
import { expansionCommand, commitBattle } from './operations.mjs';
import { ambushPositions, positionById, drawTraffic, positionTrafficRate, minePassage, encounterLoot, lootVariants } from './ambush.mjs';
import { knownTraders, traderStatus, roamingPool, traderAtSite, traderById } from './economy.mjs';
import { npcs } from './data.mjs';
import { backgrounds, defaultProfile, skillNames, startingLoadout, playerPortraits } from './characters.mjs';
export { backgrounds, defaultProfile, skillNames };
import { traffic, availableTraffic, targetChance } from './traffic.mjs';
export { traffic, availableTraffic, targetChance };
import { enforceRules, advanceWorld } from './rules.mjs';
import { moveItem, takeLoot, container } from './transfers.mjs';
import { currentStory, sideLeads } from './stories.mjs';
import { items, itemById, locationById } from './data.mjs';
import { events, eventById } from './events.mjs';
import * as core from './engine.mjs';
export function fresh(profile, startYear = 1999, seed = Date.now() >>> 0) { const load = startingLoadout(profile), b = load.bg, s = upgrade(core.newGame(startYear, seed)); s.profile = core.clone(profile); s.debug = !!profile.debug; s.profile.portrait ||= playerPortraits[0].id; s.profile.route = b.route; s.history = []; s.party[0].name = profile.name.trim() || 'Survivor'; s.location = b.location; s.site = locationById[b.location].sites[0]; s.cash = load.cash; s.rep = { ...s.rep, ...load.rep }; s.party[0].inventory = []; s.party[0].equipment = {}; core.add(s, 'bag', 1, 90); s.party[0].equipment.backpack = s.party[0].inventory[0].uid; for (const [id, n] of Object.entries(load.goods))
    if (id !== 'bag')
        core.add(s, id, n, 90); for (const x of s.party[0].inventory) {
    const slot = itemById[x.id].slot;
    if (slot && !s.party[0].equipment[slot])
        s.party[0].equipment[slot] = x.uid;
} s.quests['main-reconnect'] = 1; for (const id of load.companions) {
    const npc = npcs.find(n => n.id === id);
    s.party.push({ id, name: npc.name, health: 80, inventory: [], equipment: {} });
    const index = s.party.length - 1;
    for (const good of ['bag', 'coat', 'knife', 'water', 'bread'])
        core.add(s, good, 1, 80, index);
    for (const x of s.party[index].inventory) {
        const slot = itemById[x.id].slot;
        if (slot)
            s.party[index].equipment[slot] = x.uid;
    }
} if (profile.debug) {
    s.debugWallet = s.cash;
    s.debug = true;
    s.debugUsed = true;
    s.campaignId = 'debug-' + s.campaignId;
    enforceRules(s);
} core.log(s, profile.name + ', ' + b.name + ': ' + b.story); return syncWallet(unifyInventory(s)); }
export function unifyInventory(s) { const carrier = s.party[0]; if (!carrier || !Array.isArray(carrier.inventory) || !Array.isArray(s.shared))
    return s; carrier.inventory.push(...s.shared); s.shared = []; for (const p of s.party.slice(1)) {
    const loose = p.inventory.filter(x => !Object.values(p.equipment).includes(x.uid) && !(p.temporary && x.loan === p.temporary));
    p.inventory = p.inventory.filter(x => Object.values(p.equipment).includes(x.uid) || p.temporary && x.loan === p.temporary);
    carrier.inventory.push(...loose);
} s.inventoryMode = 'unified'; return s; }
export function upgrade(state) { const s = state; s.campaignId ||= `campaign-${s.seed}-${s.time}-${s.serial}`; s.profile ||= defaultProfile(); s.profile.portrait ||= playerPortraits[0].id; s.activity ||= null; s.speed ||= 0; s.debug ||= false; s.debugUsed ||= false; s.shared ||= []; s.fallen ||= []; s.bases ||= {}; s.target ||= null; s.battle ||= null; s.claimed ||= []; s.ending ||= null; s.trust ||= {}; s.roads ||= {}; s.merchantId ||= 'local'; s.discoveredMerchants ||= ['local']; s.lootOpen ||= false; s.battlefields ||= {}; s.ambush ||= null; s.ambushHistory ||= {}; s.roamingPopup ||= null; s.roamingVisit ||= null; s.traderCooldowns ||= {}; s.recentTrades ||= []; s.tradeOpen ||= false; if (s.activity?.kind === 'wait') {
    if (s.activity.decision === 'event' || s.activity.eventId) {
        s.activity.planned = false;
        delete s.activity.eventId;
        delete s.activity.nextAt;
        delete s.activity.arrival;
    }
    if (s.pending) {
        s.pending = null;
        delete s.eventStage;
        s.activity.interrupted = true;
        s.speed = 0;
    }
    s.roamingPopup = null;
} for (const [key, record] of Object.entries(s.merchant)) {
    const [city, source, oldId] = key.split(':');
    if (!['local', 'madina'].includes(oldId))
        continue;
    const id = oldId === 'madina' ? city + '-provisions' : city + '-' + (source === 'medical' ? 'medical' : source === 'mechanic' ? 'tools' : source === 'federal' ? 'surplus' : 'provisions'), t = traderById[id];
    if (!t)
        continue;
    const newKey = city + ':' + t.source + ':' + id;
    if (!s.merchant[newKey])
        s.merchant[newKey] = { ...record, stock: { ...record.stock }, refreshAt: record.refreshAt ?? (record.day + 3) * 1440 };
    if (s.trust[oldId] && !s.trust[t.npc])
        s.trust[t.npc] = s.trust[oldId];
    delete s.merchant[key];
    if (s.location === city && s.merchantId === oldId)
        s.merchantId = id;
} if (s.merchantId === 'madina')
    s.merchantId = s.location + '-provisions'; for (const p of s.party) {
    const old = p.inventory.find(x => x.uid === p.equipment.utility);
    if (old?.id === 'rpg7') {
        delete p.equipment.utility;
        p.equipment.primary = old.uid;
        p.activeWeaponSlot = 'primary';
    }
} if (s.target) {
    s.target.personnel ||= Array.from({ length: s.target.count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false }));
    s.target.stage ||= 'arrival';
    s.target.variant ??= 0;
    s.target.intelKnown ??= !!s.target.observed && s.scouted[s.location + ':' + s.target.id] === core.day(s);
} if (s.activity?.kind === 'wait' && !s.ambush) {
    const pos = ambushPositions.find(p => p.cityId === s.location);
    s.ambush = { position: pos.id, city: s.location, prepared: true, quality: .4, intel: 0, visits: 1, mine: null };
    s.activity.decision = 'traffic';
} if (s.activity?.kind === 'wait' && s.activity.arrival !== undefined && s.activity.nextAt === undefined && !s.activity.planned) {
    s.activity.nextAt = s.time + s.activity.arrival;
    s.activity.planned = true;
} if (s.target?.offer && !s.target.threatStep) {
    s.target.threatStep = 'reward';
    s.target.threatResult = { success: true, message: 'The target offers the saved concession. Review it before collecting.' };
    s.lootOpen = true;
}
else if (s.target?.demanded && !s.target.threatStep) {
    s.target.threatStep = 'failed';
    s.target.threatResult = { success: false, message: 'The previous threat failed. Choose whether to attack or let the target go.' };
} squadDefaults(s); retaliationDefaults(s); return syncWallet(unifyInventory(s)); }
export const blocked = (s) => !!(s.personnelDialogue || s.hunt || s.pending || s.combat || s.outcome || s.target || s.dead || s.ending || s.lootOpen || s.roamingPopup || s.tradeOpen);
export function pathTo(s, to) { if (!s.discovered.includes(to) || to === s.location)
    return []; const costs = { [s.location]: 0 }, prev = {}, open = new Set(s.discovered); while (open.size) {
    const node = [...open].sort((a, b) => (costs[a] ?? Infinity) - (costs[b] ?? Infinity))[0];
    if (!Number.isFinite(costs[node]))
        break;
    open.delete(node);
    if (node === to) {
        const path = [to];
        while (path[0] !== s.location)
            path.unshift(prev[path[0]]);
        return path;
    }
    for (const next of locationById[node].links) {
        if (!open.has(next) || s.roads[[node, next].sort().join(':')]?.until > s.time)
            continue;
        const estimate = core.route({ ...s, location: node }, next);
        if (!estimate)
            continue;
        const relationship = Math.min(25, Math.max(-25, s.rep[locationById[next].source === 'federal' ? 'federal' : 'civilian']));
        const cost = costs[node] + estimate.minutes * (1 + estimate.danger * .3 - relationship * .003);
        if (cost < (costs[next] ?? Infinity)) {
            costs[next] = cost;
            prev[next] = node;
        }
    }
} return []; }
export function journey(s, to) { const path = pathTo(s, to); if (!path.length)
    return null; let minutes = 0, km = 0, fuel = 0; for (let i = 0; i < path.length - 1; i++) {
    const r = core.route({ ...s, location: path[i], vehicle: s.vehicle ? { ...s.vehicle, location: path[i] } : null }, path[i + 1]);
    minutes += r.minutes;
    km += r.km;
    fuel += r.fuel;
} const vehicle = !!s.vehicle && s.vehicle.location === s.location && s.vehicle.condition > 25 && s.vehicle.fuel >= fuel; if (s.vehicle && !vehicle) {
    minutes = 0;
    for (let i = 0; i < path.length - 1; i++)
        minutes += core.route({ ...s, location: path[i], vehicle: null }, path[i + 1]).minutes;
    fuel = 0;
} return { path, minutes, km, fuel, vehicle }; }
export const currentMerchants = knownTraders;
function planDecision(s, a) { if (a.planned)
    return; a.planned = true; delete a.nextAt; delete a.eventId; delete a.traderId; if (a.kind === 'wait') {
    const rate = positionTrafficRate(s);
    if (rate) {
        const delay = Math.max(10, Math.ceil(-Math.log(Math.max(.001, 1 - core.random(s))) * 85 / rate));
        a.nextAt = s.time + delay;
        a.decision = 'traffic';
        a.arrival = delay;
    }
    return;
} const rate = a.kind === 'rest' ? 1800 : a.kind === 'scout' ? 650 : a.kind === 'search' ? 190 : 260, delay = Math.max(10, Math.ceil(-Math.log(Math.max(.001, 1 - core.random(s))) * rate)), future = { ...s, time: s.time + delay }, pool = events.filter(e => core.eligible(future, e)); if (a.kind === 'search') {
    const sellers = roamingPool(future), chance = /farm store/i.test(s.site) ? .42 : .12;
    if (sellers.length && core.random(s) < chance) {
        a.traderId = sellers[Math.floor(core.random(s) * sellers.length)].id;
        a.nextAt = s.time + delay;
        a.decision = 'roaming';
        return;
    }
} if (!pool.length)
    return; let roll = core.random(s) * pool.reduce((n, e) => n + core.eventWeight(future, e), 0); a.eventId = (pool.find(e => (roll -= core.eventWeight(future, e)) <= 0) || pool[0]).id; a.nextAt = s.time + delay; a.decision = 'event'; }
function planActivityDecision(s, a) { const wasPlanned = a.planned; planDecision(s, a); if (!wasPlanned)
    planHunt(s, a); }
function schedule(s, kind, minutes, extra = {}) { if (s.activity) {
    core.log(s, 'Finish or cancel the current activity first.');
    return;
} s.activity = { id: 'activity-' + ++s.serial, kind, remaining: minutes, legRemaining: minutes, path: [], cursor: 0, interrupted: false, vehicle: false, startedAt: s.time, endAt: s.time + minutes, totalMinutes: minutes, elapsedMinutes: 0, encounters: 0, ...extra }; s.speed = 1; planActivityDecision(s, s.activity); core.log(s, 'Scheduled ' + kind + ': ' + (minutes / 60).toFixed(1) + ' hours.'); Object.assign(s, tick(s, minutes)); }
function decisionTime(s, elapsed) { if (s.activity) {
    if (!['travel', 'wait', 'search'].includes(s.activity.kind)) {
        s.activity.remaining = Math.max(0, s.activity.remaining - elapsed);
        s.activity.legRemaining = Math.max(0, s.activity.legRemaining - elapsed);
    }
    else
        s.activity.endAt = (s.activity.endAt || s.time) + elapsed;
    s.activity.interrupted = true;
    s.activity.planned = false;
    delete s.activity.nextAt;
    delete s.activity.eventId;
    delete s.activity.arrival;
    delete s.activity.hunt;
} s.speed = 0; }
function finish(s) { const a = s.activity; if (a.kind === 'service') {
    s.activity = null;
    s.speed = 0;
    const completing = core.clone(s);
    completing.completing = true;
    const next = command(completing, { ...a.completion, complete: true });
    delete next.completing;
    Object.assign(s, next);
    core.log(s, 'Scheduled service completed.');
    return;
} if (a.kind === 'search') {
    const before = s.party[0].inventory.reduce((n, x) => n + x.qty, 0);
    if (s.location === 'cache' && s.quests.specialist && core.random(s) < .4 && !s.discoveredMerchants.includes('kheda'))
        s.discoveredMerchants.push('kheda');
    s.searched[s.location + ':' + s.site] = core.day(s);
    if (core.random(s) < .35)
        core.loot(s, core.merchantType(s));
    const found = s.party[0].inventory.reduce((n, x) => n + x.qty, 0) > before, local = traderAtSite(s), elapsed = a.elapsedMinutes ?? a.totalMinutes ?? 120;
    s.explorationFeedback = { city: s.location, site: s.site, message: found ? 'Exploration complete — ' + s.history[0].split(' · ').slice(1).join(' · ') : a.encounters ? 'Exploration complete after ' + a.encounters + ' encounter(s). The search itself took ' + elapsed + ' minutes; decisions were timed separately.' : 'You spent ' + (elapsed === 120 ? '2 hours' : elapsed + ' minutes') + ' searching the area but found nothing noteworthy.', traderId: local?.id };
    if (local && !found && !a.encounters)
        s.explorationFeedback.message += ' No temporary trader appeared; the established local seller is still available.';
    core.log(s, s.explorationFeedback.message);
} if (a.kind === 'wait')
    core.log(s, 'The planned watch expires. ' + (s.ambush?.visits || 0) + ' watches at this position; traffic is never guaranteed.'); if (a.kind === 'scout') {
    s.scouted[s.location + ':' + a.target] = core.day(s);
    core.log(s, 'Observation narrows the escort estimate. Cargo remains uncertain.');
} if (a.kind === 'rest') {
    s.fatigue = Math.min(100, s.fatigue + 65);
    if (!s.bleeding)
        s.health = Math.min(100, s.health + (s.bases[s.location]?.facilities.includes('medical room') ? 14 : 6));
} s.activity = null; if (a.kind !== 'idle') {
    s.speed = 0;
    core.log(s, a.kind + ' completed.');
} }
function tickInternal(original, minutes, bulk = false) {
    const s = upgrade(core.clone(original));
    if (blocked(s) || s.speed === 0 || minutes <= 0)
        return original;
    let budget = Math.min(10080, Math.max(0, minutes));
    while (budget > 0 && !blocked(s) && s.speed > 0) {
        if (!s.activity)
            s.activity = { id: 'activity-' + ++s.serial, kind: 'idle', remaining: budget, legRemaining: budget, path: [], cursor: 0, interrupted: false, vehicle: false, startedAt: s.time, endAt: s.time + budget };
        const a = s.activity;
        if (a.interrupted)
            break;
        if (a.remaining <= 0) {
            finish(s);
            if (bulk && budget > 0 && !blocked(s)) {
                s.speed = 1;
                continue;
            }
            break;
        }
        planActivityDecision(s, a);
        const edge = a.kind === 'travel' ? [s.location, a.path[a.cursor + 1]].sort().join(':') : '';
        if (edge && s.roads[edge]?.until > s.time) {
            a.interrupted = true;
            s.speed = 0;
            core.log(s, 'The next road is blocked. Cancel and choose another route, or wait for the closure to expire.');
            break;
        }
        const step = Math.min(5, budget, a.remaining, a.kind === 'travel' ? a.legRemaining : Infinity, a.nextAt !== undefined ? Math.max(0, a.nextAt - s.time) : Infinity);
        if (step > 0) {
            advanceWorld(s, step);
            a.elapsedMinutes = (a.elapsedMinutes || 0) + step;
            a.remaining = Math.max(0, a.remaining - step);
            a.legRemaining = Math.max(0, a.legRemaining - step);
            if (a.nextAt !== undefined)
                a.arrival = Math.max(0, a.nextAt - s.time);
            budget -= step;
            for (const [id, b] of Object.entries(s.bases))
                if (!b.abandoned && !b.threat && core.random(s) < step / 1440 * locationById[id].danger * (b.facilities.includes('watch post') ? .1 : .2)) {
                    b.threat = true;
                    core.log(s, 'Base warning: ' + locationById[id].name + ' needs a response.');
                }
        }
        if (s.dead) {
            s.speed = 0;
            break;
        }
        if (a.nextAt !== undefined && a.nextAt <= s.time) {
            if (a.decision === 'hunt' && a.hunt) {
                triggerHunt(s, a.hunt);
                delete a.hunt;
            }
            else if (a.kind === 'wait') {
                const t = drawTraffic(s);
                if (t) {
                    const variation = Math.floor(core.random(s) * 3) - 1, count = Math.max(1, t.count + variation);
                    s.target = { id: t.id, encounterId: 'encounter-' + ++s.serial, count, arrival: s.time, stage: 'arrival', variant: Math.floor(core.random(s) * (lootVariants[t.id]?.length || 5)), personnel: Array.from({ length: count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false })), notes: [], morale: 70 };
                    s.target.inventory = encounterLoot(s, t.id, s.target.variant, s.target.personnel);
                    s.target.cash = t.faction === 'civilian' ? 25 + Math.floor(core.random(s) * 100) : s.target.personnel.reduce((n, p) => n + (p.cash || 0), 0);
                    const pos = positionById[s.ambush?.position || ''];
                    if (t.faction !== 'civilian' && pos && core.random(s) < Math.min(.7, (1 - pos.concealment) * .3 + (s.ambush?.visits || 0) * .025)) {
                        s.target.stage = 'reaction';
                        s.target.notes.push('The passing group notices movement at your position; surprise and concealment are reduced.');
                        if (s.ambush)
                            s.ambush.quality *= .5;
                    }
                    minePassage(s);
                    if (s.ambush)
                        s.ambushHistory[s.ambush.position] = core.clone(s.ambush);
                    if (s.target.personnel.every(p => p.status !== 'hostile')) {
                        commitBattle(s, s.target, true, 'eliminated');
                        s.target = null;
                        s.outcome = { title: 'The prepared hazard resolves the encounter', text: 'All hostiles are incapacitated. Supplies remain uncollected.', image: '/art/outcome-victory.png' };
                    }
                    core.log(s, t.title + ' arrives. Waiting pauses at the exact encounter timestamp.');
                }
            }
            else if (a.decision === 'roaming' && a.traderId && roamingPool(s).some(t => t.id === a.traderId)) {
                s.roamingPopup = { id: a.traderId, city: s.location };
                s.traderCooldowns[a.traderId] = s.time;
                a.encounters = (a.encounters || 0) + 1;
                core.log(s, 'Temporary trader encountered. Exploration pauses at the exact arrival.');
            }
            else if (a.eventId && core.eligible(s, eventById[a.eventId])) {
                s.pending = a.eventId;
                delete s.eventStage;
                a.encounters = (a.encounters || 0) + 1;
                core.log(s, 'Encounter: ' + eventById[a.eventId].title);
            }
            delete a.nextAt;
            delete a.arrival;
            if (s.hunt || s.personnelDialogue || s.target || s.pending || s.outcome || s.roamingPopup) {
                a.interrupted = true;
                s.speed = 0;
                break;
            }
            a.planned = false;
            planActivityDecision(s, a);
            continue;
        }
        if (a.kind === 'travel' && a.legRemaining <= 0) {
            s.location = a.path[++a.cursor];
            s.merchantId = 'local';
            s.site = locationById[s.location].sites[0];
            if (s.ambush)
                s.ambush.prepared = false;
            s.roamingVisit = null;
            if (a.vehicle && s.vehicle) {
                s.vehicle.fuel = Math.max(0, s.vehicle.fuel - core.distance(a.path[a.cursor - 1], s.location) * 1.25 * .09);
                s.vehicle.condition = Math.max(0, s.vehicle.condition - 2);
                s.vehicle.location = s.location;
            }
            core.log(s, 'Reached intermediate stop: ' + locationById[s.location].name + '.');
            if (a.cursor >= a.path.length - 1) {
                finish(s);
                if (bulk && budget > 0 && !blocked(s)) {
                    s.speed = 1;
                    continue;
                }
                break;
            }
            if (a.vehicle && s.vehicle && (s.vehicle.condition <= 25 || s.vehicle.fuel < core.distance(s.location, a.path[a.cursor + 1]) * 1.25 * .09)) {
                a.vehicle = false;
                core.log(s, 'The vehicle remains parked here. The remaining route continues on foot.');
            }
            a.legRemaining = core.route({ ...s, vehicle: a.vehicle ? s.vehicle : null }, a.path[a.cursor + 1]).minutes;
            a.remaining = a.legRemaining;
            for (let i = a.cursor + 1; i < a.path.length - 1; i++)
                a.remaining += core.route({ ...s, location: a.path[i], vehicle: a.vehicle && s.vehicle ? { ...s.vehicle, location: a.path[i] } : null }, a.path[i + 1]).minutes;
            a.endAt = s.time + a.remaining;
            a.planned = false;
            planActivityDecision(s, a);
        }
        if (a.remaining <= 0) {
            finish(s);
            if (bulk && budget > 0 && !blocked(s)) {
                s.speed = 1;
                continue;
            }
            break;
        }
    }
    core.normalize(s);
    enforceRules(s);
    return s;
}
const layeredLoot = encounterLoot;
export function completedLoot(s, b) { return [...core.clone(b.cargo || layeredLoot(s, b.target, b.variant)), ...cashLoot(s, b.cash || 0)]; }
function ensureCombatBattle(s) {
    if (!s.combat)
        return;
    const c = s.combat;
    if (s.battle && s.battle.id === c.encounterId) {
        if (!s.battle.faction)
            s.battle.faction = c.faction;
        return;
    }
    if (s.battle?.loot.length)
        (s.battlefields ||= {})[s.battle.id] = core.clone(s.battle);
    const id = c.encounterId || 'encounter-' + ++s.serial, target = c.faction === 'ichkeria' ? 'courier' : c.faction === 'civilian' ? 'commercial' : 'patrol', def = traffic.find(t => t.id === target);
    c.encounterId = id;
    const people = core.opposingRoster(c), cargo = c.faction === 'civilian' ? encounterLoot(s, target, 0, people) : personnelManifest(s, { ...def, faction: c.faction }, people);
    s.battle = { id, location: s.location, target, count: people.length, claimed: false, finished: false, retreated: false, loot: [], cargo, personnel: core.clone(people), cash: people.reduce((n, p) => n + (p.cash || 0), 0), faction: c.faction };
}
function settleCampaign(s) {
    const c = s.combat, b = s.battle, t = s.target;
    if (c?.encounterId)
        recordFactionKills(s, c.encounterId, c.faction, core.opposingRoster(c));
    if (b?.personnel)
        recordFactionKills(s, b.id, b.faction || traffic.find(t => t.id === b.target)?.faction || 'civilian', b.personnel);
    if (t)
        recordFactionKills(s, t.encounterId, traffic.find(def => def.id === t.id).faction, t.personnel);
    updateMissionAfterCombat(s);
    enforceRules(s);
    return syncWallet(s);
}
export function tick(original, minutes, bulk = false) { return settleCampaign(tickInternal(original, minutes, bulk)); }
export function command(original, cmd) {
    const prepared = upgrade(core.clone(original));
    if (prepared.combat)
        ensureCombatBattle(prepared);
    return settleCampaign(commandInternal(prepared, cmd));
}
function validateExpansion(s) {
    if (s.currencyMode !== undefined && s.currencyMode !== 'wallet')
        throw new Error('Invalid currency mode.');
    if (s.currencyMode === 'wallet') {
        const money = s.party[0].inventory.filter(x => x.id === 'rubles');
        if (money.length > (s.cash > 0 ? 1 : 0) || money.reduce((n, x) => n + x.qty, 0) !== s.cash)
            throw new Error('Wallet and cash stack disagree.');
    }
    if (s.missions !== undefined && !Array.isArray(s.missions))
        throw new Error('Invalid mission collection.');
    const missions = s.missions || [];
    if (new Set(missions.map(m => m.id)).size !== missions.length || missions.filter(m => ['active', 'return'].includes(m.status)).length > 1)
        throw new Error('Duplicate or competing missions.');
    for (const m of missions)
        if (!/^mission-\d+$/.test(m.id) || !['recon', 'escort', 'assassination', 'ambush', 'attack', 'convoy', 'eliminate', 'support'].includes(m.kind) || !['federal', 'ichkeria', 'local'].includes(m.faction) || !locationById[m.contactCity]?.sites.includes(m.contactSite) || !locationById[m.objectiveCity]?.sites.includes(m.objectiveSite) || !['active', 'return', 'completed', 'abandoned'].includes(m.status) || !Number.isInteger(m.reward) || m.reward < 0 || !Array.isArray(m.temporary) || new Set(m.temporary).size !== m.temporary.length || m.temporary.length > 10)
            throw new Error('Invalid faction mission.');
    if (personalCount(s) > 8 || s.party.filter(p => p.temporary).length > 10)
        throw new Error('Squad capacity exceeded.');
    for (const p of s.party) {
        if (p.id === 'player')
            continue;
        if (p.temporary && !missions.some(m => m.id === p.temporary && ['active', 'return'].includes(m.status) && m.temporary.includes(p.id)))
            throw new Error('Temporary soldier has no active assignment.');
        for (const key of ['morale', 'hunger', 'thirst', 'energy'])
            if (p[key] !== undefined && (!Number.isFinite(p[key]) || p[key] < 0 || p[key] > 100))
                throw new Error('Invalid companion status.');
        if (p.skills && Object.values(p.skills).some(v => !Number.isInteger(v) || v < 1 || v > 6))
            throw new Error('Invalid companion skill.');
    }
    if (s.retaliation)
        for (const f of ['federal', 'ichkeria', 'local']) {
            const r = s.retaliation[f];
            if (!r || !Number.isInteger(r.kills) || r.kills < 0 || !Number.isFinite(r.lastHuntAt) || !r.recorded || Object.values(r.recorded).some(n => !Number.isInteger(n) || n < 0) || Object.values(r.recorded).reduce((n, v) => n + v, 0) !== r.kills || r.level !== (r.kills >= 12 ? 3 : r.kills >= 5 ? 2 : r.kills >= 2 ? 1 : 0) || r.hunting !== (r.level >= 2))
                throw new Error('Invalid faction retaliation.');
        }
    if (s.hunt && (!['federal', 'ichkeria', 'local'].includes(s.hunt.faction) || !['city', 'road', 'base'].includes(s.hunt.context) || typeof s.hunt.forced !== 'boolean' || typeof s.hunt.kind !== 'string'))
        throw new Error('Invalid saved pursuit.');
    if (s.personnelDialogue) {
        const d = s.personnelDialogue;
        if (!['target', 'battle', 'contact'].includes(d.source) || !['opening', 'offers', 'result', 'mission'].includes(d.stage) || !['civilian', 'federal', 'ichkeria', 'local'].includes(d.faction) || !Number.isInteger(d.wage) || d.wage < 0 || d.source === 'target' && !s.target || d.source === 'battle' && !s.battle)
            throw new Error('Invalid personnel dialogue.');
        const owned = [...s.party.flatMap(p => p.inventory), ...Object.values(s.storage).flat(), ...(s.vehicle?.cargo || []), ...(s.target?.inventory || []), ...(s.battle?.loot || [])], ids = new Set(owned.map(x => x.uid));
        const check = (x) => { if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || typeof x.uid !== 'string' || ids.has(x.uid) || (itemById[x.id].slot || itemById[x.id].category === 'Magazine') && x.qty !== 1)
            throw new Error('Invalid dialogue equipment.'); ids.add(x.uid); };
        if (d.source === 'contact') {
            for (const x of d.manifest || [])
                check(x);
            for (const x of d.candidate?.inventory || [])
                check(x);
            if (d.people && (!Array.isArray(d.people) || d.people.length < 1 || d.people.length > 10 || d.people.some(p => !Number.isFinite(p.health) || p.health < 0 || p.health > 55 || !['hostile', 'surrendered', 'recruited', 'escaped', 'incapacitated'].includes(p.status))))
                throw new Error('Invalid dialogue personnel.');
        }
        else if (d.manifest || d.people || d.candidate)
            throw new Error('Duplicate encounter ownership.');
    }
}
function recordPartyLosses(s) { for (const p of s.party.slice(1))
    if (p.health <= 0 && !s.fallen.includes(p.id)) {
        s.party[0].inventory.push(...p.inventory);
        p.inventory = [];
        s.fallen.push(p.id);
        core.log(s, `${p.name} has died. This loss is permanent.`);
    } s.party = s.party.filter(p => p.id === 'player' || p.health > 0); }
function commandInternal(original, cmd) {
    let s = upgrade(core.clone(original));
    enforceRules(s);
    recordPartyLosses(s);
    if (cmd.person && !s.party.some(p => p.id === cmd.person)) {
        core.log(s, 'That survivor is no longer available.');
        return s;
    }
    if (!['resume', 'choice', 'roaming-choice', 'open-trade', 'close-trade', 'select-merchant', 'buy', 'sell', 'tick', 'speed'].includes(cmd.type))
        delete s.explorationFeedback;
    if (cmd.type === 'resume') {
        if (blocked(s) || !s.activity)
            return s;
        s.activity.interrupted = false;
        s.speed = 1;
        return tick(s, Math.max(1, s.activity.remaining));
    }
    if (cmd.type === 'open-loot') {
        if (s.target)
            return s;
        if (cmd.id && s.battlefields?.[cmd.id]) {
            if (s.battle?.loot.length)
                s.battlefields[s.battle.id] = core.clone(s.battle);
            s.battle = core.clone(s.battlefields[cmd.id]);
            delete s.battlefields[cmd.id];
        }
        if (s.battle?.finished && !s.battle.retreated && !s.combat && !s.outcome)
            s.lootOpen = true;
        return s;
    }
    if (cmd.type === 'close-loot') {
        if (s.target?.threatStep === 'reward')
            return s;
        s.lootOpen = false;
        s.speed = 0;
        return s;
    }
    if (cmd.type === 'tick')
        return tick(s, cmd.minutes);
    if (cmd.type === 'speed') {
        if (blocked(s))
            return s;
        s.speed = [0, 1, 3, 5, 10].includes(cmd.speed) ? cmd.speed : 0;
        if (s.activity && s.speed)
            s.activity.interrupted = false;
        return s;
    }
    if (cmd.type === 'bulk') {
        if (blocked(s))
            return s;
        if (s.activity)
            s.activity.interrupted = false;
        s.speed = 1;
        return tick(s, cmd.days * 1440, true);
    }
    if (cmd.type === 'debug') {
        if (s.dead || s.ending)
            return s;
        if (cmd.enabled && !s.debug) {
            if (!s.debugUsed) {
                s.campaignId = 'debug-' + s.campaignId;
                s.cash = Math.max(100000, s.cash);
            }
            ;
            s.debugUsed = true;
        }
        s.debug = !!cmd.enabled;
        s.speed = 0;
        enforceRules(s);
        core.log(s, s.debug ? 'Debug Mode ON: capacity bypass, guaranteed action checks and survival. Loot and balances remain consistent.' : 'Debug Mode OFF: normal capacity, chance and death rules resume.');
        return s;
    }
    if (cmd.type === 'acknowledge' && s.outcome) {
        s.outcome = null;
        if (s.battle?.finished && !s.battle.retreated && s.battle.loot.length && !s.dead)
            s.lootOpen = true;
        return s;
    }
    if (huntCommand(s, cmd))
        return s;
    if ((!blocked(s) || ['personnel-choice', 'recruit-surrender', 'target-choice'].includes(cmd.type)) && squadCommand(s, cmd))
        return s;
    if (expansionCommand(s, cmd, schedule, decisionTime)) {
        enforceRules(s);
        return s;
    }
    if (blocked(s) && !['choice', 'combat', 'acknowledge', 'target-choice', 'claim-loot', 'move-item', 'close-loot', ...(s.target?.rewardManaging ? ['drop', 'use', 'reload', 'fill-magazine'] : []), ...(s.tradeOpen ? ['buy', 'sell', 'barter', 'merchant-favor', 'ask-hidden'] : [])].includes(cmd.type))
        return s;
    if (s.dead || s.ending)
        return s;
    if (cmd.type === 'cancel') {
        if (s.activity?.kind === 'search')
            s.explorationFeedback = { city: s.location, site: s.site, message: 'Exploration ended after ' + (s.activity.elapsedMinutes || 0) + ' minutes of searching. Unused search time was discarded.' };
        if (s.activity?.kind === 'wait' && s.ambush)
            s.ambush.prepared = false;
        s.activity = null;
        s.speed = 0;
        return s;
    }
    if (s.activity && !['choice', 'combat', 'acknowledge', 'target-choice', 'claim-loot', 'move-item', ...(s.target?.rewardManaging ? ['drop'] : []), ...(s.speed === 0 ? ['use', 'equip', 'unequip', 'reload', 'fill-magazine', 'shared-transfer', 'transfer', 'refuel', 'load-cargo', 'unload-cargo', ...(s.tradeOpen ? ['buy', 'sell', 'barter', 'merchant-favor', 'ask-hidden'] : [])] : [])].includes(cmd.type)) {
        core.log(s, 'Pause or cancel the scheduled activity before another action.');
        return s;
    }
    const durations = { treat: 60, repair: 60, 'vehicle-repair': 60, camp: 60, base: 180, 'upgrade-base': 120, 'repair-base': 120, shelter: 60 };
    if (durations[cmd.type] && !cmd.complete) {
        const cost = { treat: 180, repair: 180, 'vehicle-repair': 180, camp: 80, base: 650, 'upgrade-base': 300, 'repair-base': 200, shelter: 140 }[cmd.type];
        if (s.cash < cost) {
            core.log(s, 'This service requires ₽' + cost + ' before work can be arranged.');
            return s;
        }
        if (cmd.type === 'repair') {
            const x = core.person(s, cmd.person || 'player').inventory.find(x => x.uid === cmd.uid);
            if (!x || !itemById[x.id].slot || x.condition >= 100) {
                core.log(s, 'Only damaged equipment can be professionally repaired.');
                return s;
            }
        }
        const needsMechanic = ['repair', 'vehicle-repair'].includes(cmd.type), needsClinic = cmd.type === 'treat';
        if (needsMechanic && core.merchantType(s) !== 'mechanic' || needsClinic && core.merchantType(s) !== 'medical' && !s.bases[s.location]?.facilities.includes('medical room')) {
            core.log(s, 'Visit the appropriate professional service site first.');
            return s;
        }
        schedule(s, 'service', durations[cmd.type], { completion: cmd });
        return s;
    }
    if (cmd.type === 'travel') {
        const r = journey(s, cmd.to);
        if (!r || s.health < 20 || s.fatigue < 12) {
            core.log(s, 'No suitable journey is available, or your health and energy are too low.');
            return s;
        }
        schedule(s, 'travel', r.minutes, { path: r.path, cursor: 0, legRemaining: core.route({ ...s, vehicle: r.vehicle ? s.vehicle : null }, r.path[1]).minutes, vehicle: r.vehicle });
        return s;
    }
    if (['search', 'scout', 'wait', 'rest'].includes(cmd.type)) {
        if (cmd.type === 'search' && s.searched[`${s.location}:${s.site}`] === core.day(s)) {
            s.explorationFeedback = { city: s.location, site: s.site, message: 'This site has already been searched today. Return later or explore a different site.' };
            core.log(s, s.explorationFeedback.message);
            return s;
        }
        if (cmd.type === 'scout' && !availableTraffic(s).some(t => t.id === cmd.target))
            return s;
        if (cmd.type === 'rest' && !s.shelters.includes(s.location) && locationById[s.location].terrain !== 'camp') {
            core.log(s, 'Arrange a shelter or establish a camp before resting.');
            return s;
        }
        schedule(s, cmd.type, cmd.type === 'search' ? 120 : cmd.type === 'scout' ? 60 : cmd.hours * 60 || 180, { target: cmd.target });
        return s;
    }
    if (cmd.type === 'select-merchant') {
        if (!currentMerchants(s).some(m => m.id === cmd.id))
            return s;
        s.merchantId = cmd.id;
        core.stock(s);
        return s;
    }
    if (cmd.type === 'merchant-favor') {
        const merchant = currentMerchants(s).find(m => m.id === s.merchantId);
        if (!merchant || !traderStatus(s, merchant).accessible)
            return s;
        const key = 'favor:' + merchant.id;
        if (s.searched[key] === core.day(s)) {
            core.log(s, 'The seller has no further paid work today.');
            return s;
        }
        s.searched[key] = core.day(s);
        if (!core.quantity(s, 'water')) {
            core.log(s, 'The seller needs one clean water bottle for the work crew.');
            return s;
        }
        core.remove(s, 'water');
        s.cash += 20;
        s.trust[merchant.npc || merchant.id] = (s.trust[merchant.npc || merchant.id] || 0) + 1;
        s.rep.civilian += 1;
        advanceWorld(s, 30);
        if ((s.trust[merchant.npc || merchant.id] || 0) >= 3) {
            s.quests.specialist = 1;
            core.log(s, 'Repeated reliable help earns a private-trader introduction and rare stock access.');
        }
        else
            core.log(s, 'The seller remembers your practical help. Trust increases.');
        return s;
    }
    if (cmd.type === 'fill-magazine') {
        const p = core.person(s, cmd.person || 'player'), m = p.inventory.find(x => x.uid === cmd.uid);
        if (!m || itemById[m.id].category !== 'Magazine')
            return s;
        const ammo = itemById[m.id].ammo, n = Math.min(itemById[m.id].capacity - m.loaded, core.quantity(s, ammo, p.id));
        if (n > 0) {
            core.remove(s, ammo, n, p.id);
            m.loaded += n;
            const elapsed = Math.ceil(n / 10);
            advanceWorld(s, elapsed);
            decisionTime(s, elapsed);
            core.log(s, 'Filled a spare magazine from matching loose cartridges.');
        }
        return s;
    }
    if (cmd.type === 'combat' && s.combat) {
        ensureCombatBattle(s);
        if (s.debug && cmd.action === 'debug-kill') {
            const b = s.battle;
            core.damageOpponents(s.combat, Infinity);
            s.combat.resolution = 'eliminated';
            s.lastCombat = core.clone(s.combat);
            b.personnel = core.clone(s.combat.personnel);
            b.finished = true;
            b.retreated = false;
            b.resolution = 'eliminated';
            b.loot = completedLoot(s, b);
            s.combat = null;
            s.lootOpen = false;
            s.outcome = { title: 'Debug victory: every opposing target eliminated', text: 'The encounter is committed. Review equipment and continue opens its loot immediately.', image: '/art/outcome-victory.png' };
            advanceWorld(s, 1);
            decisionTime(s, 1);
            return s;
        }
    }
    if ((cmd.type === 'reload' || cmd.type === 'combat' && cmd.action === 'reload')) {
        const p = core.person(s, cmd.person || 'player'), gun = cmd.slot ? core.equipped(p, cmd.slot) : core.activeWeapon(p);
        if (gun && items.some(i => i.magazineFor?.includes(gun.id))) {
            const m = [...(p.temporary ? p.inventory : []), ...(s.inventoryMode === 'unified' ? s.party[0].inventory : p.inventory)].find(x => itemById[x.id].magazineFor?.includes(gun.id) && x.loaded > 0);
            if (!m) {
                core.log(s, 'Carry and fill a compatible spare magazine before reloading.');
                return s;
            }
            const previous = gun.loaded;
            if (!s.debug && p.id !== 'player' && s.party[0].inventory.includes(m) && previous > m.loaded && core.weight(s.party[0]) + itemById[itemById[gun.id].ammo].weight * (previous - m.loaded) > core.capacity(s.party[0])) {
                core.log(s, 'Inventory cannot accept the retained cartridges from this magazine exchange.');
                return s;
            }
            gun.loaded = m.loaded;
            m.loaded = previous;
            if (s.combat)
                core.resolveReloadTurn(s);
            else
                advanceWorld(s, 2);
            decisionTime(s, 2);
            recordPartyLosses(s);
            core.log(s, 'Exchanged the compatible magazine; remaining rounds stay in the removed magazine.');
            return s;
        }
    }
    if (s.inventoryMode === 'unified' && ['equip', 'unequip', 'transfer', 'store', 'retrieve', 'load-cargo', 'unload-cargo'].includes(cmd.type)) {
        const p = core.person(s, cmd.person || 'player'), owner = s.party.find(person => person.inventory.some(x => x.uid === cmd.uid));
        if (cmd.type === 'unequip') {
            const uid = p.equipment[cmd.slot];
            if (uid)
                moveItem(s, { type: 'move-item', from: p.id, to: 'inventory', uid });
            return s;
        }
        const from = cmd.type === 'retrieve' ? 'base' : cmd.type === 'unload-cargo' ? 'cargo' : owner?.id || 'inventory', to = cmd.type === 'equip' ? p.id : cmd.type === 'transfer' ? cmd.to : cmd.type === 'store' ? 'base' : cmd.type === 'load-cargo' ? 'cargo' : 'inventory';
        const row = container(s, from)?.items.find(x => x.uid === cmd.uid);
        if (!row)
            return s;
        const slot = cmd.type === 'equip' ? cmd.slot : cmd.type === 'transfer' && to !== 'player' ? itemById[row.id].slot : undefined;
        const moved = moveItem(s, { ...cmd, from, to, slot });
        if (moved && ['equip', 'load-cargo', 'unload-cargo'].includes(cmd.type)) {
            const elapsed = cmd.type === 'equip' ? 3 : 5;
            advanceWorld(s, elapsed);
            decisionTime(s, elapsed);
        }
        return s;
    }
    if (cmd.type === 'claim-loot') {
        takeLoot(s, cmd.uid);
        return s;
    }
    if (cmd.type === 'move-item') {
        moveItem(s, cmd);
        return s;
    }
    if (['craft', 'boil'].includes(cmd.type)) {
        core.log(s, 'Player crafting has been removed. Obtain prepared supplies through trade and services.');
        return s;
    }
    if (cmd.type === 'repair' || cmd.type === 'vehicle-repair') {
        if (core.merchantType(s) !== 'mechanic' || s.cash < 180) {
            core.log(s, 'Visit a repair workshop with ₽180 for professional maintenance.');
            return s;
        }
        const x = cmd.type === 'repair' ? core.person(s, cmd.person || 'player').inventory.find(x => x.uid === cmd.uid) : s.vehicle?.location === s.location ? s.vehicle : null;
        if (!x)
            return s;
        s.cash -= 180;
        x.condition = Math.min(100, x.condition + 25);
        advanceWorld(s, 60);
        core.log(s, 'A mechanic completes paid maintenance.');
        return s;
    }
    if (cmd.type === 'camp') {
        if (s.shelters.includes(s.location) || s.cash < 80)
            return s;
        s.cash -= 80;
        s.shelters.push(s.location);
        s.storage[s.location] = [];
        advanceWorld(s, 60);
        core.log(s, 'Established a concealed temporary camp; local danger still applies.');
        return s;
    }
    if (cmd.type === 'base') {
        if (s.cash < 650 || s.bases[s.location] && !s.bases[s.location].abandoned)
            return s;
        s.cash -= 650;
        s.bases[s.location] = { level: 1, condition: 100, threat: false, abandoned: false, facilities: ['accommodation', 'storage'] };
        if (!s.shelters.includes(s.location))
            s.shelters.push(s.location);
        s.storage[s.location] ||= [];
        advanceWorld(s, 180);
        core.log(s, 'Established a permanent base with accommodation and storage.');
        return s;
    }
    if (cmd.type === 'upgrade-base') {
        const b = s.bases[s.location];
        if (!b || b.abandoned || b.threat || s.cash < 300 || b.level >= 4)
            return s;
        s.cash -= 300;
        b.level++;
        b.facilities.push(['', '', 'medical room', 'watch post', 'warehouse'][b.level]);
        advanceWorld(s, 120);
        core.log(s, 'Local workers improve the base.');
        return s;
    }
    if (cmd.type === 'repair-base') {
        const b = s.bases[s.location];
        if (!b || b.abandoned || b.threat || s.cash < 200)
            return s;
        s.cash -= 200;
        b.condition = Math.min(100, b.condition + 40);
        advanceWorld(s, 120);
        core.log(s, 'Local workers restore damaged base facilities.');
        return s;
    }
    if (cmd.type === 'base-response') {
        const b = s.bases[s.location];
        if (!b || !b.threat)
            return s;
        if (cmd.action === 'defend') {
            b.condition -= s.profile.skills.combat >= 4 ? 15 : 35;
            s.health -= 8;
            core.log(s, 'You defend the base. Facilities sustain damage.');
        }
        else {
            const store = s.storage[s.location] || [];
            let moved = 0;
            for (const x of [...store]) {
                const current = s.party[0].inventory.reduce((n, x) => n + itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0), 0), mass = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
                if ((s.debug || current + mass <= core.capacity(s.party[0])) && moved < 2) {
                    store.splice(store.indexOf(x), 1);
                    s.party[0].inventory.push(x);
                    moved++;
                }
            }
            b.condition -= 40;
            b.abandoned = true;
            s.shelters = s.shelters.filter(id => id !== s.location);
            core.log(s, 'Evacuated a limited portion of storage. The damaged base is abandoned; establish another refuge.');
        }
        b.threat = false;
        if (b.condition <= 0) {
            b.condition = 0;
            b.abandoned = true;
            b.facilities = [];
            s.shelters = s.shelters.filter(id => id !== s.location);
            for (const x of s.storage[s.location] || [])
                x.condition = Math.max(5, x.condition - 25);
            core.log(s, 'The base is structurally lost. Remaining stores are damaged but retained for recovery after rebuilding.');
        }
        advanceWorld(s, 60);
        return s;
    }
    if (cmd.type === 'shared-transfer' && s.inventoryMode === 'unified') {
        moveItem(s, { ...cmd, from: cmd.direction === 'deposit' ? cmd.person || 'player' : 'inventory', to: 'inventory' });
        return s;
    }
    if (cmd.type === 'shared-transfer') {
        const p = core.person(s, cmd.person || 'player');
        const from = cmd.direction === 'deposit' ? p.inventory : s.shared, to = cmd.direction === 'deposit' ? s.shared : p.inventory, x = from.find(x => x.uid === cmd.uid);
        if (!x)
            return s;
        const mass = itemById[x.id].weight * x.qty + (itemById[x.id].ammo ? itemById[itemById[x.id].ammo].weight * x.loaded : 0);
        if (cmd.direction === 'withdraw' ? core.weight(p) + mass > core.capacity(p) : s.shared.reduce((n, x) => n + itemById[x.id].weight * x.qty, 0) + mass > 40)
            return s;
        for (const slot of Object.keys(p.equipment))
            if (p.equipment[slot] === x.uid)
                delete p.equipment[slot];
        from.splice(from.indexOf(x), 1);
        to.push(x);
        return s;
    }
    if (cmd.type === 'investigate') {
        const lead = sideLeads[cmd.id];
        if (!lead || s.quests[cmd.id] !== 1)
            return s;
        if (s.location !== lead.location || lead.site && s.site !== lead.site || lead.item && !core.quantity(s, lead.item)) {
            core.log(s, 'Follow the location and supply requirements in the journal.');
            return s;
        }
        if (lead.item)
            core.remove(s, lead.item);
        s.quests[cmd.id] = 2;
        s.cash += lead.reward;
        s.rep.civilian += 2;
        if (cmd.id === 'specialist') {
            s.discoveredMerchants.push('kheda');
            core.log(s, 'Private trader discovered.');
        }
        advanceWorld(s, 30);
        core.log(s, 'Completed side story: ' + lead.title + '. ' + lead.note);
        return s;
    }
    if (cmd.type === 'story') {
        const stage = s.quests['main-reconnect'] || 1, story = currentStory(s);
        if (stage < 4) {
            const lead = story.stage;
            if (s.location !== lead.location || lead.items?.some(([id, n]) => core.quantity(s, id) < n)) {
                core.log(s, 'Main-story requirements: ' + lead.text);
                return s;
            }
            for (const [id, n] of lead.items || [])
                core.remove(s, id, n);
            s.quests['main-reconnect'] = stage + 1;
            s.rep.civilian += 2;
            advanceWorld(s, 30);
            core.log(s, stage === 3 ? 'Your background story reaches its conclusion. Choose a future or continue exploring.' : story.title + ': ' + lead.text + ' The contact confirms your next lead.');
        }
        else if (cmd.ending) {
            s.ending = cmd.ending === 'leave' ? 'A road out: you help the household reach refuge.' : s.rep.civilian >= 10 ? 'A place to stay: trusted neighbors rebuild a shared home.' : 'A solitary settlement: survival has left relationships damaged.';
            s.speed = 0;
            core.log(s, s.ending);
        }
        return s;
    }
    if (cmd.type === 'site')
        s.merchantId = 'local';
    const before = s.time, combat = s.combat ? core.clone(s.combat) : null;
    s = upgrade(core.act(s, cmd));
    if (s.activity && s.time > before || cmd.type === 'choice' || cmd.type === 'combat') {
        decisionTime(s, s.time - before);
        if (s.profile.skills.medical >= 4 && s.bleeding)
            s.bleeding = Math.max(0, s.bleeding - .1);
    }
    if (combat && cmd.type === 'combat' && !s.combat && s.battle && combat.encounterId === s.battle.id) {
        const result = s.lastCombat || combat;
        s.battle.personnel = core.clone(result.personnel || []);
        s.battle.resolution = result.resolution;
        s.battle.finished = ['eliminated', 'enemy-surrender'].includes(result.resolution || '');
        s.battle.retreated = !s.battle.finished || s.dead;
        if (s.battle.finished && !s.dead) {
            s.battle.loot = completedLoot(s, s.battle);
            s.lootOpen = false;
        }
    }
    recordPartyLosses(s);
    if (cmd.type === 'talk' && cmd.npc === 'kheda' && cmd.topic !== 'decline' && !s.discoveredMerchants.includes('kheda'))
        s.discoveredMerchants.push('kheda');
    if (cmd.type === 'talk' && s.time > before) {
        s.trust[cmd.npc] = (s.trust[cmd.npc] || 0) + 1;
        if (s.profile.skills.social >= 4)
            s.rep.civilian += 1;
    }
    if (s.time > before)
        for (const [id, b] of Object.entries(s.bases))
            if (!b.abandoned && !b.threat && core.random(s) < (s.time - before) / 1440 * locationById[id].danger * .2) {
                b.threat = true;
                core.log(s, `A warning arrives: your base in ${locationById[id].name} is threatened.`);
                s.speed = 0;
            }
    enforceRules(s);
    return s;
}
export function encode(s) { const saved = syncWallet(core.clone(s)); delete saved.combatFireCue; return JSON.stringify({ schema: 'stranded-chechnya-campaign', version: 2, state: saved }); }
export function decode(raw) { const save = JSON.parse(raw); if (save.schema === 'stranded-chechnya') {
    const legacy = upgrade(core.deserialize(raw));
    if (legacy.dead)
        throw new Error('This campaign has ended permanently.');
    return legacy;
} if (save.schema !== 'stranded-chechnya-campaign' || save.version !== 2)
    throw new Error('Incompatible campaign.'); const s = save.state; delete s.combatFireCue; if (!s || typeof s.campaignId !== 'string' || !s.profile || !s.profile.skills || !Array.isArray(s.shared) || !Array.isArray(s.claimed) || !Array.isArray(s.fallen))
    throw new Error('Damaged campaign metadata.'); if (typeof s.debug !== 'boolean' || typeof s.debugUsed !== 'boolean' || s.debug && !s.debugUsed || !Number.isFinite(s.speed) || ![0, 1, 3, 5, 10].includes(s.speed) || !s.profile.name || typeof s.profile.name !== 'string' || !Number.isFinite(s.profile.age) || s.profile.age < 18 || s.profile.age > 75 || skillNames.some(k => !Number.isFinite(s.profile.skills[k]) || s.profile.skills[k] < 1 || s.profile.skills[k] > 6))
    throw new Error('Invalid character or debug metadata.'); if (s.debugUsed !== s.campaignId.startsWith('debug-') || Object.values(s.profile.skills).reduce((n, v) => n + v, 0) > 20)
    throw new Error('Inconsistent debug identity or skill allocation.'); if (s.activity?.eventId && !eventById[s.activity.eventId])
    throw new Error('Invalid scheduled decision.'); if (s.pending && !eventById[s.pending])
    throw new Error('Invalid saved encounter.'); if (s.inventoryMode !== undefined && s.inventoryMode !== 'unified')
    throw new Error('Invalid inventory mode.'); const rawIds = [...s.party.flatMap((p) => p.inventory), ...s.shared, ...Object.values(s.storage).flat(), ...(s.vehicle?.cargo || [])].map((x) => x.uid); if (new Set(rawIds).size !== rawIds.length)
    throw new Error('Duplicate inventory identities.'); for (const x of s.shared)
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || !itemById[x.id].ammo && x.loaded !== 0)
        throw new Error('Invalid legacy shared supplies.'); validateExpansion(s); upgrade(s); core.deserialize(core.serialize(s)); if (s.dead)
    throw new Error('This campaign has ended permanently.'); for (const x of s.shared)
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || x.qty < 1 || !Number.isInteger(x.qty) || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || !itemById[x.id].ammo && x.loaded !== 0 || typeof x.uid !== 'string')
        throw new Error('Invalid shared supplies.'); const containers = [...s.party.flatMap((p) => p.inventory), ...Object.values(s.storage).flat(), ...s.shared, ...s.vehicle?.cargo || []]; if (new Set(containers.map(x => x.uid)).size !== containers.length)
    throw new Error('Duplicate inventory identities.'); if (s.target && (!traffic.some(t => t.id === s.target.id) || !Number.isInteger(s.target.count) || s.target.count < 1))
    throw new Error('Invalid target encounter.'); if (s.activity && (!Number.isFinite(s.activity.remaining) || s.activity.remaining < 0 || !Array.isArray(s.activity.path) || s.activity.path.some((id) => !locationById[id])))
    throw new Error('Invalid activity.'); if (new Set(s.party.map((p) => p.id)).size !== s.party.length || s.party.some((p) => p.id !== 'player' && !npcs.some(n => n.id === p.id) && !/^recruit-\d+$|^mission-soldier-\d+$/.test(p.id)))
    throw new Error('Invalid persistent companion identity.'); const portrait = s.profile.portrait; if (portrait && !playerPortraits.some(p => p.id === portrait))
    throw new Error('Invalid player portrait.'); if (!backgrounds.some(b => b.id === s.profile.background))
    throw new Error('Invalid background.'); const unclaimed = [...(s.battle?.loot || []), ...Object.values(s.battlefields || {}).flatMap((b) => b.loot || [])]; for (const x of unclaimed) {
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || typeof x.uid !== 'string' || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || (itemById[x.id].slot || itemById[x.id].category === 'Magazine') && x.qty !== 1)
        throw new Error('Invalid battlefield loot.');
} const allIds = [...containers, ...unclaimed].map(x => x.uid); if (new Set(allIds).size !== allIds.length)
    throw new Error('Duplicate battlefield inventory identities.'); if (s.activity && (s.activity.nextAt !== undefined && !Number.isFinite(s.activity.nextAt) || s.activity.eventId && !eventById[s.activity.eventId] || s.activity.kind === 'service' && !s.activity.completion))
    throw new Error('Invalid scheduled decision.'); if (s.target && (!Number.isInteger(s.target.variant) || s.target.variant < 0 || s.target.variant >= (lootVariants[s.target.id]?.length || 5) || !Array.isArray(s.target.personnel) || s.target.personnel.length !== s.target.count || s.target.personnel.some((p) => typeof p.id !== 'string' || !Number.isFinite(p.health) || p.health < 0 || p.health > 55 || !['hostile', 'incapacitated', 'surrendered', 'escaped', 'recruited'].includes(p.status))))
    throw new Error('Invalid encounter personnel or cargo variant.'); if (s.party.some((p) => p.activeWeaponSlot && !['primary', 'sidearm'].includes(p.activeWeaponSlot)))
    throw new Error('Invalid active weapon slot.'); if (s.target?.threatStep && !['choose', 'failed', 'reward'].includes(s.target.threatStep))
    throw new Error('Invalid threat stage.'); if (s.target?.threatStep === 'reward' && !s.target.offer)
    throw new Error('Missing promised reward.'); if (s.tradeOpen !== undefined && typeof s.tradeOpen !== 'boolean')
    throw new Error('Invalid trading window state.'); if (s.recentTrades && (!Array.isArray(s.recentTrades) || s.recentTrades.length > 128 || new Set(s.recentTrades).size !== s.recentTrades.length || s.recentTrades.some((id) => typeof id !== 'string')))
    throw new Error('Invalid transaction ledger.'); for (const m of Object.values(s.merchant))
    if (m.cash !== undefined && (!Number.isFinite(m.cash) || m.cash < 0))
        throw new Error('Invalid trader cash balance.'); if (s.eventStage && (!s.pending || s.eventStage.eventId !== s.pending || !eventById[s.pending]?.stages?.some((st) => st.id === s.eventStage.stage)))
    throw new Error('Invalid event stage.'); if (s.target?.inventory)
    for (const x of s.target.inventory)
        if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || typeof x.uid !== 'string')
            throw new Error('Invalid target manifest.'); if (s.target?.rewardManaging !== undefined && typeof s.target.rewardManaging !== 'boolean' || s.target?.rewardManaging && s.target.threatStep !== 'reward')
    throw new Error('Invalid reward review state.'); if (s.target?.threatResult && (typeof s.target.threatResult.success !== 'boolean' || typeof s.target.threatResult.message !== 'string'))
    throw new Error('Invalid threat result.'); if (s.target?.offer) {
    const o = s.target.offer, row = s.target.inventory?.find((x) => o.uid ? x.uid === o.uid : x.id === o.id);
    if (o.cash !== undefined && (!Number.isInteger(o.cash) || o.cash <= 0 || o.cash > (s.target.cash || 0)) || o.id !== undefined && (!row || row.id !== o.id || !Number.isInteger(o.qty) || o.qty < 1 || o.qty > row.qty))
        throw new Error('Invalid target offer.');
    if (o.info !== undefined && o.info !== true || o.cash === undefined && o.id === undefined && o.info !== true)
        throw new Error('Invalid target offer.');
} if (s.target?.cash !== undefined && (!Number.isInteger(s.target.cash) || s.target.cash < 0))
    throw new Error('Invalid target funds.'); if (s.ambush && (!positionById[s.ambush.position] || s.ambush.city !== positionById[s.ambush.position].cityId || !Number.isFinite(s.ambush.quality) || s.ambush.mine && s.ambush.mine.id !== 'pmn3'))
    throw new Error('Invalid ambush state.'); if (s.roamingPopup && (!traderById[s.roamingPopup.id] || s.roamingPopup.city !== s.location) || s.roamingVisit && !traderById[s.roamingVisit.id])
    throw new Error('Invalid roaming trader.'); return upgrade(s); }
