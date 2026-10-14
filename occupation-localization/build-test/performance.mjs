import { english } from './messages.mjs';
import { itemById, locationById, npcs } from './data.mjs';
import { backgrounds } from './characters.mjs';
const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
export function weaponPerformance(s, p, x) {
    const i = itemById[x.id], profile = s.profile, combat = s.combat;
    const role = i.role || 'rifle', explosive = ['rocket', 'guided', 'mortar', 'grenade-launcher', 'automatic-grenade'].includes(role);
    const npc = npcs.find(n => n.id === p.id), skill = p.id === 'player' ? profile?.skills?.combat || 2 : p.skills?.combat ?? (npc?.faction && npc.faction !== 'civilian' ? 3 : 2), familiarity = p.id === 'player' && backgrounds.find(b => b.id === profile?.background)?.weaponFamiliarity.includes(i.id) ? .04 : 0;
    const optic = p.inventory.find(st => st.uid === p.equipment.optic), optical = optic && itemById[optic.id].compatibleWith?.includes(i.id) && optic.condition > 20 ? .04 : 0;
    const shooterModifier = skill * .025 + familiarity + optical - (p.id === 'player' ? s.injuries.length * .03 : Math.max(0, 100 - p.health) * .001);
    const range = combat?.range || 100, reach = i.range || 100, rangePenalty = role === 'shotgun' ? clamp((range - 35) / reach, 0, .7) : clamp(Math.max(0, range - reach) / reach * .2, 0, .4);
    const mobility = p.inventory.filter(st => Object.values(p.equipment).includes(st.uid)).reduce((n, st) => n + (itemById[st.id].mobility || 0), 0);
    const situationModifier = -(combat?.enemyCover ?? .15) - (100 - s.fatigue) * .003 - (s.weather === english("phrase.14394e978d84aa") ? .12 : 0) - rangePenalty - mobility * .25 - (1 - (i.handling ?? 1)) * .18;
    const aimedHitChance = s.debug ? 1 : clamp((i.precision || .7) + shooterModifier + situationModifier, .03, .95), reliability = s.debug ? 1 : clamp((i.reliability || .96) * (.8 + x.condition * .002));
    const opportunity = role === 'smg' ? 3 : role.includes('machine-gun') ? 4 : role === 'automatic-grenade' ? 2 : 1;
    const shots = Math.min(opportunity, x.loaded), area = explosive ? 1 + Math.min(4, Math.max(0, (combat?.count || 1) - 1)) * .2 : 1;
    const armor = combat?.armored ? (explosive ? .85 : role === 'anti-materiel' ? .8 : .35) : 1;
    const damage = (i.damage || 15) * x.condition / 100 * area * armor, suppression = role.includes('machine-gun') ? .32 : role === 'smg' ? .2 : role === 'rifle' ? .14 : explosive ? .25 : 0;
    const crew = i.crew || 1, stationary = !s.activity || s.activity.kind === 'wait';
    let reason = x.condition <= 0 ? english("phrase.ff81130e6b4015") : x.loaded <= 0 ? english("phrase.18301166b41244") : '';
    if (crew > 1 && s.party.filter(p => p.health > 0).length < crew && !(s.vehicle?.location === s.location && s.vehicle.condition > 25))
        reason = english("phrase.6f135366f8fc91");
    if (crew > 1 && !stationary)
        reason = english("phrase.bb1d6f00d9583a");
    if (i.minimumRange && range < i.minimumRange)
        reason = english("phrase.2a9098e318886c");
    if (role === 'mortar' && locationById[s.location].terrain === 'urban' && !s.ambush?.position)
        reason = english("phrase.a3230884feb128");
    const baseFirepower = (i.damage || 15) * opportunity * area;
    return { role, explosive, baseFirepower, effectiveFirepower: reason ? 0 : damage * shots * aimedHitChance * reliability, shooterModifier, situationModifier, reliability, aimedHitChance, shots, opportunity, suppression, damage, reason };
}
