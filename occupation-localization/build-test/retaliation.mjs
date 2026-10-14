import { english } from './messages.mjs';
import { factions, locationById } from './data.mjs';
import * as core from './engine.mjs';
import { beginFieldCombat } from './squad.mjs';
import { factionPortrait } from './personnel.mjs';
export const huntTypes = { city: [english("phrase.68be1e2a2eca1b"), english("phrase.7e12db4999e15d"), english("phrase.36ddd4f356e340")], road: [english("phrase.d9b5759e83d3ab"), english("phrase.8e6808eb1a0667"), english("phrase.36ddd4f356e340")], base: [english("phrase.dc0588a4f57f36"), english("phrase.68be1e2a2eca1b"), english("phrase.36ddd4f356e340")] };
export function retaliationDefaults(s) { s.retaliation ||= { federal: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} }, ichkeria: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} }, local: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} } }; }
export function recordFactionKills(s, id, f, people) { if (f === 'civilian')
    return; retaliationDefaults(s); const r = s.retaliation[f], kills = people.filter(p => p.status === 'incapacitated' && p.health <= 0).length, delta = Math.max(0, kills - (r.recorded[id] || 0)); if (!delta)
    return; r.recorded[id] = kills; r.kills += delta; s.rep[f] -= delta * 2; const previous = r.level; r.level = r.kills >= 12 ? 3 : r.kills >= 5 ? 2 : r.kills >= 2 ? 1 : 0; r.hunting = r.level >= 2; if (r.level > previous)
    core.log(s, r.level === 1 ? english("phrase.f05b49bd97eca7", { p0: factions[f].name }) : r.level === 2 ? english("phrase.757bf901cec58a", { p0: factions[f].name }) : english("phrase.997a636571add0", { p0: factions[f].name })); }
export function huntContext(s, a) { return a.kind === 'travel' ? 'road' : s.bases[s.location] && !s.bases[s.location].abandoned && ['rest', 'idle', 'service'].includes(a.kind) ? 'base' : 'city'; }
export function planHunt(s, a) { if (a.kind === 'wait')
    return; retaliationDefaults(s); const pool = Object.entries(s.retaliation).filter(([, r]) => r.hunting && s.time - r.lastHuntAt >= 480); if (!pool.length)
    return; const [f, r] = pool[Math.floor(core.random(s) * pool.length)], context = huntContext(s, a); if (context === 'base' && r.level < 3)
    return; const mean = r.level >= 3 ? 360 : 900, delay = Math.max(15, Math.ceil(-Math.log(Math.max(.001, 1 - core.random(s))) * mean)); if (a.nextAt !== undefined && a.nextAt <= s.time + delay)
    return; const kinds = huntTypes[context]; a.hunt = { faction: f, kind: kinds[Math.floor(core.random(s) * kinds.length)], context }; a.nextAt = s.time + delay; a.decision = 'hunt'; }
export function triggerHunt(s, h) { const r = s.retaliation[h.faction]; r.lastHuntAt = s.time; s.hunt = { ...h, forced: h.kind === english("phrase.8e6808eb1a0667") || h.kind === english("phrase.dc0588a4f57f36"), image: factionPortrait(h.faction), message: english("phrase.2269ba687c4711", { p0: factions[h.faction].name, p1: (h.context === 'base' ? 'your base' : h.context === 'road' ? 'the road near ' + locationById[s.location].name : locationById[s.location].name), p2: h.kind }) }; if (h.kind === english("phrase.36ddd4f356e340")) {
    s.health -= 8 + Math.floor(core.random(s) * 24);
    s.bleeding += s.debug ? 0 : 1;
    core.normalize(s);
    s.hunt.message += english("phrase.896224702b28c3");
} s.speed = 0; if (s.activity)
    s.activity.interrupted = true; core.log(s, s.hunt.message); }
export function huntEscapeChance(s) { return s.debug ? 1 : Math.max(.12, Math.min(.88, .3 + s.profile.skills.scouting * .06 + s.profile.skills.survival * .025 + s.fatigue * .001 + s.party.filter(p => p.stance === 'scout').reduce((n, p) => n + (p.skills?.scouting || 2) * .008, 0) - s.injuries.length * .03 - (s.hunt?.context === 'base' ? .12 : 0))); }
export function huntCommand(s, cmd) { if (cmd.type !== 'hunt-choice')
    return false; const h = s.hunt; if (!h || s.dead || s.combat || s.outcome)
    return true; const escaped = cmd.action === 'escape' && !h.forced && (s.debug || core.random(s) < huntEscapeChance(s)); if (escaped) {
    core.log(s, english("phrase.dc81b89b7b64ab", { p0: h.kind.toLowerCase() }));
    s.hunt = null;
    s.speed = 0;
    return true;
} if (!['attack', 'escape', 'cover'].includes(cmd.action))
    return true; s.hunt = null; beginFieldCombat(s, h.faction, 3 + Math.floor(core.random(s) * 3), english("phrase.3ee921fe5358d9", { p0: h.kind, p1: factions[h.faction].name })); s.combat.escapeDifficulty = h.context === 'base' ? .35 : .15; if (cmd.action === 'cover')
    s.combat.cover = .45; s.combat.log.push(cmd.action === 'escape' ? english("phrase.6ca642322c0461") : english("phrase.615f598dcc7984")); return true; }
export function hostilityWeight(s, f) { return f === 'civilian' ? 1 : 1 + (s.retaliation?.[f]?.level || 0) * .3; }
