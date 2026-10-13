import { cashLoot } from './currency.mjs';
import { itemById } from './data.mjs';
import * as core from './engine.mjs';
import { advanceWorld } from './rules.mjs';
import { positionById, preparationChance, encounterChance, encounterChoices, encounterLoot } from './ambush.mjs';
import { knownTraders, selectedTrader, traderStatus, traders, traderById, hiddenDiscoveryChance } from './economy.mjs';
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
        if (core.ambushExclusive(s) || s.pending || s.combat || s.outcome || s.roamingPopup || s.lootOpen || s.activity && !s.activity.interrupted)
            return true;
        const t = knownTraders(s).find(t => t.id === cmd.id);
        if (t && traderStatus(s, t).accessible) {
            s.merchantId = t.id;
            s.tradeOpen = true;
            s.speed = 0;
            delete s.tradeResult;
            core.stock(s);
        }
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
            const t = traderById[visit.id];
            if (!t || t.type !== 'roaming' || visit.city !== s.location || !t.route?.includes(s.location) || !traderStatus(s, t).accessible) {
                core.log(s, 'This seller is no longer available for a temporary visit.');
                s.speed = 0;
                return true;
            }
            s.tradeOpen = true;
            delete s.tradeResult;
            s.roamingVisit = { id: visit.id, city: s.location, expires: s.time + 120, accepted: true };
            s.merchantId = visit.id;
            core.stock(s);
            core.log(s, 'Temporary trading visit accepted; available for two simulated hours.');
        }
        else
            core.log(s, 'You move on; no roaming trader access was granted.');
        s.speed = 0;
        return true;
    }
    if (cmd.type === 'select-merchant') {
        const t = knownTraders(s).find(t => t.id === cmd.id);
        if (t && traderStatus(s, t).accessible) {
            s.merchantId = t.id;
            core.stock(s);
        }
        return true;
    }
    if (cmd.type === 'opening-complete') {
        s.speed = 0;
        core.log(s, 'The wait until opening is complete. Check current hours and service restrictions.');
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
        const key = 'hidden-lead:' + t.id;
        if (s.searched[key] === core.day(s)) {
            core.log(s, 'No new lead from this seller today.');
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
            core.log(s, 'A private introduction reveals ' + h.name + '. Opening hours and service restrictions still apply.');
        }
        else
            core.log(s, 'No reliable introduction emerges. Negotiation, trust and reputation influence these uncertain leads.');
        return true;
    }
    if (cmd.type === 'end-ambush') {
        s.activity = null;
        s.speed = 0;
        if (s.ambush) {
            s.ambush.prepared = false;
            core.log(s, 'Ambush ended; only elapsed time was consumed. Placed hazards remain recorded at this position.');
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
        core.log(s, success ? 'Position established. Traffic estimates remain uncertain.' : 'The approach appears compromised; choose another position or try again.');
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
            core.log(s, 'One mine committed to the abstract ambush state; future passage may miss, detect or trigger it.');
        }
        else
            core.log(s, 'No safe placement was completed; the inventory item was retained.');
        return true;
    }
    if (cmd.type === 'wait') {
        if (!s.ambush?.prepared || s.ambush.city !== s.location || !positionById[s.ambush.position] || s.activity || ![1, 3, 6].includes(cmd.hours)) {
            core.log(s, 'Select a local position and Get in Position before a 1, 3 or 6 hour wait.');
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
                target.offer = cmd.action === 'demand-cash' ? { cash: Math.max(1, Math.floor((target.cash || 0) * .6)) } : cmd.action === 'demand-item' ? { id: row.id, uid: row.uid, qty: Math.min(row.qty, itemById[row.id].category === 'Ammunition' ? 10 : 1) } : { info: true };
                target.threatStep = 'reward';
                target.threatResult = { success: true, message: 'The threat succeeds. The target agrees to the displayed concession; nothing has transferred yet.' };
                target.notes.push(target.threatResult.message);
                s.lootOpen = true;
                s.speed = 0;
                return true;
            }
            const reaction = core.random(s), reason = t.faction !== 'civilian' && reaction > .65 ? 'The armed escort refuses and prepares to resist.' : reaction > .8 ? 'The group raises an alarm and refuses your demand.' : 'The target refuses the demand.';
            if (reaction > .8 && s.ambush) {
                s.ambush.visits += 2;
                s.ambush.quality *= .8;
            }
            target.threatStep = 'failed';
            target.threatResult = { success: false, message: 'Threat failed — ' + reason + ' Choose whether to attack or let the target go.' };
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
            target.notes.push(success ? 'Observed equipment and group estimate are clearer.' : 'Poor visibility leaves the group uncertain.');
            return true;
        }
        if (cmd.action === 'contact' || cmd.action === 'warning') {
            if (cmd.action === 'warning')
                target.warned = true;
            target.stage = 'reaction';
            target.notes.push(success ? cmd.action === 'warning' ? 'The group pauses at your warning.' : 'Cautious contact opens a conversation.' : 'They react warily and prepare to move on.');
            target.morale = Math.max(0, (target.morale ?? 70) + (success ? -10 : 10));
            return true;
        }
        if (cmd.action === 'recover' && success) {
            for (const p of target.personnel)
                p.status = 'escaped';
            commitBattle(s, target, true, 'salvage');
            s.target = null;
            s.resolved[target.encounterId] = core.day(s);
            s.outcome = { title: 'Portable stores recovered safely', text: 'The disabled vehicle remains here. Only portable crew supplies may be collected; its mounted armament is excluded.', image: '/art/outcome-victory.png' };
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
            s.outcome = { title: 'The group surrenders', text: 'Surviving personnel surrender equipment. Review equipment and continue opens the loot immediately.', image: '/art/outcome-agreement.png' };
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
            target.notes.push(success ? 'Aid is accepted. The travelers continue.' : 'You leave water within reach and withdraw.');
        }
        else if (['trade', 'negotiate'].includes(cmd.action)) {
            if (success) {
                s.rep[t.faction] += 2;
                s.scouted[s.location + ':' + t.id] = core.day(s);
            }
            target.notes.push(success ? 'A conversation yields route information; both groups disengage.' : 'The group declines conversation and moves away.');
        }
        else
            target.notes.push('You leave the traffic undisturbed.');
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
        target.rewardError = 'The promised reward no longer matches the target’s actual possessions.';
        return false;
    }
    const mass = row ? itemById[row.id].weight * qty + (itemById[row.id].ammo ? itemById[itemById[row.id].ammo].weight * row.loaded : 0) : 0;
    if (!s.debug && mass > 0 && core.weight(s.party[0]) + mass > core.capacity(s.party[0]) + 1e-8) {
        target.rewardError = 'Inventory has insufficient carrying capacity. Clear space before taking the whole reward.';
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
        s.quests['coerced-route:' + s.location] = 1;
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
    core.log(s, 'Collected the agreed reward' + (cash ? ' · ₽' + cash : '') + (row ? ' · ' + qty + ' × ' + itemById[row.id].name : '') + (offer.info ? ' · route information' : '') + '. The encounter is resolved; explicitly continue waiting.');
    return true;
}
