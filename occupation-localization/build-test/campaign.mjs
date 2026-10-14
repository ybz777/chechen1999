import { english, literal, captureMessages, restoreMessages } from './messages.mjs';
import { recordCombatEffect } from './combatAudio.mjs';
import { openTrader } from './trading.mjs';
import { migrateAmmunition } from './ammunitionMigration.mjs';
import { specFor, edgeKey, vehicleDefaults, syncVehicle, vehicleCommand, vehiclePulse, vehiclePath, travelPlan, legPlan, setupLeg, movementLimit, moveTravel, checkTravel, finishTravel, validateVehicles, vehicleEvent, vehicleEffect, gameMinutesForElapsed } from './vehicles.mjs';
import { intelligenceDefaults, intelligencePulse, intelligenceCommand, validateIntelligence, nextIntelligenceAt, acquirePhoneContact } from './intelligence.mjs';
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
import { itemById, locationById } from './data.mjs';
import { events, eventById } from './events.mjs';
import * as core from './engine.mjs';
export function fresh(profile, startYear = 1999, seed = Date.now() >>> 0) { const load = startingLoadout(profile, startYear, profile.loadoutSeed ?? seed), b = load.bg, s = upgrade(core.newGame(startYear, seed)); s.profile = core.clone(profile); s.profile.loadoutSeed = profile.loadoutSeed ?? seed; s.debug = !!profile.debug; s.profile.portrait ||= playerPortraits[0].id; s.profile.route = b.route; s.history = []; s.party[0].name = profile.name.trim() || english("phrase.51b40c9947e473"); s.location = b.location; s.site = locationById[b.location].sites[0]; s.cash = load.cash; s.rep = { ...s.rep, ...load.rep }; s.party[0].inventory = []; s.party[0].equipment = {}; core.add(s, load.bagId, 1, 90); s.party[0].equipment.backpack = s.party[0].inventory[0].uid; for (const [id, n] of Object.entries(load.goods))
    if (id !== load.bagId)
        core.add(s, id, n, itemById[id].category === english("phrase.1710782c5d15b9") ? load.weaponCondition : 90); for (const x of s.party[0].inventory) {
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
export function upgrade(state) { const s = state; if (s.ammunitionSchema !== 1)
    migrateAmmunition(s); s.version = core.VERSION; s.campaignId ||= `campaign-${s.seed}-${s.time}-${s.serial}`; s.profile ||= defaultProfile(); s.profile.portrait ||= playerPortraits[0].id; s.activity ||= null; s.speed ||= 0; s.debug ||= false; s.debugUsed ||= false; s.shared ||= []; s.fallen ||= []; s.bases ||= {}; s.target ||= null; s.battle ||= null; s.claimed ||= []; s.ending ||= null; s.trust ||= {}; s.roads ||= {}; s.merchantId ||= 'local'; s.discoveredMerchants ||= ['local']; s.lootOpen ||= false; s.battlefields ||= {}; s.ambush ||= null; s.ambushHistory ||= {}; s.roamingPopup ||= null; s.roamingVisit ||= null; s.traderCooldowns ||= {}; s.recentTrades ||= []; s.tradeOpen ||= false; if (s.activity?.kind === 'wait') {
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
    s.target.threatResult = { success: true, message: english("phrase.3da4759ea10c68") };
    s.lootOpen = true;
}
else if (s.target?.demanded && !s.target.threatStep) {
    s.target.threatStep = 'failed';
    s.target.threatResult = { success: false, message: english("phrase.a6155a68c37117") };
} intelligenceDefaults(s); vehicleDefaults(s); squadDefaults(s); retaliationDefaults(s); return syncWallet(unifyInventory(s)); }
export const blocked = (s) => !!(s.intelligence?.pendingCall || s.personnelDialogue || s.hunt || s.pending || s.combat || s.outcome || s.target || s.dead || s.ending || s.lootOpen || s.roamingPopup || s.tradeOpen);
export function pathTo(s, to) { return vehiclePath(s, to); }
export function journey(s, to, mode = 'auto') { return travelPlan(s, to, mode); }
export function beginJourney(s, to, mode = 'auto', extra = {}) {
    if (s.activity || blocked(s))
        return false;
    let r = travelPlan(s, to, mode);
    if (mode === 'ride') {
        if (s.party.length > specFor(extra.rideModel).passengers)
            return false;
        const path = vehiclePath(s, to, null, extra.rideModel);
        if (!path.length)
            return false;
        const legs = path.slice(1).map((id, n) => legPlan(s, path[n], id, null, extra.rideModel));
        r = { path, minutes: legs.reduce((n, l) => n + l.minutes, 0), km: legs.reduce((n, l) => n + l.km, 0), fuel: 0, vehicle: false, vehicleId: undefined, reason: '', legs };
    }
    if (extra.recoveryVehicle) {
        const point = s.ownedVehicles.find(v => v.uid === extra.recoveryVehicle)?.position;
        if (!point || s.roads[edgeKey(point.from, point.to)]?.until > s.time)
            return false;
        const leg = legPlan(s, point.from, point.to);
        r = { path: [point.from, point.to], minutes: leg.minutes, km: leg.km, fuel: 0, vehicle: false, vehicleId: undefined, reason: '', legs: [leg] };
    }
    if (!r || mode !== 'auto' && mode !== 'foot' && mode !== 'ride' && r.reason) {
        core.log(s, r?.reason || english("phrase.40825884151779"));
        return false;
    }
    if (r.vehicle && r.vehicleId) {
        s.selectedVehicle = r.vehicleId;
        syncVehicle(s);
    }
    const first = r.legs[0], point = s.roadPosition, forward = point?.from === s.location && point.to === r.path[1] ? point.km : 0, recover = extra.recoveryVehicle ? s.ownedVehicles.find(v => v.uid === extra.recoveryVehicle).position.km : 0, recoveryStart = extra.recoveryVehicle && point?.from === r.path[0] && point.to === r.path[1] ? point.km : 0, recoveryDistance = Math.abs(recover - recoveryStart), legKm = extra.recoveryVehicle ? recoveryDistance : first.km, legDistance = extra.recoveryVehicle ? recoveryDistance : Math.max(0, first.km - forward), legRemaining = first.minutes * legDistance / first.km, backtrackKm = point && !forward && (!recover || point.to !== r.path[1]) ? point.km : 0, backtrackMinutes = backtrackKm ? backtrackKm / Math.max(1, legPlan(s, point.from, point.to, r.vehicle ? s.vehicle : null, extra.rideModel).speed) * 60 : 0, minutes = (recover ? legRemaining : r.minutes - first.minutes + legRemaining) + backtrackMinutes, elapsed = extra.elapsedMinutes || 0;
    schedule(s, 'travel', minutes, { ...extra, path: r.path, cursor: 0, legRemaining, legKm, legDistanceRemaining: legDistance, totalKm: (recover || r.km - forward) + backtrackKm, totalMinutes: elapsed + minutes, origin: extra.origin || s.location, destination: extra.destination || to, mode: mode === 'ride' ? 'ride' : r.vehicle ? 'owned' : 'foot', vehicle: r.vehicle, vehicleId: r.vehicleId, fuelPerKm: first.fuelPerKm, backtrackKm, backtrackMinutes, ...(extra.recoveryVehicle ? { recoveryStartKm: recoveryStart, recoveryTargetKm: recover } : {}), travelStatus: 'paused', interrupted: true });
    return true;
}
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
    core.log(s, english("phrase.1db13f3e2b4fb7"));
    return;
} s.activity = { id: 'activity-' + ++s.serial, kind, remaining: minutes, legRemaining: minutes, path: [], cursor: 0, interrupted: false, vehicle: false, startedAt: s.time, endAt: s.time + minutes, totalMinutes: minutes, elapsedMinutes: 0, encounters: 0, ...extra }; s.speed = 1; planActivityDecision(s, s.activity); core.log(s, english("phrase.c78bde6703b771", { p0: kind, p1: (minutes / 60).toFixed(1) })); if (kind !== 'travel' || s.debug) {
    s.activity.interrupted = false;
    Object.assign(s, tick(s, minutes));
}
else {
    s.speed = 0;
    s.activity.interrupted = true;
    s.activity.travelStatus = 'paused';
} }
function decisionTime(s, elapsed) { if (s.activity) {
    if (!['travel', 'wait', 'search'].includes(s.activity.kind)) {
        s.activity.remaining = Math.max(0, s.activity.remaining - elapsed);
        s.activity.legRemaining = Math.max(0, s.activity.legRemaining - elapsed);
    }
    else
        s.activity.endAt = (s.activity.endAt || s.time) + elapsed;
    s.activity.interrupted = true;
    if (s.activity.kind === 'travel' && !s.activity.obstacle)
        s.activity.travelStatus = 'interrupted';
    s.activity.planned = false;
    delete s.activity.nextAt;
    delete s.activity.eventId;
    delete s.activity.arrival;
    delete s.activity.hunt;
} s.speed = 0; }
function finish(s) { const a = s.activity; if (a.kind === 'travel')
    finishTravel(s, a); if (a.kind === 'service') {
    s.activity = null;
    s.speed = 0;
    const completing = core.clone(s);
    completing.completing = true;
    const next = command(completing, { ...a.completion, complete: true });
    delete next.completing;
    Object.assign(s, next);
    core.log(s, english("phrase.a7f4aada1e987e"));
    return;
} if (a.kind === 'search') {
    const before = s.party[0].inventory.reduce((n, x) => n + x.qty, 0);
    if (s.location === 'cache' && s.quests.specialist && core.random(s) < .4 && !s.discoveredMerchants.includes('kheda'))
        s.discoveredMerchants.push('kheda');
    s.searched[s.location + ':' + s.site] = core.day(s);
    if (core.random(s) < .35)
        core.loot(s, core.merchantType(s));
    const found = s.party[0].inventory.reduce((n, x) => n + x.qty, 0) > before, local = traderAtSite(s), elapsed = a.elapsedMinutes ?? a.totalMinutes ?? 120;
    s.explorationFeedback = { city: s.location, site: s.site, message: found ? english("phrase.f3ee7c894b0606", { p0: s.history[0].split(' · ').slice(1).join(' · ') }) : a.encounters ? english("phrase.79e33a88393ccb", { p0: a.encounters, p1: elapsed }) : english("phrase.edd8c3d29b7933", { p0: (elapsed === 120 ? '2 hours' : elapsed + ' minutes') }), traderId: local?.id };
    if (local && !found && !a.encounters)
        s.explorationFeedback.message += english("phrase.5436c85591a083");
    core.log(s, s.explorationFeedback.message);
} if (a.kind === 'wait')
    core.log(s, english("phrase.531e5b72ab6abb", { p0: (s.ambush?.visits || 0) })); if (a.kind === 'scout') {
    s.scouted[s.location + ':' + a.target] = core.day(s);
    core.log(s, english("phrase.6b42cee0d78311"));
} if (a.kind === 'rest') {
    s.fatigue = Math.min(100, s.fatigue + 65);
    if (!s.bleeding)
        s.health = Math.min(100, s.health + (s.bases[s.location]?.facilities.includes(english("phrase.802bd336498679")) ? 14 : 6));
} s.activity = null; if (a.kind !== 'idle') {
    s.speed = 0;
    core.log(s, english("phrase.a21f80cb4e2876", { p0: a.kind }));
} }
function tickInternal(original, minutes, bulk = false) {
    const s = upgrade(core.clone(original));
    if (blocked(s) || s.speed === 0 || minutes <= 0)
        return original;
    let budget = Math.min(10080, Math.max(0, minutes));
    while (budget > 0 && !blocked(s) && s.speed > 0) {
        intelligencePulse(s);
        if (blocked(s))
            break;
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
        if (!checkTravel(s, a))
            break;
        const step = Math.min(5, budget, a.remaining, movementLimit(s, a), (a.backtrackMinutes || 0) > 0 ? a.backtrackMinutes : Infinity, Math.max(0, nextIntelligenceAt(s) - s.time), a.kind === 'travel' ? a.legRemaining : Infinity, a.nextAt !== undefined ? Math.max(0, a.nextAt - s.time) : Infinity);
        if (step > 0) {
            const reversing = (a.backtrackMinutes || 0) > 0;
            moveTravel(s, a, step);
            advanceWorld(s, step);
            a.elapsedMinutes = (a.elapsedMinutes || 0) + step;
            a.remaining = Math.max(0, a.remaining - step);
            a.legRemaining = Math.max(0, a.legRemaining - (reversing ? 0 : step));
            if (a.nextAt !== undefined)
                a.arrival = Math.max(0, a.nextAt - s.time);
            budget -= step;
            for (const [id, b] of Object.entries(s.bases))
                if (!b.abandoned && !b.threat && core.random(s) < step / 1440 * locationById[id].danger * (b.facilities.includes(english("phrase.55fcbbd9db1cb7")) ? .1 : .2)) {
                    b.threat = true;
                    core.log(s, english("phrase.8dd9e6255fe9f5", { p0: locationById[id].name }));
                }
        }
        intelligencePulse(s);
        if (s.intelligence.pendingCall) {
            a.interrupted = true;
            s.speed = 0;
            break;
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
                        s.target.notes.push(english("phrase.c18c51165c6123"));
                        if (s.ambush)
                            s.ambush.quality *= .5;
                    }
                    minePassage(s);
                    if (s.ambush)
                        s.ambushHistory[s.ambush.position] = core.clone(s.ambush);
                    if (s.target.personnel.every(p => p.status !== 'hostile')) {
                        commitBattle(s, s.target, true, 'eliminated');
                        s.target = null;
                        s.outcome = { title: english("phrase.842b591d052166"), text: english("phrase.c4128d072115f7"), image: '/art/outcome-victory.png' };
                    }
                    core.log(s, english("phrase.74df7b4415e3c0", { p0: t.title }));
                }
            }
            else if (a.decision === 'roaming' && a.traderId && roamingPool(s).some(t => t.id === a.traderId)) {
                s.roamingPopup = { id: a.traderId, city: s.location };
                s.traderCooldowns[a.traderId] = s.time;
                a.encounters = (a.encounters || 0) + 1;
                core.log(s, english("phrase.6bea63f46d75e8"));
            }
            else if (a.eventId && core.eligible(s, eventById[a.eventId])) {
                s.pending = a.eventId;
                if (eventById[a.eventId].roadKind)
                    vehicleEvent(s, eventById[a.eventId].roadKind);
                delete s.eventStage;
                a.encounters = (a.encounters || 0) + 1;
                core.log(s, english("phrase.8aa5ab83b75893", { p0: eventById[a.eventId].title }));
            }
            delete a.nextAt;
            delete a.arrival;
            if (s.hunt || s.personnelDialogue || s.target || s.pending || s.outcome || s.roamingPopup) {
                a.interrupted = true;
                if (a.kind === 'travel' && !a.obstacle)
                    a.travelStatus = 'interrupted';
                s.speed = 0;
                break;
            }
            a.planned = false;
            planActivityDecision(s, a);
            continue;
        }
        if (a.kind === 'travel' && a.legRemaining <= .000001) {
            if (a.recoveryVehicle) {
                const recovered = s.ownedVehicles.find(v => v.uid === a.recoveryVehicle);
                s.roadPosition = recovered.position;
                finish(s);
                break;
            }
            s.roadPosition = null;
            s.location = a.path[++a.cursor];
            if (a.passengerDestination === s.location && a.passengers) {
                s.rep.civilian += 2;
                s.quests[english("phrase.01b75ea374ade1", { p0: a.id })] = 2;
                a.passengers = 0;
                delete a.passengerDestination;
                core.log(s, english("phrase.e0ab65e654d195"));
            }
            s.merchantId = 'local';
            s.site = locationById[s.location].sites[0];
            if (s.ambush)
                s.ambush.prepared = false;
            s.roamingVisit = null;
            if (a.mode === 'owned') {
                const arrivedVehicle = s.ownedVehicles.find(v => v.uid === a.vehicleId);
                if (arrivedVehicle) {
                    arrivedVehicle.location = s.location;
                    delete arrivedVehicle.position;
                }
            }
            syncVehicle(s);
            core.log(s, english("phrase.687a6afb3f6707", { p0: locationById[s.location].name }));
            if (a.cursor >= a.path.length - 1) {
                finish(s);
                if (bulk && budget > 0 && !blocked(s)) {
                    s.speed = 1;
                    continue;
                }
                break;
            }
            setupLeg(s, a);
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
    vehiclePulse(s);
    intelligencePulse(s);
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
    validateIntelligence(s);
    validateVehicles(s);
    if (s.currencyMode !== undefined && s.currencyMode !== 'wallet')
        throw new Error(english("phrase.849f12d881a9e9"));
    if (s.currencyMode === 'wallet') {
        const money = s.party[0].inventory.filter(x => x.id === 'rubles');
        if (money.length > (s.cash > 0 ? 1 : 0) || money.reduce((n, x) => n + x.qty, 0) !== s.cash)
            throw new Error(english("phrase.d3be06651c87ec"));
    }
    if (s.missions !== undefined && !Array.isArray(s.missions))
        throw new Error(english("phrase.2e20b39f2c52d9"));
    const missions = s.missions || [];
    if (new Set(missions.map(m => m.id)).size !== missions.length || missions.filter(m => ['active', 'return'].includes(m.status)).length > 1)
        throw new Error(english("phrase.a01d5db05cce8e"));
    for (const m of missions)
        if (!/^mission-\d+$/.test(m.id) || !['recon', 'escort', 'assassination', 'ambush', 'attack', 'convoy', 'eliminate', 'support'].includes(m.kind) || !['federal', 'ichkeria', 'local'].includes(m.faction) || !locationById[m.contactCity]?.sites.includes(m.contactSite) || !locationById[m.objectiveCity]?.sites.includes(m.objectiveSite) || !['active', 'return', 'completed', 'abandoned'].includes(m.status) || !Number.isInteger(m.reward) || m.reward < 0 || !Array.isArray(m.temporary) || new Set(m.temporary).size !== m.temporary.length || m.temporary.length > 10)
            throw new Error(english("phrase.a1f223825e26a5"));
    if (personalCount(s) > 8 || s.party.filter(p => p.temporary).length > 10)
        throw new Error(english("phrase.8f4da7a9de069a"));
    for (const p of s.party) {
        if (p.id === 'player')
            continue;
        if (p.temporary && !missions.some(m => m.id === p.temporary && ['active', 'return'].includes(m.status) && m.temporary.includes(p.id)))
            throw new Error(english("phrase.127d9754d572c4"));
        for (const key of ['morale', 'hunger', 'thirst', 'energy'])
            if (p[key] !== undefined && (!Number.isFinite(p[key]) || p[key] < 0 || p[key] > 100))
                throw new Error(english("phrase.4483f9ef7a5ec4"));
        if (p.skills && Object.values(p.skills).some(v => !Number.isInteger(v) || v < 1 || v > 6))
            throw new Error(english("phrase.a206684835c606"));
    }
    if (s.retaliation)
        for (const f of ['federal', 'ichkeria', 'local']) {
            const r = s.retaliation[f];
            if (!r || !Number.isInteger(r.kills) || r.kills < 0 || !Number.isFinite(r.lastHuntAt) || !r.recorded || Object.values(r.recorded).some(n => !Number.isInteger(n) || n < 0) || Object.values(r.recorded).reduce((n, v) => n + v, 0) !== r.kills || r.level !== (r.kills >= 12 ? 3 : r.kills >= 5 ? 2 : r.kills >= 2 ? 1 : 0) || r.hunting !== (r.level >= 2))
                throw new Error(english("phrase.ff27cd00714bba"));
        }
    if (s.hunt && (!['federal', 'ichkeria', 'local'].includes(s.hunt.faction) || !['city', 'road', 'base'].includes(s.hunt.context) || typeof s.hunt.forced !== 'boolean' || typeof s.hunt.kind !== 'string'))
        throw new Error(english("phrase.47cb8e30eee732"));
    if (s.personnelDialogue) {
        const d = s.personnelDialogue;
        if (!['target', 'battle', 'contact'].includes(d.source) || !['opening', 'offers', 'result', 'mission'].includes(d.stage) || !['civilian', 'federal', 'ichkeria', 'local'].includes(d.faction) || !Number.isInteger(d.wage) || d.wage < 0 || d.source === 'target' && !s.target || d.source === 'battle' && !s.battle)
            throw new Error(english("phrase.088d6d869597f8"));
        const owned = [...s.party.flatMap(p => p.inventory), ...Object.values(s.storage).flat(), ...(s.vehicle?.cargo || []), ...(s.target?.inventory || []), ...(s.battle?.loot || [])], ids = new Set(owned.map(x => x.uid));
        const check = (x) => { if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || typeof x.uid !== 'string' || ids.has(x.uid) || (itemById[x.id].slot) && x.qty !== 1)
            throw new Error(english("phrase.b5af1988fda3ae")); ids.add(x.uid); };
        if (d.source === 'contact') {
            for (const x of d.manifest || [])
                check(x);
            for (const x of d.candidate?.inventory || [])
                check(x);
            if (d.people && (!Array.isArray(d.people) || d.people.length < 1 || d.people.length > 10 || d.people.some(p => !Number.isFinite(p.health) || p.health < 0 || p.health > 55 || !['hostile', 'surrendered', 'recruited', 'escaped', 'incapacitated'].includes(p.status))))
                throw new Error(english("phrase.cca198051e50cd"));
        }
        else if (d.manifest || d.people || d.candidate)
            throw new Error(english("phrase.b6f21800f54247"));
    }
}
function recordPartyLosses(s) { for (const p of s.party.slice(1))
    if (p.health <= 0 && !s.fallen.includes(p.id)) {
        s.party[0].inventory.push(...p.inventory);
        p.inventory = [];
        s.fallen.push(p.id);
        core.log(s, english("phrase.b13be8e69e95e2", { p0: literal(p.name) }));
    } s.party = s.party.filter(p => p.id === 'player' || p.health > 0); }
function commandInternal(original, cmd) {
    let s = upgrade(core.clone(original));
    enforceRules(s);
    recordPartyLosses(s);
    if (s.intelligence.pendingCall && !['intel-answer', 'intel-ignore'].includes(cmd.type))
        return s;
    if (cmd.person && !s.party.some(p => p.id === cmd.person)) {
        core.log(s, english("phrase.bff25ae1aaad2f"));
        return s;
    }
    if (!['resume', 'choice', 'roaming-choice', 'open-trade', 'close-trade', 'select-merchant', 'buy', 'sell', 'tick', 'speed'].includes(cmd.type))
        delete s.explorationFeedback;
    if (cmd.type === 'resume') {
        if (blocked(s) || !s.activity)
            return s;
        if (s.activity.kind === 'travel' && s.activity.obstacle) {
            core.log(s, english("phrase.be3fb0d7c2f7c8"));
            return s;
        }
        s.activity.interrupted = false;
        s.speed = 1;
        if (s.activity.kind === 'travel') {
            s.activity.travelStatus = 'travelling';
            if (!s.debug)
                return s;
        }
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
    if (cmd.type === 'travel-clock') {
        if (Number.isFinite(cmd.secondsPerHour) && cmd.secondsPerHour >= 1 && cmd.secondsPerHour <= 60)
            s.travelSecondsPerHour = cmd.secondsPerHour;
        return s;
    }
    if (cmd.type === 'realtime') {
        if (!Number.isFinite(cmd.elapsedMs) || cmd.elapsedMs < 0 || cmd.elapsedMs > 5000)
            return s;
        return tick(s, gameMinutesForElapsed(cmd.elapsedMs, s.speed, s.travelSecondsPerHour));
    }
    if (cmd.type === 'tick')
        return tick(s, cmd.minutes);
    if (cmd.type === 'speed') {
        if (blocked(s) || s.activity?.obstacle)
            return s;
        s.speed = [0, 1, 3, 5, 10].includes(cmd.speed) ? cmd.speed : 0;
        if (s.activity) {
            s.activity.interrupted = !s.speed;
            if (s.activity.kind === 'travel')
                s.activity.travelStatus = s.speed ? 'travelling' : 'paused';
        }
        return s;
    }
    if (cmd.type === 'bulk') {
        if (s.activity?.kind === 'travel' && !s.debug) {
            core.log(s, english("phrase.7c1c3bdadfe548"));
            return s;
        }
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
        core.log(s, s.debug ? english("phrase.5f0b844e6860b3") : english("phrase.41c234138736d4"));
        return s;
    }
    if (cmd.type === 'acknowledge' && s.outcome) {
        s.outcome = null;
        if (s.battle?.finished && !s.battle.retreated && s.battle.loot.length && !s.dead)
            s.lootOpen = true;
        return s;
    }
    if (vehicleCommand(s, cmd, beginJourney))
        return s;
    if (intelligenceCommand(s, cmd))
        return s;
    if (s.intelligence.pendingCall)
        return s;
    if (huntCommand(s, cmd))
        return s;
    if ((!blocked(s) || ['personnel-choice', 'recruit-surrender', 'target-choice'].includes(cmd.type)) && squadCommand(s, cmd))
        return s;
    if (expansionCommand(s, cmd, schedule, decisionTime)) {
        enforceRules(s);
        return s;
    }
    if (blocked(s) && !['choice', 'combat', 'acknowledge', 'target-choice', 'claim-loot', 'move-item', 'close-loot', ...(s.target?.rewardManaging ? ['drop', 'use', 'reload'] : []), ...(s.tradeOpen ? ['buy', 'sell', 'barter', 'merchant-favor', 'ask-hidden'] : [])].includes(cmd.type))
        return s;
    if (s.dead || s.ending)
        return s;
    if (cmd.type === 'cancel') {
        if (s.activity?.kind === 'search')
            s.explorationFeedback = { city: s.location, site: s.site, message: english("phrase.91d941ab300834", { p0: (s.activity.elapsedMinutes || 0) }) };
        if (s.activity?.kind === 'wait' && s.ambush)
            s.ambush.prepared = false;
        if (s.activity?.kind === 'travel') {
            const v = s.ownedVehicles.find(v => v.uid === s.activity.vehicleId);
            if (v && v.status === 'driving')
                v.status = 'parked';
        }
        s.activity = null;
        s.speed = 0;
        return s;
    }
    if (s.activity && !['choice', 'combat', 'acknowledge', 'target-choice', 'claim-loot', 'move-item', ...(s.target?.rewardManaging ? ['drop'] : []), ...(s.speed === 0 ? ['use', 'equip', 'unequip', 'reload', 'shared-transfer', 'transfer', 'refuel', 'load-cargo', 'unload-cargo', ...(s.tradeOpen ? ['buy', 'sell', 'barter', 'merchant-favor', 'ask-hidden'] : [])] : [])].includes(cmd.type)) {
        core.log(s, english("phrase.0ddaf3244ffd6c"));
        return s;
    }
    const durations = { treat: 60, repair: 60, 'vehicle-repair': 60, camp: 60, base: 180, 'upgrade-base': 120, 'repair-base': 120, shelter: 60 };
    if (durations[cmd.type] && !cmd.complete) {
        const cost = { treat: 180, repair: 180, 'vehicle-repair': 180, camp: 80, base: 650, 'upgrade-base': 300, 'repair-base': 200, shelter: 140 }[cmd.type];
        if (s.cash < cost) {
            core.log(s, english("phrase.757bd37af03bec", { p0: cost }));
            return s;
        }
        if (cmd.type === 'repair') {
            const x = core.person(s, cmd.person || 'player').inventory.find(x => x.uid === cmd.uid);
            if (!x || !itemById[x.id].slot || x.condition >= 100) {
                core.log(s, english("phrase.0772b67b559c99"));
                return s;
            }
        }
        const needsMechanic = ['repair', 'vehicle-repair'].includes(cmd.type), needsClinic = cmd.type === 'treat';
        if (needsMechanic && core.merchantType(s) !== 'mechanic' || needsClinic && core.merchantType(s) !== 'medical' && !s.bases[s.location]?.facilities.includes(english("phrase.802bd336498679"))) {
            core.log(s, english("phrase.c5553daf4d7ccd"));
            return s;
        }
        schedule(s, 'service', durations[cmd.type], { completion: cmd });
        return s;
    }
    if (cmd.type === 'travel') {
        if (s.health < 20 || s.fatigue < 12)
            return s;
        beginJourney(s, cmd.to, cmd.mode || 'auto');
        return s;
    }
    if (['search', 'scout', 'wait', 'rest'].includes(cmd.type)) {
        if (cmd.type === 'search' && s.searched[`${s.location}:${s.site}`] === core.day(s)) {
            s.explorationFeedback = { city: s.location, site: s.site, message: english("phrase.257c2c606af082") };
            core.log(s, s.explorationFeedback.message);
            return s;
        }
        if (cmd.type === 'scout' && !availableTraffic(s).some(t => t.id === cmd.target))
            return s;
        if (cmd.type === 'rest' && !s.shelters.includes(s.location) && locationById[s.location].terrain !== 'camp') {
            core.log(s, english("phrase.f4563376ffa6b6"));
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
        const key = english("phrase.96bb2b87c2a38c", { p0: merchant.id });
        if (s.searched[key] === core.day(s)) {
            core.log(s, english("phrase.3d7721038769f2"));
            return s;
        }
        s.searched[key] = core.day(s);
        if (!core.quantity(s, 'water')) {
            core.log(s, english("phrase.3b39db17970018"));
            return s;
        }
        core.remove(s, 'water');
        s.cash += 20;
        s.trust[merchant.npc || merchant.id] = (s.trust[merchant.npc || merchant.id] || 0) + 1;
        s.rep.civilian += 1;
        advanceWorld(s, 30);
        if ((s.trust[merchant.npc || merchant.id] || 0) >= 3) {
            s.quests.specialist = 1;
            core.log(s, english("phrase.c5f4e69504bf8a"));
        }
        else
            core.log(s, english("phrase.23271c500f48f9"));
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
            s.outcome = { title: english("phrase.9913a466ff534b"), text: english("phrase.563f86f5870640"), image: '/art/outcome-victory.png' };
            advanceWorld(s, 1);
            decisionTime(s, 1);
            return s;
        }
    }
    if (cmd.type === 'reload' || cmd.type === 'combat' && cmd.action === 'reload') {
        const p = core.person(s, cmd.person || 'player'), gun = cmd.slot ? core.equipped(p, cmd.slot) : core.activeWeapon(p), item = gun && itemById[gun.id];
        if (!gun || !item?.ammo || gun.loaded >= core.magazineSize(gun.id) || !core.quantity(s, item.ammo, p.id)) {
            core.log(s, english("phrase.d6d27042f12663"));
            return s;
        }
        const n = Math.min(core.magazineSize(gun.id) - gun.loaded, item.reloadRounds || Infinity, core.quantity(s, item.ammo, p.id));
        core.remove(s, item.ammo, n, p.id);
        gun.loaded += n;
        if (item.category === english("phrase.1710782c5d15b9"))
            recordCombatEffect(s, gun.id, 'mechanical', 'reload');
        if (s.combat)
            core.resolveReloadTurn(s);
        else
            advanceWorld(s, 2);
        decisionTime(s, 2);
        recordPartyLosses(s);
        core.log(s, english("phrase.4eb31eb915ac2c", { p0: n }));
        return s;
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
        core.log(s, english("phrase.a2e2b263d06e83"));
        return s;
    }
    if (cmd.type === 'repair' || cmd.type === 'vehicle-repair') {
        if (core.merchantType(s) !== 'mechanic' || s.cash < 180) {
            core.log(s, english("phrase.2c99da33f8f29c"));
            return s;
        }
        const x = cmd.type === 'repair' ? core.person(s, cmd.person || 'player').inventory.find(x => x.uid === cmd.uid) : s.vehicle?.location === s.location ? s.vehicle : null;
        if (!x)
            return s;
        s.cash -= 180;
        x.condition = Math.min(100, x.condition + 25);
        advanceWorld(s, 60);
        core.log(s, english("phrase.541bd9b16505f8"));
        return s;
    }
    if (cmd.type === 'camp') {
        if (s.shelters.includes(s.location) || s.cash < 80)
            return s;
        s.cash -= 80;
        s.shelters.push(s.location);
        s.storage[s.location] = [];
        advanceWorld(s, 60);
        core.log(s, english("phrase.ce4d77b4fe84b0"));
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
        core.log(s, english("phrase.f14489c35a8a2d"));
        return s;
    }
    if (cmd.type === 'upgrade-base') {
        const b = s.bases[s.location];
        if (!b || b.abandoned || b.threat || s.cash < 300 || b.level >= 4)
            return s;
        s.cash -= 300;
        b.level++;
        b.facilities.push(['', '', english("phrase.802bd336498679"), english("phrase.55fcbbd9db1cb7"), 'warehouse'][b.level]);
        advanceWorld(s, 120);
        core.log(s, english("phrase.f591f66ebc38c2"));
        return s;
    }
    if (cmd.type === 'repair-base') {
        const b = s.bases[s.location];
        if (!b || b.abandoned || b.threat || s.cash < 200)
            return s;
        s.cash -= 200;
        b.condition = Math.min(100, b.condition + 40);
        advanceWorld(s, 120);
        core.log(s, english("phrase.2076984e87d7c7"));
        return s;
    }
    if (cmd.type === 'base-response') {
        const b = s.bases[s.location];
        if (!b || !b.threat)
            return s;
        if (cmd.action === 'defend') {
            b.condition -= s.profile.skills.combat >= 4 ? 15 : 35;
            s.health -= 8;
            core.log(s, english("phrase.b07ee09e20da1d"));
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
            core.log(s, english("phrase.2ae25fdd50b883"));
        }
        b.threat = false;
        if (b.condition <= 0) {
            b.condition = 0;
            b.abandoned = true;
            b.facilities = [];
            s.shelters = s.shelters.filter(id => id !== s.location);
            for (const x of s.storage[s.location] || [])
                x.condition = Math.max(5, x.condition - 25);
            core.log(s, english("phrase.f6b8f610fb06ce"));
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
            core.log(s, english("phrase.3247133c4ae0e7"));
            return s;
        }
        if (lead.item)
            core.remove(s, lead.item);
        s.quests[cmd.id] = 2;
        s.cash += lead.reward;
        s.rep.civilian += 2;
        if (cmd.id === 'specialist') {
            s.discoveredMerchants.push('kheda');
            core.log(s, english("phrase.50823bb5ee1572"));
        }
        advanceWorld(s, 30);
        core.log(s, english("phrase.284b488b39ebcc", { p0: lead.title, p1: lead.note }));
        return s;
    }
    if (cmd.type === 'story') {
        const stage = s.quests['main-reconnect'] || 1, story = currentStory(s);
        if (stage < 4) {
            const lead = story.stage;
            if (s.location !== lead.location || lead.items?.some(([id, n]) => core.quantity(s, id) < n)) {
                core.log(s, english("phrase.b65eabd75b15f4", { p0: lead.text }));
                return s;
            }
            for (const [id, n] of lead.items || [])
                core.remove(s, id, n);
            s.quests['main-reconnect'] = stage + 1;
            s.rep.civilian += 2;
            advanceWorld(s, 30);
            core.log(s, stage === 3 ? english("phrase.94a1e54aa03ba1") : english("phrase.550a7038ddb68a", { p0: story.title, p1: lead.text }));
        }
        else if (cmd.ending) {
            s.ending = cmd.ending === 'leave' ? english("phrase.38b62b57ffefd1") : s.rep.civilian >= 10 ? english("phrase.770fd5ded51272") : english("phrase.d3d4a8aac81016");
            s.speed = 0;
            core.log(s, s.ending);
        }
        return s;
    }
    if (cmd.type === 'talk' && cmd.topic === 'phone') {
        if (s.activity || blocked(s) || !npcs.some(n => n.id === cmd.npc) || s.fallen.includes(cmd.npc))
            return s;
        if (acquirePhoneContact(s, cmd.npc)) {
            advanceWorld(s, 20);
            s.trust[cmd.npc] = (s.trust[cmd.npc] || 0) + 1;
        }
        else
            core.log(s, english("phrase.9c0f356265789f"));
        return s;
    }
    if (cmd.type === 'site')
        s.merchantId = 'local';
    const before = s.time, combat = s.combat ? core.clone(s.combat) : null;
    s = upgrade(core.act(s, cmd));
    if (cmd.type === 'combat' && combat && s.activity?.kind === 'travel' && s.activity.vehicle) {
        const incident = english("phrase.2a4cc5f728b836", { p0: (combat.encounterId || s.battle?.id || s.activity.id) });
        if (!s.vehicleConsidered.includes(incident)) {
            s.vehicleConsidered.push(incident);
            vehicleEffect(s, 'ambush-damage');
        }
    }
    if (s.activity && s.time > before || cmd.type === 'choice' || cmd.type === 'combat') {
        decisionTime(s, s.time - before);
        if (s.profile.skills.medical >= 4 && s.bleeding)
            s.bleeding = Math.max(0, s.bleeding - .1);
    }
    if (cmd.type === 'choice' && s.requestedTrader && !s.pending) {
        const request = s.requestedTrader;
        delete s.requestedTrader;
        if (request.city === s.location)
            openTrader(s, request.id, true);
        else {
            s.tradeNotice = english("phrase.c7e4e0b6876200");
            core.log(s, s.tradeNotice);
        }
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
                core.log(s, english("phrase.4102696d157b8f", { p0: locationById[id].name }));
                s.speed = 0;
            }
    enforceRules(s);
    return s;
}
export function encode(s) { const saved = captureMessages(syncWallet(core.clone(s))), messages = saved.localizedMessages; delete saved.localizedMessages; delete saved.requestedTrader; delete saved.combatFireCue; return JSON.stringify({ schema: 'stranded-chechnya-campaign', version: 3, state: saved, ...(messages && Object.keys(messages).length ? { messages } : {}) }); }
export function decode(raw) { const save = JSON.parse(raw); restoreMessages({ localizedMessages: save.messages }); if (save.schema === 'stranded-chechnya') {
    const legacy = upgrade(core.deserialize(raw));
    if (legacy.dead)
        throw new Error(english("phrase.6081f23dd38ee2"));
    return legacy;
} if (save.schema !== 'stranded-chechnya-campaign' || ![2, 3].includes(save.version))
    throw new Error(english("phrase.f38c63c427deb3")); const s = save.state; if (save.version === 2)
    migrateAmmunition(s); if (s && typeof s === 'object') {
    delete s.requestedTrader;
    delete s.combatFireCue;
    if (!Number.isSafeInteger(s.combatAudioSerial) || s.combatAudioSerial < 0)
        delete s.combatAudioSerial;
} if (!s || typeof s.campaignId !== 'string' || !s.profile || !s.profile.skills || !Array.isArray(s.shared) || !Array.isArray(s.claimed) || !Array.isArray(s.fallen))
    throw new Error(english("phrase.5ba24284792d60")); if (typeof s.debug !== 'boolean' || typeof s.debugUsed !== 'boolean' || s.debug && !s.debugUsed || !Number.isFinite(s.speed) || ![0, 1, 3, 5, 10].includes(s.speed) || !s.profile.name || typeof s.profile.name !== 'string' || !Number.isFinite(s.profile.age) || s.profile.age < 18 || s.profile.age > 75 || skillNames.some(k => !Number.isFinite(s.profile.skills[k]) || s.profile.skills[k] < 1 || s.profile.skills[k] > 6))
    throw new Error(english("phrase.185187d01db426")); if (s.debugUsed !== s.campaignId.startsWith('debug-') || Object.values(s.profile.skills).reduce((n, v) => n + v, 0) > 20)
    throw new Error(english("phrase.a7a4f6c4ec8801")); if (s.activity?.eventId && !eventById[s.activity.eventId])
    throw new Error(english("phrase.bb23d992ab4fc8")); if (s.pending && !eventById[s.pending])
    throw new Error(english("phrase.7b48b7e819ff3b")); if (s.inventoryMode !== undefined && s.inventoryMode !== 'unified')
    throw new Error(english("phrase.bfe69acb96a5be")); const rawIds = [...s.party.flatMap((p) => p.inventory), ...s.shared, ...Object.values(s.storage).flat(), ...(s.vehicle?.cargo || [])].map((x) => x.uid); if (new Set(rawIds).size !== rawIds.length)
    throw new Error(english("phrase.cbda36f10adc28")); for (const x of s.shared)
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || !itemById[x.id].ammo && x.loaded !== 0)
        throw new Error(english("phrase.27a962f185513d")); validateExpansion(s); upgrade(s); core.deserialize(core.serialize(s)); if (s.dead)
    throw new Error(english("phrase.6081f23dd38ee2")); for (const x of s.shared)
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || x.qty < 1 || !Number.isInteger(x.qty) || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || !itemById[x.id].ammo && x.loaded !== 0 || typeof x.uid !== 'string')
        throw new Error(english("phrase.f7a83d76cb11f3")); const containers = [...s.party.flatMap((p) => p.inventory), ...Object.values(s.storage).flat(), ...s.shared, ...s.vehicle?.cargo || []]; if (new Set(containers.map(x => x.uid)).size !== containers.length)
    throw new Error(english("phrase.cbda36f10adc28")); if (s.target && (!traffic.some(t => t.id === s.target.id) || !Number.isInteger(s.target.count) || s.target.count < 1))
    throw new Error(english("phrase.ed3cb762934f55")); if (s.activity && (!Number.isFinite(s.activity.remaining) || s.activity.remaining < 0 || !Array.isArray(s.activity.path) || s.activity.path.some((id) => !locationById[id])))
    throw new Error(english("phrase.49796e79f62228")); if (new Set(s.party.map((p) => p.id)).size !== s.party.length || s.party.some((p) => p.id !== 'player' && !npcs.some(n => n.id === p.id) && !/^recruit-\d+$|^mission-soldier-\d+$/.test(p.id)))
    throw new Error(english("phrase.562ea8e589b075")); const portrait = s.profile.portrait; if (portrait && !playerPortraits.some(p => p.id === portrait))
    throw new Error(english("phrase.73b40b3c9d1f1e")); if (!backgrounds.some(b => b.id === s.profile.background))
    throw new Error(english("phrase.d91578a897ffe5")); const unclaimed = [...(s.battle?.loot || []), ...Object.values(s.battlefields || {}).flatMap((b) => b.loot || [])]; for (const x of unclaimed) {
    if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || typeof x.uid !== 'string' || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || (itemById[x.id].slot) && x.qty !== 1)
        throw new Error(english("phrase.e26de662854fe1"));
} const allIds = [...containers, ...unclaimed].map(x => x.uid); if (new Set(allIds).size !== allIds.length)
    throw new Error(english("phrase.e9b7dc41da1a81")); if (s.activity && (s.activity.nextAt !== undefined && !Number.isFinite(s.activity.nextAt) || s.activity.eventId && !eventById[s.activity.eventId] || s.activity.kind === 'service' && !s.activity.completion))
    throw new Error(english("phrase.bb23d992ab4fc8")); if (s.target && (!Number.isInteger(s.target.variant) || s.target.variant < 0 || s.target.variant >= (lootVariants[s.target.id]?.length || 5) || !Array.isArray(s.target.personnel) || s.target.personnel.length !== s.target.count || s.target.personnel.some((p) => typeof p.id !== 'string' || !Number.isFinite(p.health) || p.health < 0 || p.health > 55 || !['hostile', 'incapacitated', 'surrendered', 'escaped', 'recruited'].includes(p.status))))
    throw new Error(english("phrase.0c99662ae8cdd2")); if (s.party.some((p) => p.activeWeaponSlot && !['primary', 'sidearm'].includes(p.activeWeaponSlot)))
    throw new Error(english("phrase.58d0012bd5bbd2")); if (s.target?.threatStep && !['choose', 'failed', 'reward'].includes(s.target.threatStep))
    throw new Error(english("phrase.909e64288af9ab")); if (s.target?.threatStep === 'reward' && !s.target.offer)
    throw new Error(english("phrase.26fbf1bdf15960")); if (s.tradeOpen !== undefined && typeof s.tradeOpen !== 'boolean')
    throw new Error(english("phrase.4aebe4aad323d4")); if (s.recentTrades && (!Array.isArray(s.recentTrades) || s.recentTrades.length > 128 || new Set(s.recentTrades).size !== s.recentTrades.length || s.recentTrades.some((id) => typeof id !== 'string')))
    throw new Error(english("phrase.3e90758dc711ae")); for (const m of Object.values(s.merchant))
    if (m.cash !== undefined && (!Number.isFinite(m.cash) || m.cash < 0))
        throw new Error(english("phrase.0830b71af30f2b")); if (s.eventStage && (!s.pending || s.eventStage.eventId !== s.pending || !eventById[s.pending]?.stages?.some((st) => st.id === s.eventStage.stage)))
    throw new Error(english("phrase.69a4d610c67563")); if (s.target?.inventory)
    for (const x of s.target.inventory)
        if (!itemById[x.id] || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || typeof x.uid !== 'string')
            throw new Error(english("phrase.6e2fde4218c4ea")); if (s.target?.rewardManaging !== undefined && typeof s.target.rewardManaging !== 'boolean' || s.target?.rewardManaging && s.target.threatStep !== 'reward')
    throw new Error(english("phrase.db846075b04cf6")); if (s.target?.threatResult && (typeof s.target.threatResult.success !== 'boolean' || typeof s.target.threatResult.message !== 'string'))
    throw new Error(english("phrase.21c373475c4b6e")); if (s.target?.offer) {
    const o = s.target.offer, row = s.target.inventory?.find((x) => o.uid ? x.uid === o.uid : x.id === o.id);
    if (o.cash !== undefined && (!Number.isInteger(o.cash) || o.cash <= 0 || o.cash > (s.target.cash || 0)) || o.id !== undefined && (!row || row.id !== o.id || !Number.isInteger(o.qty) || o.qty < 1 || o.qty > row.qty))
        throw new Error(english("phrase.d50cbc3c997617"));
    if (o.info !== undefined && o.info !== true || o.cash === undefined && o.id === undefined && o.info !== true)
        throw new Error(english("phrase.d50cbc3c997617"));
} if (s.target?.cash !== undefined && (!Number.isInteger(s.target.cash) || s.target.cash < 0))
    throw new Error(english("phrase.25bb3d36c46c3e")); if (s.ambush && (!positionById[s.ambush.position] || s.ambush.city !== positionById[s.ambush.position].cityId || !Number.isFinite(s.ambush.quality) || s.ambush.mine && s.ambush.mine.id !== 'pmn3'))
    throw new Error(english("phrase.ea9bf851ca24e7")); if (s.roamingPopup && (!traderById[s.roamingPopup.id] || s.roamingPopup.city !== s.location) || s.roamingVisit && !traderById[s.roamingVisit.id])
    throw new Error(english("phrase.13816d6819bc90")); restoreMessages(s); return upgrade(s); }
