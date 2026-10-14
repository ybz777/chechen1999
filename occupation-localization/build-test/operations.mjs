import { english } from './messages.mjs';
import { openTrader } from './trading.mjs';
import { cashLoot } from './currency.mjs';
import { itemById } from './data.mjs';
import * as core from './engine.mjs';
import { advanceWorld } from './rules.mjs';
import { positionById, preparationChance, encounterChance, encounterChoices, encounterLoot } from './ambush.mjs';
import { knownTraders, selectedTrader, traderStatus, traders, hiddenDiscoveryChance } from './economy.mjs';
import { traffic } from './traffic.mjs';
export function commitBattle(s, target, lootable = false, resolution = '') { target.inventory ||= encounterLoot(s, target.id, target.variant, target.personnel); if (s.battle?.loot.length)
    (s.battlefields ||= {})[s.battle.id] = core.clone(s.battle); s.battle = { id: target.encounterId, location: s.location, target: target.id, count: target.count, claimed: false, finished: lootable, retreated: false, variant: target.variant, cargo: core.clone(target.inventory || encounterLoot(s, target.id, target.variant)), loot: lootable ? [...core.clone(target.inventory), ...cashLoot(s, target.cash || 0)] : [], personnel: core.clone(target.personnel), cash: target.cash || 0, faction: traffic.find(t => t.id === target.id).faction, resolution }; s.lootOpen = false; }
export function expansionCommand(s, cmd, schedule, decisionTime) {
    const types = ['open-trade', 'close-trade', 'position', 'place-mine', 'end-ambush', 'wait', 'target-choice', 'roaming-choice', 'ask-hidden', 'wait-opening', 'select-merchant', 'opening-complete', 'claim-threat-reward', 'manage-reward', 'review-reward'];
    if (!types.includes(cmd.type))
        return false;
    if (cmd.type === 'close-trade') {
        s.tradeOpen = false;
        s.speed = 0;
        return true;
    }
    if (s.dead || s.ending)
        return true;
    if (cmd.type === 'open-trade' || cmd.type === 'select-merchant') {
        openTrader(s, cmd.id);
        return true;
    }
    const blocked = !!(s.pending || s.combat || s.outcome || s.target || s.lootOpen || s.roamingPopup);
    if (blocked && !['target-choice', 'roaming-choice', 'claim-threat-reward', 'manage-reward', 'review-reward'].includes(cmd.type))
        return true;
    if (cmd.type === 'roaming-choice') {
        const visit = s.roamingPopup;
        if (!visit || !['trade', 'decline'].includes(cmd.action))
            return true;
        s.roamingPopup = null;
        if (cmd.action === 'trade') {
            if (visit.city !== s.location) {
                s.tradeNotice = english("phrase.c7e4e0b6876200");
                core.log(s, s.tradeNotice);
            }
            else if (openTrader(s, visit.id, true))
                core.log(s, english("phrase.a5ff8b3c7d5deb"));
        }
        else
            core.log(s, english("phrase.1aeb17acc47735"));
        s.speed = 0;
        return true;
    }
    if (cmd.type === 'opening-complete') {
        s.speed = 0;
        core.log(s, english("phrase.c9824c2b193f0b"));
        return true;
    }
    if (cmd.type === 'wait-opening') {
        const t = knownTraders(s).find(t => t.id === cmd.id);
        if (!t || s.activity)
            return true;
        const status = traderStatus(s, t);
        if (!status.open && !status.restrictions && t.type !== 'roaming')
            schedule(s, 'service', Math.max(1, status.next - s.time), { completion: { type: 'opening-complete' } });
        return true;
    }
    if (cmd.type === 'ask-hidden') {
        const t = selectedTrader(s);
        if (!t || !traderStatus(s, t).accessible)
            return true;
        const key = english("phrase.fc9c3f761f483b", { p0: t.id });
        if (s.searched[key] === core.day(s)) {
            core.log(s, english("phrase.29932aa968dd69"));
            return true;
        }
        const candidates = traders.filter(x => x.type === 'hidden' && x.city === s.location && !s.discoveredMerchants.includes(x.id));
        const chance = hiddenDiscoveryChance(s);
        s.searched[key] = core.day(s);
        advanceWorld(s, 10);
        decisionTime(s, 10);
        if (candidates.length && (s.debug || core.random(s) < chance)) {
            const h = candidates[Math.floor(core.random(s) * candidates.length)];
            s.discoveredMerchants.push(h.id);
            s.trust[h.npc] = Math.max(s.trust[h.npc] || 0, 2);
            core.log(s, english("phrase.ceb684712a7dea", { p0: h.name }));
        }
        else
            core.log(s, english("phrase.22c27f26549438"));
        return true;
    }
    if (cmd.type === 'end-ambush') {
        s.activity = null;
        s.speed = 0;
        if (s.ambush) {
            s.ambush.prepared = false;
            core.log(s, english("phrase.5418a623e69803"));
        }
        return true;
    }
    if (cmd.type === 'position') {
        const p = positionById[cmd.id];
        if (!p || p.cityId !== s.location || s.activity && !cmd.complete)
            return true;
        const mode = cmd.mode || 'normal';
        if (mode === 'companion' && s.party.length < 2 || mode === 'optics' && (!core.equipped(s.party[0], 'optic') || core.equipped(s.party[0], 'optic').condition < 20))
            return true;
        if (!cmd.complete) {
            schedule(s, 'service', mode === 'quick' ? 10 : mode === 'observe' ? 45 : 20, { completion: { ...cmd, complete: true } });
            return true;
        }
        const chance = preparationChance(s, p, mode), success = core.random(s) < chance;
        const prior = s.ambushHistory[p.id];
        s.ambush = { position: p.id, city: s.location, prepared: success, quality: success ? chance : 0, intel: mode === 'observe' || mode === 'optics' ? 1 : 0, visits: prior?.visits || 0, mine: prior?.mine || null };
        s.ambushHistory[p.id] = core.clone(s.ambush);
        core.log(s, success ? english("phrase.f5cfb8892ce74d") : english("phrase.1bd9d3cdf40979"));
        return true;
    }
    if (cmd.type === 'place-mine') {
        const p = positionById[s.ambush?.position || ''];
        if (!s.ambush?.prepared || !p?.specialModifiers.mineSuitable || s.ambush.mine && !s.ambush.mine.spent || !core.quantity(s, 'pmn3') || s.activity)
            return true;
        const x = core.person(s).inventory.find(x => x.id === 'pmn3');
        const success = s.debug || core.random(s) < Math.max(.15, Math.min(.9, .35 + s.profile.skills.survival * .07 + s.ambush.quality * .15 - s.injuries.length * .04));
        advanceWorld(s, 10);
        if (success) {
            core.remove(s, 'pmn3');
            s.ambush.mine = { id: 'pmn3', condition: x.condition, placedAt: s.time, spent: false };
            s.ambushHistory[p.id] = core.clone(s.ambush);
            core.log(s, english("phrase.4887e1e8d86797"));
        }
        else
            core.log(s, english("phrase.4f6ca3faf3b945"));
        return true;
    }
    if (cmd.type === 'wait') {
        if (!s.ambush?.prepared || s.ambush.city !== s.location || !positionById[s.ambush.position] || s.activity || ![1, 3, 6].includes(cmd.hours)) {
            core.log(s, english("phrase.ae28679838b874"));
            return true;
        }
        s.ambush.visits++;
        s.ambushHistory[s.ambush.position] = core.clone(s.ambush);
        schedule(s, 'wait', cmd.hours * 60);
        return true;
    }
    if (['claim-threat-reward', 'manage-reward', 'review-reward'].includes(cmd.type)) {
        const target = s.target;
        if (!target || target.threatStep !== 'reward' || !target.offer || s.resolved[target.encounterId])
            return true;
        if (cmd.type === 'manage-reward') {
            target.rewardManaging = true;
            s.lootOpen = false;
            return true;
        }
        if (cmd.type === 'review-reward') {
            target.rewardManaging = false;
            s.lootOpen = true;
            return true;
        }
        collectThreatReward(s, target);
        return true;
    }
    if (cmd.type === 'target-choice') {
        const target = s.target;
        if (!target || s.combat || s.outcome || !encounterChoices(s).includes(cmd.action) || s.resolved[target.encounterId])
            return true;
        const t = traffic.find(t => t.id === target.id);
        if (cmd.action === 'assist' && !core.quantity(s, 'water'))
            return true;
        target.inventory ||= encounterLoot(s, target.id, target.variant, target.personnel);
        target.cash ??= 50;
        if (cmd.action === 'demand-item' && (!target.inventory.some(x => (cmd.uid ? x.uid === cmd.uid : x.id === cmd.id) && x.qty > 0) || !target.intelKnown))
            return true;
        if (cmd.action === 'threaten') {
            target.threatStep = 'choose';
            return true;
        }
        if (cmd.action === 'cancel-threat') {
            delete target.threatStep;
            return true;
        }
        if (cmd.action === 'accept-offer') {
            collectThreatReward(s, target);
            return true;
        }
        if (cmd.action === 'reject-offer')
            cmd = { ...cmd, action: 'pass' };
        const chance = encounterChance(s, cmd.action), success = core.random(s) < chance, elapsed = cmd.action === 'pass' ? 3 : cmd.action === 'withdraw' ? 5 : cmd.action === 'observe' ? 15 : cmd.action === 'engage' ? 20 : 10;
        advanceWorld(s, elapsed);
        decisionTime(s, elapsed);
        target.notes ||= [];
        if (['demand-cash', 'demand-item', 'demand-info'].includes(cmd.action)) {
            target.demanded = true;
            s.rep[t.faction] -= t.faction === 'civilian' ? 8 : 3;
            if (t.faction === 'civilian')
                s.morale = Math.max(0, s.morale - 3);
            target.stage = 'reaction';
            if (success) {
                const row = target.inventory.find(x => cmd.uid ? x.uid === cmd.uid : x.id === cmd.id);
                target.offer = cmd.action === 'demand-cash' ? { cash: Math.max(1, Math.floor((target.cash || 0) * .6)) } : cmd.action === 'demand-item' ? { id: row.id, uid: row.uid, qty: Math.min(row.qty, itemById[row.id].category === english("phrase.f5ba1f5823a375") ? 10 : 1) } : { info: true };
                target.threatStep = 'reward';
                target.threatResult = { success: true, message: english("phrase.f645f933ba7095") };
                target.notes.push(target.threatResult.message);
                s.lootOpen = true;
                s.speed = 0;
                return true;
            }
            const reaction = core.random(s), reason = t.faction !== 'civilian' && reaction > .65 ? english("phrase.81da6ad27b4948") : reaction > .8 ? english("phrase.b8a1007c2b442d") : english("phrase.0f5a49cfffaf3d");
            if (reaction > .8 && s.ambush) {
                s.ambush.visits += 2;
                s.ambush.quality *= .8;
            }
            target.threatStep = 'failed';
            target.threatResult = { success: false, message: english("phrase.f699c663876a1c", { p0: reason }) };
            target.notes.push(target.threatResult.message);
            delete target.offer;
            s.lootOpen = false;
            return true;
        }
        if (cmd.action === 'observe') {
            target.observed = true;
            target.intelKnown = success;
            target.stage = 'assessment';
            if (success) {
                s.scouted[s.location + ':' + t.id] = core.day(s);
                if (s.ambush)
                    s.ambush.intel = Math.min(3, s.ambush.intel + 1);
            }
            target.notes.push(success ? english("phrase.ee37ec7af1f490") : english("phrase.f7b92de4855714"));
            return true;
        }
        if (cmd.action === 'contact' || cmd.action === 'warning') {
            if (cmd.action === 'warning')
                target.warned = true;
            target.stage = 'reaction';
            target.notes.push(success ? cmd.action === 'warning' ? english("phrase.78b7e8efa984f2") : english("phrase.18931fd5f728bf") : english("phrase.8ab813ace33e85"));
            target.morale = Math.max(0, (target.morale ?? 70) + (success ? -10 : 10));
            return true;
        }
        if (cmd.action === 'recover' && success) {
            for (const p of target.personnel)
                p.status = 'escaped';
            commitBattle(s, target, true, 'salvage');
            s.target = null;
            s.resolved[target.encounterId] = core.day(s);
            s.outcome = { title: english("phrase.75ab4c7c45ae94"), text: english("phrase.5499b535dd3059"), image: '/art/outcome-victory.png' };
            return true;
        }
        if (cmd.action === 'demand' && success) {
            s.rep[t.faction] -= t.faction === 'civilian' ? 10 : 3;
            s.morale = Math.max(0, s.morale - (t.faction === 'civilian' ? 5 : 1));
            for (const p of target.personnel)
                if (p.status === 'hostile')
                    p.status = 'surrendered';
            commitBattle(s, target, true, 'enemy-surrender');
            s.target = null;
            s.resolved[target.encounterId] = core.day(s);
            s.outcome = { title: english("phrase.9538ebfe6db866"), text: english("phrase.3a1a3765842f4d"), image: '/art/outcome-agreement.png' };
            return true;
        }
        if (cmd.action === 'engage')
            s.lootOpen = false;
        if (cmd.action === 'engage' || !success && ['demand', 'negotiate', 'recover'].includes(cmd.action) && t.faction !== 'civilian') {
            commitBattle(s, target);
            core.startCombat(s, t.faction, target.count, t.title);
            const c = s.combat;
            c.encounterId = target.encounterId;
            c.personnel = core.clone(target.personnel);
            c.initial = target.count;
            c.armored = t.platform === 'armored' || t.platform === 'artillery';
            core.syncOpponents(c);
            const pos = positionById[s.ambush?.position || ''];
            if (pos)
                c.range = pos.specialModifiers.highGround ? 220 : pos.visibility < .5 ? 45 : 100;
            c.escapeDifficulty = pos?.escapeDifficulty || 0;
            c.enemyCover = Math.max(.05, .3 - (pos?.visibility || .5) * .2);
            c.cover = success ? Math.min(.7, .15 + (s.ambush?.quality || 0) * .3) : .05;
            c.log.push(...target.notes);
            s.rep[t.faction] += t.consequence;
            s.target = null;
            s.resolved[target.encounterId] = core.day(s);
            return true;
        }
        if (cmd.action === 'assist') {
            core.remove(s, 'water');
            if (success) {
                s.rep.civilian += 3;
                s.morale = Math.min(100, s.morale + 2);
            }
            target.notes.push(success ? english("phrase.198f8ad53dcb68") : english("phrase.8b177f0d637983"));
        }
        else if (['trade', 'negotiate'].includes(cmd.action)) {
            if (success) {
                s.rep[t.faction] += 2;
                s.scouted[s.location + ':' + t.id] = core.day(s);
            }
            target.notes.push(success ? english("phrase.cbc0afbff8959f") : english("phrase.877f2d6eee9b6e"));
        }
        else
            target.notes.push(english("phrase.5d6d7ee392e635"));
        s.lootOpen = false;
        for (const p of target.personnel)
            if (p.status === 'hostile')
                p.status = 'escaped';
        s.resolved[target.encounterId] = core.day(s);
        s.target = null;
        core.log(s, target.notes.at(-1));
        return true;
    }
    return true;
}
export function collectThreatReward(s, target) {
    const offer = target.offer;
    if (!offer || s.resolved[target.encounterId])
        return false;
    const cash = offer.cash || 0, row = offer.id ? target.inventory?.find(x => (offer.uid ? x.uid === offer.uid : x.id === offer.id) && x.id === offer.id) : null, qty = offer.qty || 0;
    if (!Number.isFinite(cash) || cash < 0 || cash > (target.cash || 0) || offer.id && (!row || !Number.isInteger(qty) || qty < 1 || qty > row.qty)) {
        target.rewardError = english("phrase.67f281bbc278e0");
        return false;
    }
    const mass = row ? itemById[row.id].weight * qty + (itemById[row.id].ammo ? itemById[itemById[row.id].ammo].weight * row.loaded : 0) : 0;
    if (!s.debug && mass > 0 && core.weight(s.party[0]) + mass > core.capacity(s.party[0]) + 1e-8) {
        target.rewardError = english("phrase.ce5535b1fe5db9");
        return false;
    }
    if (row) {
        const moved = { ...row, qty, uid: qty === row.qty ? row.uid : 'surrendered-' + ++s.serial };
        row.qty -= qty;
        target.inventory = target.inventory.filter(x => x.qty > 0);
        s.party[0].inventory.push(moved);
    }
    target.cash = (target.cash || 0) - cash;
    s.cash += cash;
    if (offer.info) {
        s.quests[english("phrase.06cc6665ab03f6", { p0: s.location })] = 1;
        s.scouted[s.location + ':' + target.id] = core.day(s);
        if (s.ambush)
            s.ambush.intel = Math.min(3, s.ambush.intel + 1);
    }
    for (const p of target.personnel)
        if (p.status === 'hostile')
            p.status = 'escaped';
    commitBattle(s, target, false, 'coerced-transfer');
    s.resolved[target.encounterId] = core.day(s);
    s.target = null;
    s.lootOpen = false;
    s.speed = 0;
    if (s.activity)
        s.activity.interrupted = true;
    core.log(s, english("phrase.a880b714defc0f", { p0: (cash ? ' · ₽' + cash : ''), p1: (row ? ' · ' + qty + ' × ' + itemById[row.id].name : ''), p2: (offer.info ? ' · route information' : '') }));
    return true;
}
