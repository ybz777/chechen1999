import { english, literal } from './messages.mjs';
import { drawHistorical, acquisitionFor } from './distribution.mjs';
import { factions, locationById, npcs } from './data.mjs';
import { traffic } from './traffic.mjs';
import * as core from './engine.mjs';
import { advanceWorld } from './rules.mjs';
import { personnelManifest, makeTeammate, civilianTeammate, factionPortrait } from './personnel.mjs';
export const PERSONAL_LIMIT = 8;
export const personalCount = (s) => s.party.filter(p => !p.temporary).length;
export const recruitableContacts = ['seda', 'umar', 'boris', 'ilya'];
export const missionTypes = [
    { id: 'recon', title: english("phrase.ba7fab765c72db"), text: english("phrase.a7fbc721131574"), combat: false, squad: false },
    { id: 'escort', title: english("phrase.c2ffc4e0ff886b"), text: english("phrase.127ea14e90aead"), combat: false, squad: true },
    { id: 'assassination', title: english("phrase.e35a76f651769f"), text: english("phrase.f15c02d339de42"), combat: true, squad: false },
    { id: 'ambush', title: english("phrase.2b30a6e40557ef"), text: english("phrase.c1cd0ca3fd6c18"), combat: true, squad: true },
    { id: 'attack', title: english("phrase.16a2574ee607e1"), text: english("phrase.5ec7dc8338d348"), combat: true, squad: true },
    { id: 'convoy', title: english("phrase.9f4a5b9930ee07"), text: english("phrase.52ffdf7bc78d47"), combat: true, squad: true },
    { id: 'eliminate', title: english("phrase.dc23855f0a3b69"), text: english("phrase.6c7a590ac5d104"), combat: true, squad: false },
    { id: 'support', title: english("phrase.2023bd0cb7a59a"), text: english("phrase.f08e35eccc5099"), combat: true, squad: true }
];
export function squadDefaults(s) { for (const p of s.party.slice(1)) {
    const n = npcs.find(n => n.id === p.id);
    p.image ||= n?.image || factionPortrait(p.faction || 'civilian');
    p.role ||= n?.role || english("phrase.a439863df1f8e5");
    p.faction ||= n?.faction || 'civilian';
    p.morale ??= 55;
    p.hunger ??= 75;
    p.thirst ??= 80;
    p.energy ??= 75;
    p.skills ||= { combat: 2, medical: /medic|clinician/i.test(p.role) ? 5 : 2, scouting: 3, survival: 3, negotiation: 2, social: 2 };
    p.stance ||= 'support';
} s.missions ||= []; }
export function activeMission(s) { return s.missions?.find(m => ['active', 'return'].includes(m.status)); }
function wageFor(s, p) { return Math.max(0, Math.round(70 + (p.skills?.combat || 2) * 55 + (p.skills?.medical || 2) * 25 + (p.skills?.scouting || 2) * 15 - Math.max(0, s.rep[p.faction || 'civilian']) * 4 - s.profile.skills.negotiation * 12)); }
export function recruitmentChance(s, paid = false, surrendered = false) { const d = s.personnelDialogue; if (!d)
    return 0; if (s.debug)
    return 1; return Math.max(.08, Math.min(.92, .2 + s.profile.skills.negotiation * .065 + s.profile.skills.social * .035 + Math.max(-.2, Math.min(.16, s.rep[d.faction] * .005)) + (paid ? .23 : 0) + (surrendered ? .22 : 0) - Math.max(0, personalCount(s) - 2) * .045)); }
export function cooperationChance(s, f) { return s.debug ? 1 : Math.max(.08, Math.min(.9, .3 + s.profile.skills.social * .045 + s.profile.skills.negotiation * .04 + Math.max(-.25, Math.min(.2, s.rep[f] * .006)))); }
export function openPersonnelContact(s, f, npcId) {
    if (!factions[f] || s.personnelDialogue || s.combat || s.dead)
        return;
    const candidate = f === 'civilian' ? civilianTeammate(s, npcId) : undefined;
    const people = f !== 'civilian' ? Array.from({ length: 2 + Math.floor(core.random(s) * 3) }, (_, n) => ({ id: 'contact-enemy-' + ++s.serial, health: 55, status: 'hostile', injured: false })) : undefined;
    const manifest = people ? personnelManifest(s, { faction: f, equipment: english("phrase.bb3a99340e70ca"), description: english("phrase.49561ea63cf30a"), platform: 'foot' }, people) : undefined;
    const wage = candidate ? wageFor(s, candidate) : 220 + Math.floor(core.random(s) * 241);
    s.personnelDialogue = { source: 'contact', faction: f, stage: 'opening', title: candidate?.name || english("phrase.3885076739fbcf", { p0: factions[f].name }), image: candidate?.image || factionPortrait(f), candidate, people, manifest, wage };
    s.speed = 0;
    if (s.activity)
        s.activity.interrupted = true;
}
export function openTargetConversation(s) {
    const t = s.target, def = t && traffic.find(x => x.id === t.id);
    if (!t || !def)
        return;
    const chance = cooperationChance(s, def.faction);
    advanceWorld(s, 10);
    if (s.activity)
        s.activity.interrupted = true;
    s.speed = 0;
    const okay = s.debug || core.random(s) < chance;
    s.personnelDialogue = { source: 'target', faction: def.faction, stage: okay ? 'offers' : 'opening', title: def.title, image: def.image, wage: def.faction === 'civilian' ? 120 + Math.floor(core.random(s) * 180) : 250 + Math.floor(core.random(s) * 300), result: okay ? english("phrase.aa924330c4b0d6") : english("phrase.ecffe38e08aa0a") };
    if (okay)
        s.personnelDialogue.missionOffer = missionTypes[Math.floor(core.random(s) * missionTypes.length)].id;
}
export function openSurrenderConversation(s) { const b = s.battle; if (!b?.finished || !b.personnel?.some(p => p.status === 'surrendered') || b.location && b.location !== s.location)
    return; const t = traffic.find(t => t.id === b.target); s.personnelDialogue = { source: 'battle', faction: b.faction || t?.faction || 'civilian', stage: 'offers', title: english("phrase.255db64a1bff24"), image: t?.image || '/art/outcome-agreement.png', wage: 0, result: english("phrase.54ace490a207da") }; s.lootOpen = false; s.speed = 0; }
function closeConversation(s) { const d = s.personnelDialogue; if (d?.source === 'battle')
    s.lootOpen = true; s.personnelDialogue = null; s.speed = 0; }
function dialogueRoster(s) { const d = s.personnelDialogue; return d.source === 'target' ? s.target?.personnel : d.source === 'battle' ? s.battle?.personnel : d.people; }
function dialogueManifest(s) { const d = s.personnelDialogue; return d.source === 'target' ? s.target?.inventory : d.source === 'battle' ? s.battle?.loot : d.manifest; }
function recruit(s, paid, food) {
    const d = s.personnelDialogue;
    if (personalCount(s) >= PERSONAL_LIMIT) {
        d.result = english("phrase.1306c82b1026b5");
        d.stage = 'result';
        return;
    }
    const roster = dialogueRoster(s), enemy = roster?.find(p => p.health > 0 && ['hostile', 'surrendered'].includes(p.status) && !p.recruitAttempted);
    if (d.source === 'battle' && !enemy || d.source === 'contact' && !d.candidate && !enemy || d.source === 'target' && !enemy) {
        d.result = english("phrase.3f804ca3666ca2");
        d.stage = 'result';
        return;
    }
    if (d.candidate && (s.party.some(p => p.id === d.candidate.id) || s.fallen.includes(d.candidate.id))) {
        d.result = english("phrase.cb44cc06161d80");
        d.stage = 'result';
        return;
    }
    const surrendered = d.source === 'battle', cost = surrendered ? 0 : paid ? d.wage : 0;
    if (cost > s.cash) {
        d.result = english("phrase.22a9c94834dcbb", { p0: cost });
        d.stage = 'result';
        return;
    }
    if (food && (!core.quantity(s, 'bread') || !core.quantity(s, 'water'))) {
        d.result = english("phrase.d9801bff6588b2");
        d.stage = 'result';
        return;
    }
    if (d.attempted && !enemy) {
        d.result = english("phrase.6cdfe83f4ee29f");
        d.stage = 'result';
        return;
    }
    const chance = recruitmentChance(s, paid || food, surrendered);
    advanceWorld(s, 10);
    if (s.activity)
        s.activity.interrupted = true;
    s.speed = 0;
    if (enemy)
        enemy.recruitAttempted = true;
    else
        d.attempted = true;
    if (!s.debug && core.random(s) >= chance) {
        d.result = surrendered ? english("phrase.15043f41b73faf") : paid || food ? english("phrase.a5cc43c16befc0") : english("phrase.1bdb5df5a0c895");
        d.stage = 'result';
        if (!surrendered && d.faction !== 'civilian' && core.random(s) < .12) {
            d.result += english("phrase.f9e1041fefcd81");
            attackConversation(s, d.result);
        }
        return;
    }
    s.cash -= cost;
    if (food) {
        core.remove(s, 'bread');
        core.remove(s, 'water');
    }
    let p;
    if (d.candidate) {
        p = d.candidate;
        d.candidate = undefined;
    }
    else {
        const manifest = dialogueManifest(s) || [], ids = new Set(enemy.gearUids || []), gear = manifest.filter(x => ids.has(x.uid));
        // Legacy manifests without per-person ownership can still recruit a stripped survivor.
        p = makeTeammate(s, enemy, d.faction, gear);
        for (const x of gear)
            manifest.splice(manifest.indexOf(x), 1);
        if (s.target && d.source === 'target')
            s.target.cash = Math.max(0, (s.target.cash || 0) - (enemy.cash || 0));
        if (s.battle && d.source === 'battle') {
            s.battle.cash = Math.max(0, (s.battle.cash || 0) - (enemy.cash || 0));
            const money = s.battle.loot.find(x => x.id === 'rubles');
            if (money) {
                money.qty = Math.max(0, money.qty - (enemy.cash || 0));
                s.battle.loot = s.battle.loot.filter(x => x.qty > 0);
            }
            if (s.battle.cargo)
                s.battle.cargo = s.battle.cargo.filter(x => !ids.has(x.uid));
        }
        enemy.status = 'recruited';
        enemy.gearUids = [];
    }
    s.party.push(p);
    if (npcs.some(n => n.id === p.id))
        s.npcMemory[english("phrase.dafb4d6e321c19", { p0: p.id })] = 1;
    squadDefaults(s);
    const formerFaction = p.faction || d.faction;
    if (formerFaction !== 'civilian') {
        s.rep[formerFaction] -= surrendered ? 2 : 4;
        s.scouted[s.location + ':recruit-intel'] = core.day(s);
        s.quests[english("phrase.ef171117df50c5", { p0: formerFaction })] = (s.quests[english("phrase.ef171117df50c5", { p0: formerFaction })] || 0) + 1;
    }
    d.result = english("phrase.1b02c050b57992", { p0: literal(p.name), p1: (cost ? ' for ₽' + cost : ' without payment') });
    d.stage = 'result';
    core.log(s, d.result);
}
export function beginFieldCombat(s, faction, count, title, manifest, people, targetId) {
    if (s.battle?.loot.length)
        (s.battlefields ||= {})[s.battle.id] = core.clone(s.battle);
    const def = traffic.find(t => t.id === (targetId || (faction === 'ichkeria' ? 'courier' : faction === 'civilian' ? 'commercial' : 'patrol')));
    const roster = people || Array.from({ length: count }, (_, n) => ({ id: 'enemy-' + n, health: 55, status: 'hostile', injured: false }));
    const gear = manifest || personnelManifest(s, { ...def, faction }, roster), id = 'encounter-' + ++s.serial;
    s.battle = { id, location: s.location, target: def.id, count: roster.length, claimed: false, finished: false, retreated: false, cargo: gear, loot: [], personnel: roster, cash: roster.reduce((n, p) => n + (!['recruited', 'escaped'].includes(p.status) ? p.cash || 0 : 0), 0), faction };
    core.startCombat(s, faction, roster.length, title);
    s.combat.encounterId = id;
    s.combat.personnel = core.clone(roster);
    core.syncOpponents(s.combat);
    s.speed = 0;
    if (s.activity)
        s.activity.interrupted = true;
    return id;
}
function removeIssued(s, missionId, owner) { const keep = (x) => !(x.loan === missionId && (!owner || x.loanOwner === owner)); for (const p of s.party) {
    p.inventory = p.inventory.filter(keep);
    for (const slot of Object.keys(p.equipment))
        if (!p.inventory.some(x => x.uid === p.equipment[slot]))
            delete p.equipment[slot];
} for (const key of Object.keys(s.storage))
    s.storage[key] = s.storage[key].filter(keep); s.shared = s.shared.filter(keep); if (s.vehicle)
    s.vehicle.cargo = s.vehicle.cargo.filter(keep); }
export function returnMissionSquad(s, m) { removeIssued(s, m.id); for (const p of s.party.filter(p => p.temporary === m.id))
    s.party[0].inventory.push(...p.inventory); s.party = s.party.filter(p => p.temporary !== m.id); }
function assignMission(s) {
    const d = s.personnelDialogue, type = missionTypes.find(t => t.id === d.missionOffer);
    if (!type || d.faction === 'civilian' || activeMission(s))
        return;
    const next = locationById[s.location].links.find(id => s.discovered.includes(id) && !['nazran', 'slep'].includes(id)) || s.location, loc = locationById[next], m = { id: 'mission-' + ++s.serial, kind: type.id, faction: d.faction, contactCity: s.location, contactSite: s.site, objectiveCity: next, objectiveSite: loc.sites.find(site => /checkpoint|junction|factory|bridge|ridge|square/i.test(site)) || loc.sites[0], status: 'active', reward: 600 + Math.floor(core.random(s) * 501) + (type.squad ? 300 : 0), temporary: [] };
    if (type.squad) {
        const people = Array.from({ length: 5 + Math.floor(core.random(s) * 6) }, (_, n) => ({ id: 'loan-' + n, health: 55, status: 'hostile', injured: false }));
        const gear = personnelManifest(s, { faction: d.faction, equipment: english("phrase.dd47f71ff3c295"), description: english("phrase.67f6aee42affce"), platform: 'foot' }, people, m.id);
        for (const enemy of people) {
            const owned = gear.filter(x => enemy.gearUids.includes(x.uid)), p = makeTeammate(s, enemy, d.faction, owned, m.id);
            for (const x of owned)
                x.loanOwner = p.id;
            s.party.push(p);
            m.temporary.push(p.id);
        }
    }
    s.missions.push(m);
    d.stage = 'result';
    d.result = english("phrase.235882dc627483", { p0: type.title, p1: m.temporary.length, p2: loc.name, p3: m.objectiveSite, p4: locationById[m.contactCity].name, p5: m.contactSite, p6: m.reward });
    core.log(s, d.result);
}
export function updateMissionAfterCombat(s) { const m = activeMission(s); if (m?.status === 'active' && m.battleId && s.battle?.id === m.battleId && s.battle.finished && !s.battle.retreated) {
    m.status = 'return';
    core.log(s, english("phrase.95e31fdaaad320"));
} }
function missionObjective(s) {
    const m = activeMission(s), type = m && missionTypes.find(t => t.id === m.kind);
    if (!m || !type || m.status !== 'active' || s.location !== m.objectiveCity || s.site !== m.objectiveSite)
        return;
    advanceWorld(s, type.combat ? 20 : 45);
    if (s.dead)
        return;
    const enemy = m.faction === 'ichkeria' ? 'federal' : 'ichkeria';
    if (type.combat || !s.debug && core.random(s) > (type.id === 'recon' ? .35 + s.profile.skills.scouting * .075 : .6 + s.profile.skills.social * .035)) {
        m.battleId = beginFieldCombat(s, enemy, type.id === 'assassination' ? 3 : type.id === 'convoy' ? 6 : 4 + Math.floor(core.random(s) * 3), english("phrase.fb7b9eb413dd22", { p0: type.title }), undefined, undefined, type.id === 'convoy' && enemy === 'federal' ? 'convoy' : undefined);
    }
    else {
        m.status = 'return';
        s.outcome = { title: english("phrase.f17316db2cf522", { p0: type.title }), text: english("phrase.6aa30fa9d21520", { p0: locationById[m.contactCity].name, p1: m.contactSite }), image: '/art/outcome-agreement.png' };
        s.speed = 0;
    }
}
export function squadCommand(s, cmd) {
    if (cmd.type === 'target-choice' && ['contact', 'negotiate', 'communicate'].includes(cmd.action) && s.target && !s.target.threatStep && !s.combat && !s.outcome) {
        openTargetConversation(s);
        return true;
    }
    if (cmd.type === 'talk' && cmd.topic === 'military') {
        const n = npcs.find(n => n.id === cmd.npc);
        if (n && n.faction !== 'civilian' && (n.faction !== 'local' || core.year(s) >= 2000))
            openPersonnelContact(s, n.faction);
        return true;
    }
    if (cmd.type === 'talk' && cmd.topic === 'recruit') {
        if (!recruitableContacts.includes(cmd.npc) || s.party.some(p => p.id === cmd.npc) || s.fallen.includes(cmd.npc) || s.npcMemory[english("phrase.dafb4d6e321c19", { p0: cmd.npc })]) {
            core.log(s, english("phrase.11c1462e41f5de"));
            return true;
        }
        openPersonnelContact(s, 'civilian', cmd.npc);
        return true;
    }
    if (!['personnel-choice', 'recruit-surrender', 'squad-manage', 'squad-dismiss', 'mission-objective', 'mission-report', 'mission-abandon'].includes(cmd.type))
        return false;
    if (s.dead || s.ending)
        return true;
    if (cmd.type === 'recruit-surrender') {
        if (!s.outcome && !s.combat && !s.target)
            openSurrenderConversation(s);
        return true;
    }
    if (cmd.type === 'personnel-choice') {
        const d = s.personnelDialogue;
        if (!d)
            return true;
        if (cmd.action === 'leave') {
            closeConversation(s);
            return true;
        }
        if (cmd.action === 'release') {
            if (d.source === 'battle') {
                for (const p of s.battle?.personnel || [])
                    if (p.status === 'surrendered')
                        p.status = 'escaped';
            }
            closeConversation(s);
            return true;
        }
        if (cmd.action === 'continue') {
            d.stage = 'offers';
            return true;
        }
        if (cmd.action === 'talk' && d.stage === 'opening' && (!s.target || !s.npcMemory[english("phrase.96aa39dab00237", { p0: s.target.encounterId })])) {
            if (s.target)
                s.npcMemory[english("phrase.96aa39dab00237", { p0: s.target.encounterId })] = 1;
            advanceWorld(s, 10);
            if (s.debug || core.random(s) < cooperationChance(s, d.faction)) {
                d.stage = 'offers';
                d.result = english("phrase.7644fedc3df104");
                s.rep[d.faction] += 1;
                d.missionOffer = missionTypes[Math.floor(core.random(s) * missionTypes.length)].id;
            }
            else
                d.result = english("phrase.a291e5e269030e");
            return true;
        }
        if (cmd.action === 'negotiate-wage' && !d.negotiated) {
            d.negotiated = true;
            advanceWorld(s, 10);
            if (s.debug || core.random(s) < cooperationChance(s, d.faction)) {
                d.wage = Math.floor(d.wage * .65);
                d.result = english("phrase.9b8a59ab99826d", { p0: d.wage });
            }
            else
                d.result = english("phrase.e895c56be8560d");
            return true;
        }
        if (['recruit', 'wage', 'food', 'protection'].includes(cmd.action)) {
            recruit(s, cmd.action === 'wage', cmd.action === 'food');
            return true;
        }
        if (cmd.action === 'mission' && d.stage === 'offers' && d.faction !== 'civilian' && !activeMission(s)) {
            d.missionOffer ||= missionTypes[Math.floor(core.random(s) * missionTypes.length)].id;
            d.stage = 'mission';
            return true;
        }
        if (cmd.action === 'accept-mission' && d.stage === 'mission') {
            assignMission(s);
            return true;
        }
        if (cmd.action === 'attack' && d.source !== 'battle') {
            attackConversation(s);
            return true;
        }
        return true;
    }
    if (s.personnelDialogue || s.pending || s.combat || s.target || s.outcome || s.tradeOpen || s.lootOpen)
        return true;
    if (cmd.type === 'squad-manage') {
        const p = s.party.find(p => p.id === cmd.person && p.id !== 'player');
        if (!p)
            return true;
        if (['support', 'scout', 'medic'].includes(cmd.stance))
            p.stance = cmd.stance;
        if (cmd.action === 'ration' && core.quantity(s, 'bread') && core.quantity(s, 'water')) {
            core.remove(s, 'bread');
            core.remove(s, 'water');
            p.hunger = Math.min(100, (p.hunger || 0) + 24);
            p.thirst = Math.min(100, (p.thirst || 0) + 35);
            p.morale = Math.min(100, (p.morale || 0) + 4);
            advanceWorld(s, 5);
        }
        if (cmd.action === 'rest') {
            p.energy = Math.min(100, (p.energy || 0) + 15);
            advanceWorld(s, 30);
        }
        core.log(s, english("phrase.11bbd5758ff515", { p0: literal(p.name) }));
        return true;
    }
    if (cmd.type === 'squad-dismiss') {
        const p = s.party.find(p => p.id === cmd.person && p.id !== 'player');
        if (!p)
            return true;
        if (p.temporary)
            removeIssued(s, p.temporary, p.id);
        s.party[0].inventory.push(...p.inventory);
        s.party = s.party.filter(member => member.id !== p.id);
        core.log(s, english("phrase.809e65458ee0b3", { p0: literal(p.name), p1: (p.temporary ? '; faction-issued items returned.' : '.') }));
        return true;
    }
    if (cmd.type === 'mission-objective') {
        if (!s.activity)
            missionObjective(s);
        return true;
    }
    if (cmd.type === 'mission-report') {
        const m = activeMission(s);
        if (!m || m.status !== 'return' || s.location !== m.contactCity || s.site !== m.contactSite || s.activity)
            return true;
        returnMissionSquad(s, m);
        m.status = 'completed';
        s.cash += m.reward;
        s.rep[m.faction] += 6;
        const scarce = drawHistorical(acquisitionFor(s, 'reward', m.faction, { rareContact: true, security: m.faction === 'federal' && ['support', 'assassination'].includes(m.kind) }), () => core.random(s));
        if (scarce) {
            if (s.battle?.loot.length)
                (s.battlefields ||= {})[s.battle.id] = core.clone(s.battle);
            s.battle = { id: 'mission-bonus-' + ++s.serial, location: s.location, target: 'mission-bonus', count: 0, claimed: false, finished: true, retreated: false, loot: [{ uid: 'mission-bonus-' + ++s.serial, id: scarce.id, qty: 1, condition: 65 + Math.floor(core.random(s) * 26), loaded: 0 }], resolution: 'discovery' };
        }
        s.outcome = { title: english("phrase.a89a519d50ecf8"), text: english("phrase.1d0d305ab973a5", { p0: m.reward, p1: (scarce ? ' The contact also offers one scarce, unloaded ' + scarce.name + '; review it through the existing loot window.' : '') }), image: '/art/outcome-agreement.png' };
        core.log(s, s.outcome.text);
        return true;
    }
    if (cmd.type === 'mission-abandon') {
        const m = activeMission(s);
        if (m) {
            returnMissionSquad(s, m);
            m.status = 'abandoned';
            s.rep[m.faction] -= 3;
            core.log(s, english("phrase.74706a4749709b"));
        }
        return true;
    }
    return true;
}
function attackConversation(s, note) { const d = s.personnelDialogue; if (!d)
    return; const people = dialogueRoster(s), manifest = dialogueManifest(s); if (people) {
    const target = s.target;
    beginFieldCombat(s, d.faction, people.length, d.title, manifest, people, target?.id);
    if (target) {
        s.resolved[target.encounterId] = core.day(s);
        s.target = null;
    }
}
else
    beginFieldCombat(s, d.faction, 1, d.title); if (note)
    s.combat.log.push(note); s.personnelDialogue = null; }
