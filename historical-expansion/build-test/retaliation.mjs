import { factions, locationById } from './data.mjs';
import * as core from './engine.mjs';
import { beginFieldCombat } from './squad.mjs';
import { factionPortrait } from './personnel.mjs';
export const huntTypes = { city: ['Attempted shooting', 'Assassination attempt', 'Explosive attack'], road: ['Armed ambush', 'Road interception', 'Explosive attack'], base: ['Base attack', 'Attempted shooting', 'Explosive attack'] };
export function retaliationDefaults(s) { s.retaliation ||= { federal: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} }, ichkeria: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} }, local: { kills: 0, level: 0, hunting: false, lastHuntAt: 0, recorded: {} } }; }
export function recordFactionKills(s, id, f, people) { if (f === 'civilian')
    return; retaliationDefaults(s); const r = s.retaliation[f], kills = people.filter(p => p.status === 'incapacitated' && p.health <= 0).length, delta = Math.max(0, kills - (r.recorded[id] || 0)); if (!delta)
    return; r.recorded[id] = kills; r.kills += delta; s.rep[f] -= delta * 2; const previous = r.level; r.level = r.kills >= 12 ? 3 : r.kills >= 5 ? 2 : r.kills >= 2 ? 1 : 0; r.hunting = r.level >= 2; if (r.level > previous)
    core.log(s, r.level === 1 ? factions[f].name + ': rumors connect you with repeated armed casualties. Standing worsens.' : r.level === 2 ? factions[f].name + ' is actively looking for you. Patrols may intercept you.' : factions[f].name + ' recognizes you as a serious threat. Pursuit can reach cities, roads and your base.'); }
export function huntContext(s, a) { return a.kind === 'travel' ? 'road' : s.bases[s.location] && !s.bases[s.location].abandoned && ['rest', 'idle', 'service'].includes(a.kind) ? 'base' : 'city'; }
export function planHunt(s, a) { if (a.kind === 'wait')
    return; retaliationDefaults(s); const pool = Object.entries(s.retaliation).filter(([, r]) => r.hunting && s.time - r.lastHuntAt >= 480); if (!pool.length)
    return; const [f, r] = pool[Math.floor(core.random(s) * pool.length)], context = huntContext(s, a); if (context === 'base' && r.level < 3)
    return; const mean = r.level >= 3 ? 360 : 900, delay = Math.max(15, Math.ceil(-Math.log(Math.max(.001, 1 - core.random(s))) * mean)); if (a.nextAt !== undefined && a.nextAt <= s.time + delay)
    return; const kinds = huntTypes[context]; a.hunt = { faction: f, kind: kinds[Math.floor(core.random(s) * kinds.length)], context }; a.nextAt = s.time + delay; a.decision = 'hunt'; }
export function triggerHunt(s, h) { const r = s.retaliation[h.faction]; r.lastHuntAt = s.time; s.hunt = { ...h, forced: h.kind === 'Road interception' || h.kind === 'Base attack', image: factionPortrait(h.faction), message: factions[h.faction].name + ' has followed your trail to ' + (h.context === 'base' ? 'your base' : h.context === 'road' ? 'the road near ' + locationById[s.location].name : locationById[s.location].name) + '. ' + h.kind + ' interrupts your activity.' }; if (h.kind === 'Explosive attack') {
    s.health -= 8 + Math.floor(core.random(s) * 24);
    s.bleeding += s.debug ? 0 : 1;
    core.normalize(s);
    s.hunt.message += ' The blast causes injury before you can respond.';
} s.speed = 0; if (s.activity)
    s.activity.interrupted = true; core.log(s, s.hunt.message); }
export function huntEscapeChance(s) { return s.debug ? 1 : Math.max(.12, Math.min(.88, .3 + s.profile.skills.scouting * .06 + s.profile.skills.survival * .025 + s.fatigue * .001 + s.party.filter(p => p.stance === 'scout').reduce((n, p) => n + (p.skills?.scouting || 2) * .008, 0) - s.injuries.length * .03 - (s.hunt?.context === 'base' ? .12 : 0))); }
export function huntCommand(s, cmd) { if (cmd.type !== 'hunt-choice')
    return false; const h = s.hunt; if (!h || s.dead || s.combat || s.outcome)
    return true; const escaped = cmd.action === 'escape' && !h.forced && (s.debug || core.random(s) < huntEscapeChance(s)); if (escaped) {
    core.log(s, 'You evade the ' + h.kind.toLowerCase() + '. The faction remains hostile, but this pursuit ends.');
    s.hunt = null;
    s.speed = 0;
    return true;
} if (!['attack', 'escape', 'cover'].includes(cmd.action))
    return true; s.hunt = null; beginFieldCombat(s, h.faction, 3 + Math.floor(core.random(s) * 3), h.kind + ' · pursuing ' + factions[h.faction].name); s.combat.escapeDifficulty = h.context === 'base' ? .35 : .15; if (cmd.action === 'cover')
    s.combat.cover = .45; s.combat.log.push(cmd.action === 'escape' ? 'The escape attempt fails; the pursuers engage.' : 'The pursuers engage. Use cover, fight or try to disengage.'); return true; }
export function hostilityWeight(s, f) { return f === 'civilian' ? 1 : 1 + (s.retaliation?.[f]?.level || 0) * .3; }
