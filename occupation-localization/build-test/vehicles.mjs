import { english } from './messages.mjs';
import { items, itemById, locationById } from './data.mjs';
import { selectedTrader, traderStatus } from './economy.mjs';
import { advanceWorld } from './rules.mjs';
import { traffic } from './traffic.mjs';
import * as core from './engine.mjs';
export const vehicleModels = () => items.filter(i => i.category === english("phrase.a62394ba4acc97") && i.vehicleSpec);
export const specFor = (v) => itemById[typeof v === 'string' ? v : v?.id || '']?.vehicleSpec;
export const edgeKey = (a, b) => [a, b].sort().join(':');
export const gameMinutesForElapsed = (elapsedMs, speed, secondsPerHour = 6) => Math.max(0, elapsedMs) / 1000 * 60 / secondsPerHour * speed;
export function vehicleDefaults(s) {
    s.ownedVehicles ||= [];
    s.vehicleOffers ||= [];
    s.vehicleAcquisitions ||= [];
    s.vehicleConsidered ||= [];
    s.vehicleTransactions ||= [];
    s.vehicleRestrictions ||= {};
    s.completedJourneys ||= [];
    s.travelSecondsPerHour ??= 6;
    s.selectedVehicle ??= null;
    if (s.vehicle) {
        const v = s.vehicle;
        v.id = v.id === 'lada' ? 'vehicle-lada2106' : v.id;
        if (!v.uid && specFor(v))
            v.capacity = specFor(v).cargoKg;
        v.uid ||= 'owned-vehicle-' + ++s.serial;
        v.status ||= 'parked';
        v.control ??= true;
        v.lastRiskAt ??= s.time;
        const index = s.ownedVehicles.findIndex(x => x.uid === v.uid);
        if (index < 0)
            s.ownedVehicles.push(v);
        else
            s.ownedVehicles[index] = v;
        s.selectedVehicle ||= v.uid;
    }
    syncVehicle(s);
    const a = s.activity;
    if (a?.kind === 'travel') {
        a.origin ||= a.path[0] || s.location;
        a.destination ||= a.path.at(-1) || s.location;
        a.mode ||= a.vehicle ? 'owned' : 'foot';
        a.vehicleId ||= a.vehicle ? s.vehicle?.uid : undefined;
        a.totalMinutes ??= (a.elapsedMinutes || 0) + a.remaining;
        a.elapsedMinutes ||= 0;
        a.legKm ??= a.path[a.cursor + 1] ? core.distance(s.location, a.path[a.cursor + 1]) * 1.25 : 0;
        a.legDistanceRemaining ??= a.legKm;
        a.totalKm ??= a.path.slice(1).reduce((n, to, i) => n + core.distance(a.path[i], to) * 1.25, 0);
        a.travelStatus ||= a.interrupted ? 'interrupted' : s.speed ? 'travelling' : 'paused';
    }
}
export function syncVehicle(s) { s.vehicle = s.ownedVehicles.find(v => v.uid === s.selectedVehicle) || null; }
export function vehicleHere(s, v) { if (!v || v.location !== s.location || !v.control || ['stolen', 'destroyed', 'abandoned'].includes(v.status || ''))
    return false; if (!v.position || v.position.km < .0001)
    return true; const a = s.activity; return !!s.roadPosition && v.position.from === s.roadPosition.from && v.position.to === s.roadPosition.to && Math.abs(v.position.km - s.roadPosition.km) < .01 || a?.kind === 'travel' && v.position.from === a.path[a.cursor] && v.position.to === a.path[a.cursor + 1] && Math.abs(v.position.km - ((a.legKm || 0) - (a.legDistanceRemaining || 0))) < .01; }
export function vehicleUsability(s, v) { const spec = specFor(v); if (!v || !spec)
    return english("phrase.b908bbfd227d8c"); if (!vehicleHere(s, v))
    return english("phrase.609e59710dba2b"); if (v.condition <= 25)
    return english("phrase.4c889dfee256d5"); if (v.fuel <= 0)
    return english("phrase.b13cb5f2ef912e"); if (s.party.length + (s.activity?.passengers || 0) > spec.passengers)
    return english("phrase.6fa6238870a6a2"); if (v.id === 'vehicle-btr80' && s.party.length < 3)
    return english("phrase.784383f2616f52"); return ''; }
export function legPlan(s, from, to, v, rideModel) { const km = core.distance(from, to) * 1.25, mountain = locationById[from].terrain === 'mountain' || locationById[to].terrain === 'mountain', weather = [english("phrase.a6d20aa6a4c73f"), english("phrase.14394e978d84aa"), english("phrase.4f946da92e825d")].includes(s.weather) ? 1.4 : 1, siege = to === 'grozny' && core.year(s) === 1999 ? 1.5 : 1, sp = specFor(v || rideModel), factor = sp ? Math.min(sp.terrain[locationById[from].terrain] ?? 0, sp.terrain[locationById[to].terrain] ?? 0) : 1, load = core.weight(s.party[0]) / core.capacity(s.party[0]) > .8 ? .85 : 1, speed = sp ? sp.roadSpeed * factor * Math.max(.35, (v?.condition ?? 75) / 100) : (mountain ? 2.4 : 4.2) * load, mins = speed > 0 ? km / speed * 60 * weather * siege : Infinity, cargo = v ? v.cargo.reduce((n, x) => n + itemById[x.id].weight * x.qty, 0) : 0, fuelPerKm = sp ? sp.litresPerKm * (factor < .7 ? 1.45 : 1) * (weather > 1 ? 1.1 : 1) * (1 + Math.min(.2, cargo / Math.max(1, sp.cargoKg) * .2)) : 0; return { km, minutes: mins, speed: speed / weather / siege, fuelPerKm, fuel: km * fuelPerKm, passable: factor > 0, danger: locationById[to].danger }; }
export function vehiclePath(s, to, v, rideModel, excluded = '') { if (!s.discovered.includes(to) || to === s.location)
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
        if (!open.has(next))
            continue;
        const edge = edgeKey(node, next);
        if (edge === excluded || s.roads[edge]?.until > s.time || (v || rideModel) && s.vehicleRestrictions[edge]?.until > s.time)
            continue;
        const r = legPlan(s, node, next, v, rideModel);
        if (!r.passable)
            continue;
        const cost = costs[node] + r.minutes * (1 + r.danger * .2);
        if (cost < (costs[next] ?? Infinity)) {
            costs[next] = cost;
            prev[next] = node;
        }
    }
} return []; }
export function travelPlan(s, to, mode = 'auto') { const v = mode === 'foot' ? null : mode === 'auto' ? s.vehicle : s.ownedVehicles.find(v => v.uid === mode); const issue = v ? vehicleUsability(s, v) : '', use = !!v && !issue, path = vehiclePath(s, to, use ? v : null); if (!path.length)
    return null; const legs = path.slice(1).map((next, i) => legPlan(s, path[i], next, use ? v : null)), fuel = legs.reduce((n, r) => n + r.fuel, 0); if (mode === 'auto' && use && v.fuel + 1e-8 < fuel) {
    const walk = travelPlan(s, to, 'foot');
    return walk ? { ...walk, reason: english("phrase.d025782eb52973") } : null;
} const reason = issue || (use && v.fuel + 1e-8 < fuel ? english("phrase.20cd044ab2291d") : ''); return { path, minutes: legs.reduce((n, r) => n + r.minutes, 0), km: legs.reduce((n, r) => n + r.km, 0), fuel, vehicle: use, vehicleId: use ? v.uid : undefined, reason, legs }; }
export function setupLeg(s, a, keepDistance = false) { const v = a.mode === 'owned' ? s.ownedVehicles.find(v => v.uid === a.vehicleId) : null, next = a.path[a.cursor + 1]; if (!next)
    return; const r = legPlan(s, s.location, next, v, a.mode === 'ride' ? a.rideModel : undefined); a.legKm = keepDistance ? a.legKm ?? r.km : r.km; a.legDistanceRemaining = keepDistance ? a.legDistanceRemaining ?? r.km : r.km; a.legRemaining = r.minutes * (a.legDistanceRemaining / r.km); a.fuelPerKm = r.fuelPerKm; a.remaining = a.legRemaining; for (let i = a.cursor + 1; i < a.path.length - 1; i++)
    a.remaining += legPlan(s, a.path[i], a.path[i + 1], v, a.mode === 'ride' ? a.rideModel : undefined).minutes; a.totalMinutes = (a.elapsedMinutes || 0) + a.remaining; a.endAt = s.time + a.remaining; }
export function movementLimit(s, a) { if (a.kind !== 'travel' || a.mode !== 'owned')
    return Infinity; const v = s.ownedVehicles.find(v => v.uid === a.vehicleId); if (!v || !v.control || ['stolen', 'destroyed', 'abandoned'].includes(v.status || '') || v.condition <= 25)
    return 0; const kmPerMinute = (a.backtrackMinutes || 0) > 0 ? (a.backtrackKm || 0) / Math.max(.000001, a.backtrackMinutes) : (a.legDistanceRemaining || 0) / Math.max(.000001, a.legRemaining); return v.fuel / Math.max(.000001, (a.fuelPerKm || 0) * kmPerMinute); }
export function moveTravel(s, a, minutes) { if (a.kind !== 'travel')
    return; if ((a.backtrackMinutes || 0) > 0) {
    const moved = minutes * (a.backtrackKm || 0) / a.backtrackMinutes;
    a.backtrackKm = Math.max(0, (a.backtrackKm || 0) - moved);
    a.backtrackMinutes = Math.max(0, a.backtrackMinutes - minutes);
    a.distanceTravelled = (a.distanceTravelled || 0) + moved;
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
    if (s.roadPosition)
        s.roadPosition.km = a.backtrackKm;
    if (v) {
        v.fuel = Math.max(0, v.fuel - moved * (a.fuelPerKm || 0));
        if (v.position)
            v.position.km = a.backtrackKm;
        v.status = 'driving';
    }
    if (a.backtrackMinutes < .000001) {
        a.backtrackMinutes = 0;
        a.backtrackKm = 0;
        s.roadPosition = null;
        if (v)
            delete v.position;
    }
    return;
} const distance = Math.min(a.legDistanceRemaining || 0, minutes * (a.legDistanceRemaining || 0) / Math.max(.000001, a.legRemaining)); a.legDistanceRemaining = Math.max(0, (a.legDistanceRemaining || 0) - distance); a.distanceTravelled = (a.distanceTravelled || 0) + distance; a.travelStatus = 'travelling'; s.roadPosition = { from: a.path[a.cursor], to: a.path[a.cursor + 1], km: a.recoveryVehicle ? (a.recoveryStartKm || 0) + ((a.recoveryTargetKm || 0) - (a.recoveryStartKm || 0)) * (1 - (a.legDistanceRemaining || 0) / Math.max(.000001, a.legKm || 0)) : (a.legKm || 0) - (a.legDistanceRemaining || 0) }; if (a.mode === 'owned') {
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
    if (v) {
        v.fuel = Math.max(0, v.fuel - distance * (a.fuelPerKm || 0));
        v.condition = Math.max(0, v.condition - distance * .006);
        v.status = 'driving';
        v.position = { from: a.path[a.cursor], to: a.path[a.cursor + 1], km: (a.legKm || 0) - (a.legDistanceRemaining || 0) };
        v.location = s.location;
    }
} syncVehicle(s); }
export function stopTravel(s, a, kind, reason, until) { a.obstacle = { kind, reason, edge: edgeKey(s.location, a.path[a.cursor + 1] || s.location), until, payable: kind === 'roadblock' && /roadblock|checkpoint|guard|barrier/i.test(reason) }; a.interrupted = true; a.travelStatus = kind === 'fuel' || kind === 'mechanical' ? 'stranded' : 'interrupted'; s.speed = 0; const v = s.ownedVehicles.find(v => v.uid === a.vehicleId); if (v && v.status === 'driving')
    v.status = 'parked'; core.log(s, reason); }
export function checkTravel(s, a) { if (a.kind !== 'travel')
    return true; if (a.obstacle)
    return false; const next = a.path[a.cursor + 1]; if (!next)
    return true; const edge = edgeKey(s.location, next); if (s.roads[edge]?.until > s.time) {
    stopTravel(s, a, 'roadblock', s.roads[edge].reason, s.roads[edge].until);
    return false;
} if (a.mode === 'owned') {
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId), r = legPlan(s, s.location, next, v);
    if (!r.passable || s.vehicleRestrictions[edge]?.until > s.time) {
        stopTravel(s, a, 'terrain', english("phrase.d3221c6a6b9c27"));
        return false;
    }
    if (!v || v.condition <= 25) {
        stopTravel(s, a, 'mechanical', english("phrase.e16e1d71bd449d"));
        return false;
    }
    if (v.fuel <= .000001) {
        stopTravel(s, a, 'fuel', english("phrase.d9f702a2250382"));
        return false;
    }
    const issue = vehicleUsability(s, v);
    if (issue) {
        stopTravel(s, a, 'control', issue);
        return false;
    }
} return true; }
export function finishTravel(s, a) { if (s.completedJourneys.includes(a.id))
    return; s.completedJourneys.push(a.id); s.lastJourney = { id: a.id, origin: a.origin || a.path[0], destination: a.destination || s.location, mode: a.mode || 'foot', elapsed: a.elapsedMinutes || 0, total: a.totalMinutes || 0, status: 'arrived' }; const v = s.ownedVehicles.find(v => v.uid === a.vehicleId); if (v) {
    v.status = 'parked';
    v.location = s.location;
    delete v.position;
} if (!a.recoveryVehicle)
    s.roadPosition = null; if (a.recoveryVehicle) {
    const recovery = s.ownedVehicles.find(v => v.uid === a.recoveryVehicle);
    if (recovery && !['stolen', 'destroyed'].includes(recovery.status || '')) {
        recovery.status = 'parked';
        recovery.control = true;
        s.selectedVehicle = recovery.uid || null;
        core.log(s, english("phrase.527942b5625a38"));
    }
} syncVehicle(s); core.log(s, english("phrase.6b73ef06ec0a6d", { p0: locationById[s.location].name })); }
export function ownVehicle(s, model, source, condition, fuel, location = s.location) { const spec = specFor(model); if (!spec || s.vehicleAcquisitions.includes(source))
    return undefined; const v = { id: model, uid: 'owned-vehicle-' + ++s.serial, condition: Math.max(0, Math.min(100, condition)), fuel: Math.max(0, Math.min(spec.fuelCapacity, fuel)), location, cargo: [], capacity: spec.cargoKg, control: true, status: 'parked', lastRiskAt: s.time, source, position: location === s.location && s.roadPosition ? { ...s.roadPosition } : undefined }; s.ownedVehicles.push(v); s.vehicleAcquisitions.push(source); s.selectedVehicle = s.activity?.kind === 'travel' && s.activity.mode === 'owned' ? s.activity.vehicleId : v.uid; syncVehicle(s); core.log(s, english("phrase.3ca980937b444b", { p0: itemById[model].name })); return v; }
export function makeVehicleOffer(s, model, source, capture = false) { if (!specFor(model) || s.vehicleOffers.some(o => o.source === source) || s.vehicleAcquisitions.includes(source))
    return; const sp = specFor(model); s.vehicleOffers.push({ id: 'vehicle-offer-' + ++s.serial, model, source, location: s.location, condition: 20 + Math.floor(core.random(s) * 61), fuel: Math.min(sp.fuelCapacity, 1 + Math.floor(core.random(s) * 12)), locked: !capture && core.random(s) < .3, disputed: !capture && core.random(s) < .15, claimed: false, expires: s.time + 3 * 1440, position: s.roadPosition ? { ...s.roadPosition } : undefined }); core.log(s, english("phrase.886e76dcea6f8f", { p0: itemById[model].name })); }
export function vehiclePulse(s) {
    for (const v of s.ownedVehicles) {
        if (['stolen', 'destroyed'].includes(v.status || ''))
            continue;
        const beingDriven = s.activity?.kind === 'travel' && s.activity.mode === 'owned' && s.activity.vehicleId === v.uid && !s.activity.interrupted && s.speed > 0;
        if (beingDriven) {
            v.lastRiskAt = s.time;
            continue;
        }
        if (s.time - (v.lastRiskAt ?? s.time) < 360)
            continue;
        const elapsed = s.time - (v.lastRiskAt ?? s.time);
        v.lastRiskAt = s.time;
        const attended = vehicleHere(s, v);
        if (attended)
            continue;
        const loc = locationById[v.location], secure = ['nazran', 'slep'].includes(v.location) || s.bases[v.location]?.facilities.includes(english("phrase.55fcbbd9db1cb7")), rate = (v.status === 'abandoned' || v.position?.km?.valueOf() ? .055 : .012) * (1 + loc.danger) * (secure ? .2 : 1) * (v.id === 'vehicle-btr80' ? 1.3 : 1), chance = Math.min(.25, 1 - Math.exp(-rate * elapsed / 1440));
        if (core.random(s) < chance) {
            v.status = 'stolen';
            v.control = false;
            core.log(s, english("phrase.33ee7798179d8d", { p0: itemById[v.id].name }));
        }
    }
    syncVehicle(s);
    const b = s.battle;
    if (b?.finished && !b.retreated && ['eliminated', 'enemy-surrender'].includes(b.resolution || '') && !s.vehicleConsidered.includes(b.id)) {
        s.vehicleConsidered.push(b.id);
        const target = traffic.find(t => t.id === b.target), model = target?.faction !== 'civilian' && /UAZ-469|UAZ-452/i.test(target?.vehicle || '') ? (target.vehicle.includes('452') ? 'vehicle-uaz452' : 'vehicle-uaz469') : target?.id === 'command-uaz' ? 'vehicle-uaz469' : target?.id === 'convoy' ? 'vehicle-btr80' : null;
        if (model && core.random(s) < (model === 'vehicle-btr80' ? .035 : .18))
            makeVehicleOffer(s, model, english("phrase.33062dbc9defa3", { p0: b.id }), true);
    }
}
export function vehicleEvent(s, kind) {
    const a = s.activity;
    if (kind === 'discovery')
        return;
    if (kind === 'ride')
        return;
    if (kind === 'ride-offer') {
        if (!a || a.kind !== 'travel')
            return;
        const destination = locationById[s.location].links.find(id => s.discovered.includes(id) && !s.roads[edgeKey(s.location, id)]?.until) || a.path[a.cursor + 1];
        s.rideOffer = { id: 'ride-' + ++s.serial, destination, model: 'vehicle-uaz452', faction: 'civilian', price: 70, accepted: false, offered: false, paid: false };
        return;
    }
    if (!a || a.kind !== 'travel')
        return;
    if (kind === 'obstruction') {
        const edge = edgeKey(s.location, a.path[a.cursor + 1]), terrain = a.mode === 'owned' && ['mountain', 'forest'].includes(locationById[a.path[a.cursor + 1]].terrain) && core.random(s) < .3;
        if (terrain) {
            s.vehicleRestrictions[edge] = { until: s.time + 1440, reason: english("phrase.b557aa66b41b03") };
            stopTravel(s, a, 'terrain', english("phrase.81be7645e02ce1"));
        }
        else {
            s.roads[edge] = { until: s.time + 120, reason: english("phrase.f8eb8296a024b8") };
            stopTravel(s, a, 'roadblock', english("phrase.8fee2ec0e05820"), s.time + 120);
        }
        return;
    }
    if (kind === 'mechanical' && a.mode === 'owned') {
        const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
        if (!v)
            return;
        const roll = core.random(s);
        v.condition = roll < .55 ? Math.max(30, v.condition - 12) : Math.min(20, v.condition);
        stopTravel(s, a, 'mechanical', v.condition > 25 ? english("phrase.02956eae6515a6") : english("phrase.3174be9c29b0aa"));
    }
}
export function vehicleEffect(s, key) { if (key === 'discovery') {
    makeVehicleOffer(s, 'vehicle-uaz469', english("phrase.644ac0081be8fb", { p0: s.pending }));
    return;
} if (['ride', 'obstruction', 'mechanical'].includes(key)) {
    if (key === 'ride' && !s.rideOffer)
        vehicleEvent(s, 'ride-offer');
    return;
} if (key === 'lada') {
    ownVehicle(s, 'vehicle-lada2106', english("phrase.60327bef8f1f49", { p0: s.pending }), 55, 4);
    return;
} const a = s.activity; if (!a || a.kind !== 'travel')
    return; if (key === 'road-clear') {
    if (a.obstacle?.kind === 'roadblock') {
        delete s.roads[a.obstacle.edge];
        delete a.obstacle;
    }
} if (key === 'road-negotiate') {
    if (a.obstacle?.kind === 'roadblock' && (s.debug || core.random(s) < .3 + s.profile.skills.negotiation * .07)) {
        delete s.roads[a.obstacle.edge];
        delete a.obstacle;
        s.rep.civilian += 1;
    }
    else
        core.log(s, english("phrase.a58fcbda7dc11d"));
} if (key === 'slow' && a.mode === 'owned') {
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
    if (v && v.condition > 25) {
        delete a.obstacle;
        setupLeg(s, a, true);
    }
} if (key === 'passenger' && a.mode === 'owned') {
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
    if (s.party.length + (a.passengers || 0) < specFor(v).passengers) {
        a.passengers = (a.passengers || 0) + 1;
        a.passengerDestination = a.path[a.cursor + 1];
        s.quests[english("phrase.01b75ea374ade1", { p0: a.id })] = 1;
        core.log(s, english("phrase.92d83a0e87f04f", { p0: locationById[a.passengerDestination].name }));
    }
    return;
} if (['mine-damage', 'ambush-damage'].includes(key) && a.mode === 'owned') {
    const v = s.ownedVehicles.find(v => v.uid === a.vehicleId);
    if (!v || !v.control)
        return;
    const armored = v.id === 'vehicle-btr80';
    if (core.random(s) > (key === 'mine-damage' ? Math.min(.06, locationById[s.location].danger * .04) : armored ? .045 : .14)) {
        core.log(s, english("phrase.eac9ed9cfbc3bb"));
        return;
    }
    const roll = core.random(s);
    if (roll < (armored ? .6 : .4))
        core.log(s, english("phrase.eac9ed9cfbc3bb"));
    else if (roll < (armored ? .94 : .85)) {
        v.condition = Math.max(5, v.condition - 25);
        if (v.condition <= 25)
            stopTravel(s, a, 'mechanical', english("phrase.743bed4564ce18"));
    }
    else if (roll < .995) {
        v.condition = 15;
        stopTravel(s, a, 'mechanical', english("phrase.088add918493d6"));
    }
    else {
        v.condition = 0;
        v.status = 'destroyed';
        v.control = false;
        stopTravel(s, a, 'mechanical', english("phrase.f443146c86ff8a"));
    }
} }
export function vehicleCommand(s, cmd, start) {
    if (!['vehicle-select', 'vehicle-park', 'vehicle-abandon', 'vehicle-recover', 'vehicle-refuel', 'refuel', 'vehicle-repair', 'vehicle-claim', 'vehicle-unlock', 'route-resolve', 'ride-request', 'ride-accept', 'ride-decline', 'vehicle-escape', 'buy-vehicle'].includes(cmd.type))
        return false;
    if (s.dead || s.ending)
        return true;
    const q = s.activity, v = cmd.uid ? s.ownedVehicles.find(v => v.uid === cmd.uid) : s.vehicle, sp = specFor(v);
    if (cmd.type === 'vehicle-select') {
        if (s.activity || s.pending || s.combat || s.target || s.outcome || s.tradeOpen)
            return true;
        if (v && v.location === s.location && v.control && !['stolen', 'destroyed', 'abandoned'].includes(v.status || '')) {
            s.selectedVehicle = v.uid;
            syncVehicle(s);
        }
        return true;
    }
    if (cmd.type === 'vehicle-escape') {
        if (!v || vehicleUsability(s, v) || q?.obstacle || s.pending || !s.target && !s.combat)
            return true;
        const threat = s.target?.count || s.combat?.count || 1, chance = Math.max(.08, Math.min(.85, .5 + v.condition * .002 + (v.id === 'vehicle-btr80' ? .08 : 0) - threat * .04 - locationById[s.location].danger * .12));
        advanceWorld(s, 5);
        v.fuel = Math.max(0, v.fuel - (sp?.litresPerKm || .1) * .5);
        if (s.debug || core.random(s) < chance) {
            if (s.target) {
                s.resolved[s.target.encounterId] = core.day(s);
                s.target = null;
            }
            if (s.combat) {
                s.combat.resolution = 'escape';
                s.lastCombat = core.clone(s.combat);
                s.combat = null;
            }
            if (s.battle) {
                s.battle.finished = false;
                s.battle.retreated = true;
                s.battle.loot = [];
            }
            s.personnelDialogue = null;
            s.speed = 0;
            if (q)
                q.interrupted = true;
            core.log(s, english("phrase.b4a4f3c2ce8cb6"));
        }
        else
            core.log(s, english("phrase.2ee62cd1242607"));
        return true;
    }
    if (s.pending || s.combat || s.target || s.outcome || s.personnelDialogue || s.hunt || s.intelligence.pendingCall)
        return true;
    if (cmd.type === 'ride-request') {
        const o = s.rideOffer;
        if (!o || o.offered)
            return true;
        const paid = cmd.paid === true;
        if (paid && s.cash < o.price) {
            core.log(s, english("phrase.2ce81270430645"));
            return true;
        }
        o.offered = true;
        advanceWorld(s, 5);
        const chance = Math.max(.05, Math.min(.9, .24 + (paid ? .3 : 0) + s.profile.skills.social * .04 + Math.max(-.2, Math.min(.12, s.rep.civilian * .004)) - locationById[s.location].danger * .15));
        o.accepted = s.debug || core.random(s) < chance;
        o.paid = paid;
        core.log(s, o.accepted ? english("phrase.1eb20caa25d49e", { p0: locationById[o.destination].name }) : english("phrase.2d9ecac94f9c4d"));
        return true;
    }
    if (cmd.type === 'ride-decline') {
        s.rideOffer = null;
        return true;
    }
    if (cmd.type === 'ride-accept') {
        const o = s.rideOffer;
        if (!o?.accepted || cmd.to && cmd.to !== o.destination || o.paid && s.cash < o.price)
            return true;
        if (s.vehicle && q?.mode === 'owned') {
            s.vehicle.status = 'abandoned';
            s.vehicle.control = false;
            s.vehicle.abandonedAt = s.time;
        }
        if (q)
            s.activity = null;
        const destination = o.destination;
        if (start(s, destination, 'ride', { rideModel: o.model, elapsedMinutes: q?.elapsedMinutes || 0, totalKm: undefined, origin: q?.origin || s.location })) {
            if (o.paid)
                s.cash -= o.price;
            s.rideOffer = null;
        }
        return true;
    }
    if (cmd.type === 'vehicle-claim' || cmd.type === 'vehicle-unlock') {
        const o = s.vehicleOffers.find(o => o.id === cmd.id);
        if (!o || o.claimed || o.location !== s.location || o.position && (!s.roadPosition || o.position.from !== s.roadPosition.from || o.position.to !== s.roadPosition.to || Math.abs(o.position.km - s.roadPosition.km) > .01) || o.expires <= s.time || s.vehicleAcquisitions.includes(o.source))
            return true;
        if (cmd.type === 'vehicle-unlock') {
            const t = selectedTrader(s);
            if (o.locked && t?.specialty === 'tools' && traderStatus(s, t).accessible && s.cash >= 150) {
                s.cash -= 150;
                o.locked = false;
                advanceWorld(s, 20);
            }
            return true;
        }
        if (o.locked || o.disputed && s.rep.civilian < 8) {
            core.log(s, english("phrase.af02592b96b0e2"));
            return true;
        }
        if (o.source.startsWith(english("phrase.6516af620c324a")) && !s.debug && core.random(s) > .7) {
            o.claimed = true;
            core.log(s, english("phrase.7e315b972500ee"));
            return true;
        }
        o.claimed = true;
        ownVehicle(s, o.model, o.source, o.condition, o.fuel);
        advanceWorld(s, 15);
        return true;
    }
    if (cmd.type === 'buy-vehicle') {
        const t = selectedTrader(s), stock = core.stock(s);
        if (!t || !traderStatus(s, t).accessible || !stock['vehicle-lada2106']) {
            core.log(s, english("phrase.a8e3b859940c44"));
            return true;
        }
        Object.assign(s, core.act(s, { type: 'buy', id: 'vehicle-lada2106', qty: 1, transactionId: cmd.transactionId }));
        return true;
    }
    if (cmd.type === 'route-resolve') {
        if (!q || q.kind !== 'travel')
            return true;
        const issue = q.obstacle;
        if (cmd.action === 'foot') {
            const current = s.ownedVehicles.find(v => v.uid === q.vehicleId);
            if (current) {
                if (!['stolen', 'destroyed'].includes(current.status || ''))
                    current.status = 'abandoned';
                current.control = false;
                current.abandonedAt = s.time;
                current.lastRiskAt = s.time;
            }
            q.mode = 'foot';
            q.vehicle = false;
            delete q.vehicleId;
            if (issue?.kind !== 'roadblock')
                delete q.obstacle;
            setupLeg(s, q, true);
            q.interrupted = true;
            q.travelStatus = 'paused';
            s.speed = 0;
            syncVehicle(s);
            return true;
        }
        if (!issue)
            return true;
        if (cmd.action === 'wait' && issue.kind === 'roadblock') {
            advanceWorld(s, Math.min(120, Math.max(1, (issue.until || s.time + 60) - s.time)));
            if (s.roads[issue.edge]?.until <= s.time) {
                delete s.roads[issue.edge];
                delete q.obstacle;
            }
            return true;
        }
        if (['pay', 'negotiate'].includes(cmd.action) && issue.kind === 'roadblock') {
            if (!issue.payable) {
                core.log(s, english("phrase.4e613a96b0ee12"));
                return true;
            }
            if (cmd.action === 'pay') {
                if (s.cash < 80)
                    return true;
                s.cash -= 80;
                advanceWorld(s, 10);
                delete s.roads[issue.edge];
                delete q.obstacle;
            }
            else {
                advanceWorld(s, 15);
                vehicleEffect(s, 'road-negotiate');
            }
            return true;
        }
        if (cmd.action === 'slow' && issue.kind === 'mechanical') {
            vehicleEffect(s, 'slow');
            return true;
        }
        if (cmd.action === 'detour') {
            const currentVehicle = s.ownedVehicles.find(v => v.uid === q.vehicleId);
            if (q.mode === 'owned' && vehicleUsability(s, currentVehicle)) {
                core.log(s, english("phrase.8b02d2fc265755"));
                return true;
            }
            const current = q.mode === 'owned' ? s.ownedVehicles.find(v => v.uid === q.vehicleId) : null, path = vehiclePath(s, q.destination, current, q.mode === 'ride' ? q.rideModel : undefined, issue.edge);
            if (path.length) {
                const back = (q.legKm || 0) - (q.legDistanceRemaining || 0);
                q.path = path;
                q.cursor = 0;
                delete q.obstacle;
                q.planned = false;
                delete q.nextAt;
                delete q.eventId;
                setupLeg(s, q);
                if (back > .001) {
                    q.backtrackKm = back;
                    q.backtrackMinutes = back / Math.max(1, legPlan(s, path[0], path[1], current).speed) * 60;
                    q.remaining += q.backtrackMinutes;
                    q.totalMinutes = (q.elapsedMinutes || 0) + q.remaining;
                }
                q.interrupted = true;
                q.travelStatus = 'paused';
                s.speed = 0;
                core.log(s, english("phrase.8824d34eb8ad59"));
            }
            else
                core.log(s, english("phrase.d43522227bc69f"));
            return true;
        }
        return true;
    }
    if (cmd.type === 'vehicle-recover') {
        if (!v || v.location !== s.location || ['stolen', 'destroyed'].includes(v.status || '')) {
            core.log(s, english("phrase.e4287df24e03bb"));
            return true;
        }
        if (v.position && v.position.km > .001 && !(s.roadPosition?.from === v.position.from && s.roadPosition.to === v.position.to && Math.abs(s.roadPosition.km - v.position.km) < .01)) {
            if (s.activity) {
                core.log(s, english("phrase.19edc7a72d7631"));
                return true;
            }
            const destination = v.position.to;
            start(s, destination, 'foot', { recoveryVehicle: v.uid, destination: s.location });
            return true;
        }
        v.status = 'parked';
        v.control = true;
        delete v.abandonedAt;
        s.selectedVehicle = v.uid;
        syncVehicle(s);
        core.log(s, english("phrase.44e86b88a68cbc"));
        return true;
    }
    if (cmd.type === 'vehicle-park' || cmd.type === 'vehicle-abandon') {
        if (!v || !vehicleHere(s, v))
            return true;
        v.status = cmd.type === 'vehicle-abandon' ? 'abandoned' : 'parked';
        v.control = cmd.type !== 'vehicle-abandon';
        v.abandonedAt = s.time;
        v.lastRiskAt = s.time;
        if (q?.kind === 'travel' && q.vehicleId === v.uid) {
            q.mode = 'foot';
            q.vehicle = false;
            delete q.vehicleId;
            delete q.obstacle;
            setupLeg(s, q, true);
            q.interrupted = true;
            q.travelStatus = 'paused';
            s.speed = 0;
        }
        return true;
    }
    if (cmd.type === 'refuel' || cmd.type === 'vehicle-refuel') {
        if (q?.kind === 'travel' && s.speed > 0) {
            core.log(s, english("phrase.1ff3d2b76a6aeb"));
            return true;
        }
        if (!v || !sp || !vehicleHere(s, v))
            return true;
        const tx = cmd.transactionId;
        if (tx && s.vehicleTransactions.includes(tx))
            return true;
        const litres = Math.min(Number.isInteger(cmd.litres) && cmd.litres > 0 ? cmd.litres : 1, Math.floor(sp.fuelCapacity - v.fuel), core.quantity(s, sp.fuelId));
        if (litres <= 0) {
            core.log(s, english("phrase.4bd05a85b113a0"));
            return true;
        }
        core.remove(s, sp.fuelId, litres);
        v.fuel += litres;
        if (tx)
            s.vehicleTransactions.push(tx);
        advanceWorld(s, 5);
        if (q?.obstacle?.kind === 'fuel') {
            delete q.obstacle;
            q.interrupted = true;
            q.travelStatus = 'paused';
        }
        return true;
    }
    if (cmd.type === 'vehicle-repair') {
        const t = selectedTrader(s);
        if (!v || !vehicleHere(s, v) || v.position?.km || t?.specialty !== 'tools' || !traderStatus(s, t).accessible || s.cash < 180) {
            core.log(s, english("phrase.e93e13621e436d"));
            return true;
        }
        s.cash -= 180;
        v.condition = Math.min(100, v.condition + 30);
        advanceWorld(s, 60);
        if (q?.obstacle?.kind === 'mechanical' && v.condition > 25) {
            delete q.obstacle;
            setupLeg(s, q, true);
        }
        return true;
    }
    return true;
}
export function validateVehicles(s) { if (s.ownedVehicles === undefined)
    return; if (!Array.isArray(s.ownedVehicles) || !Array.isArray(s.vehicleOffers) || !Array.isArray(s.vehicleAcquisitions) || !Array.isArray(s.completedJourneys) || !Array.isArray(s.vehicleConsidered) || !Array.isArray(s.vehicleTransactions) || !Number.isFinite(s.travelSecondsPerHour) || s.travelSecondsPerHour < 1 || s.travelSecondsPerHour > 60)
    throw new Error(english("phrase.bd19d56e9de0b1")); if (new Set(s.ownedVehicles.map(v => v.uid)).size !== s.ownedVehicles.length || new Set(s.vehicleAcquisitions).size !== s.vehicleAcquisitions.length || new Set(s.completedJourneys).size !== s.completedJourneys.length)
    throw new Error(english("phrase.519963f69f51b3")); const cargoIds = new Set(s.party.flatMap(p => p.inventory).concat(Object.values(s.storage).flat()).map(x => x.uid)); for (const v of s.ownedVehicles) {
    const sp = specFor(v);
    if (!sp || !v.uid || !locationById[v.location] || !Number.isFinite(v.condition) || v.condition < 0 || v.condition > 100 || !Number.isFinite(v.fuel) || v.fuel < 0 || v.fuel > sp.fuelCapacity || !['parked', 'driving', 'abandoned', 'stolen', 'destroyed'].includes(v.status || '') || typeof v.control !== 'boolean' || !Array.isArray(v.cargo) || v.capacity !== sp.cargoKg)
        throw new Error(english("phrase.b28106743be25d"));
    if (v.position && (!locationById[v.position.from]?.links.includes(v.position.to) || v.position.from !== v.location || !Number.isFinite(v.position.km) || v.position.km < 0 || v.position.km > core.distance(v.position.from, v.position.to) * 1.25 + .001))
        throw new Error(english("phrase.d558ba05405bd2"));
    for (const x of v.cargo) {
        if (cargoIds.has(x.uid) || typeof x.uid !== 'string' || !itemById[x.id] || itemById[x.id].category === english("phrase.a62394ba4acc97") || itemById[x.id].year > core.year(s) || !Number.isInteger(x.qty) || x.qty < 1 || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > core.magazineSize(x.id) || !itemById[x.id].ammo && x.loaded !== 0)
            throw new Error(english("phrase.376f3bcc0c58ee"));
        cargoIds.add(x.uid);
    }
} if (s.vehicle?.uid) {
    const active = s.ownedVehicles.find(v => v.uid === s.vehicle.uid);
    if (!active || s.selectedVehicle !== active.uid || ['id', 'fuel', 'condition', 'capacity', 'status', 'control'].some(k => active[k] !== s.vehicle[k]) || JSON.stringify(active.cargo) !== JSON.stringify(s.vehicle.cargo) || JSON.stringify(active.position) !== JSON.stringify(s.vehicle.position))
        throw new Error(english("phrase.d39b62468a497c"));
} if (s.roadPosition && (!locationById[s.roadPosition.from]?.links.includes(s.roadPosition.to) || s.roadPosition.from !== s.location || !Number.isFinite(s.roadPosition.km) || s.roadPosition.km < 0 || s.roadPosition.km > core.distance(s.roadPosition.from, s.roadPosition.to) * 1.25 + .001))
    throw new Error(english("phrase.a215c596f89fd1")); if (new Set(s.vehicleOffers.map(o => o.id)).size !== s.vehicleOffers.length || new Set(s.vehicleOffers.map(o => o.source)).size !== s.vehicleOffers.length)
    throw new Error(english("phrase.2af64a6f738e53")); if (s.selectedVehicle !== null && !s.ownedVehicles.some(v => v.uid === s.selectedVehicle))
    throw new Error(english("phrase.a50af8f441893d")); for (const o of s.vehicleOffers)
    if (!specFor(o.model) || !locationById[o.location] || !o.id || !o.source || !Number.isFinite(o.condition) || o.condition < 0 || o.condition > 100 || !Number.isFinite(o.fuel) || o.fuel < 0 || o.fuel > specFor(o.model).fuelCapacity || !Number.isFinite(o.expires) || typeof o.claimed !== 'boolean' || typeof o.locked !== 'boolean' || typeof o.disputed !== 'boolean')
        throw new Error(english("phrase.bd1260abc100ce")); if (s.rideOffer && (!specFor(s.rideOffer.model) || !locationById[s.rideOffer.destination] || !Number.isFinite(s.rideOffer.price) || s.rideOffer.price < 0))
    throw new Error(english("phrase.40839b36f8e6b6")); if (s.activity?.kind === 'travel') {
    const a = s.activity;
    for (const value of [a.legDistanceRemaining, a.legKm, a.totalMinutes, a.elapsedMinutes])
        if (value !== undefined && (!Number.isFinite(value) || value < 0))
            throw new Error(english("phrase.93b0fc68b0c6b2"));
    if (a.mode === 'owned' && !s.ownedVehicles.some(v => v.uid === a.vehicleId))
        throw new Error(english("phrase.c56d3b0d08a0fb"));
    if (a.mode === 'ride' && !specFor(a.rideModel))
        throw new Error(english("phrase.9234d7088ba12e"));
} }
