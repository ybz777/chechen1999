import { english } from './messages.mjs';
import { itemById } from './data.mjs';
import * as core from './engine.mjs';
export function enforceRules(s) { if (!s.debug)
    return s; s.health = 100; s.hunger = 100; s.thirst = 100; s.fatigue = 100; s.bleeding = 0; s.injuries = []; s.dead = false; for (const p of s.party) {
    p.health = 100;
    p.injuries = [];
    p.hunger = 100;
    p.thirst = 100;
    p.energy = 100;
} return s; }
export function advanceWorld(s, minutes) { enforceRules(s); core.advance(s, minutes); if ([english("phrase.4f946da92e825d"), english("phrase.78a13e14cf3e44")].includes(s.weather) && s.activity?.kind !== 'rest' && !/clinic|hospital|shelter|room|workshop|garage/i.test(s.site)) {
    const warmth = Object.values(s.party[0].equipment).reduce((n, uid) => { const x = s.party[0].inventory.find(x => x.uid === uid); return n + (x ? itemById[x.id].warmth || 0 : 0); }, 0);
    if (warmth < 3)
        s.fatigue = Math.max(0, s.fatigue - minutes * .01);
} enforceRules(s); }
