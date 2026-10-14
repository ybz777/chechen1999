import { english } from './messages.mjs';
import { itemById, locationById, npcs } from './data.mjs';
import { selectedTrader, traders, roamingTraders, traderStatus, traderById } from './economy.mjs';
import { advanceWorld } from './rules.mjs';
import * as core from './engine.mjs';
export const radioChannels = [english("phrase.39896785e21750"), english("phrase.38eeb1f1c8db56"), english("phrase.ae6e98909c98e7"), english("phrase.ae55ea403754bb"), english("phrase.a49a8865249a76")];
export function intelligenceDefaults(s) { s.intelligence ||= { contacts: [], reports: [], calls: [], history: [], leads: [], completed: [], pendingCall: null, lastScan: 0, lastOutgoing: {} }; }
export function communicationDevices(s) { return s.party.flatMap(p => p.inventory.filter(x => x.condition > 0 && communicationType(itemById[x.id])).map(x => ({ stack: x, item: itemById[x.id], owner: p.name, equipped: Object.values(p.equipment).includes(x.uid) }))); }
export function communicationType(i) { return i.communicationType || (i.id === 'radio' ? 'receiver' : undefined); }
export const hasPhone = (s) => communicationDevices(s).some(d => communicationType(d.item) === 'phone');
export const hasRadio = (s) => communicationDevices(s).some(d => ['radio', 'receiver'].includes(communicationType(d.item) || ''));
// This is a fictional coarse infrastructure model, not a historical coverage map.
export function phoneService(s) { if (['nazran', 'slep'].includes(s.location))
    return { chance: .85, text: english("phrase.29b8903b91f5a7") }; if (['forest', 'mountain'].includes(locationById[s.location].terrain))
    return { chance: 0, text: english("phrase.e204cf4b81d52d") }; const year = core.year(s), chance = s.location === 'grozny' && year === 1999 ? .12 : locationById[s.location].terrain === 'urban' && year >= 2000 ? .55 : .25; return { chance, text: english("phrase.47d40fde859cd2") }; }
function busy(s) { return !!(s.pending || s.target || s.combat || s.outcome || s.personnelDialogue || s.hunt || s.lootOpen || s.roamingPopup || s.tradeOpen || s.dead || s.ending); }
function report(s, channel, kind, text, location, expires) { const r = { id: 'intel-report-' + ++s.serial, time: s.time, channel, kind, confidence: kind === 'useful' || kind === 'rare' ? 'confirmed' : 'unverified', text, location, expires }; s.intelligence.reports.unshift(r); s.intelligence.reports = s.intelligence.reports.slice(0, 100); core.log(s, text); return r; }
function history(s, c, direction, status, text) { s.intelligence.history.unshift({ id: 'call-record-' + ++s.serial, contactId: c.id, time: s.time, direction, status, text }); s.intelligence.history = s.intelligence.history.slice(0, 100); core.log(s, text); }
const eligibleNpcContacts = ['aisa', 'seda', 'musa', 'umar', 'madina', 'boris', 'kheda'];
export function acquirePhoneContact(s, npcId) { const npc = npcs.find(n => n.id === npcId); if (!npc || !eligibleNpcContacts.includes(npcId) || s.fallen.includes(npcId))
    return false; return addContact(s, { id: npcId, name: npc.name, number: english("phrase.5e5d9a0cdbd778", { p0: String(npcs.indexOf(npc) + 1).padStart(3, '0') }), city: s.location, npc: npcId, relationship: s.trust[npcId] || 0, acquiredAt: s.time }); }
function addContact(s, c) { if (s.intelligence.contacts.some(x => x.id === c.id))
    return false; s.intelligence.contacts.push(c); core.log(s, english("phrase.2819c809737b7d", { p0: c.name })); return true; }
export function nextIntelligenceAt(s) { if (s.intelligence.pendingCall || busy(s) || !hasPhone(s))
    return Infinity; return Math.min(...s.intelligence.calls.filter(c => c.status === 'queued' && c.expiresAt > s.time).map(c => Math.max(s.time, c.dueAt))); }
export function intelligencePulse(s) {
    intelligenceDefaults(s);
    const q = s.intelligence;
    for (const lead of q.leads)
        if (lead.status === 'active' && lead.expires <= s.time)
            lead.status = 'expired';
    for (const call of q.calls) {
        if (call.status === 'queued' && call.expiresAt <= s.time) {
            call.status = 'expired';
            const c = q.contacts.find(c => c.id === call.contactId);
            if (c)
                history(s, c, 'incoming', 'missed', english("phrase.db8289c46eb58b"));
        }
    }
    if (!hasPhone(s))
        return;
    for (const c of q.contacts) {
        const id = english("phrase.dd859cdefd633b", { p0: c.id });
        if (!q.calls.some(x => x.id === id) && !q.completed.includes(id) && !(c.npc && s.fallen.includes(c.npc)))
            q.calls.push({ id, contactId: c.id, dueAt: s.time + 45 + Math.floor(core.random(s) * 106), expiresAt: s.time + 1440, status: 'queued' });
    }
    if (q.pendingCall || busy(s))
        return;
    const call = q.calls.find(c => c.status === 'queued' && c.dueAt <= s.time && c.expiresAt > s.time);
    if (!call)
        return;
    const contact = q.contacts.find(c => c.id === call.contactId);
    if (contact.npc && s.fallen.includes(contact.npc) || phoneService(s).chance === 0 || core.random(s) >= phoneService(s).chance) {
        call.status = 'missed';
        history(s, contact, 'incoming', 'missed', english("phrase.faa2400702c3a6", { p0: contact.name }));
        return;
    }
    call.status = 'ringing';
    q.pendingCall = call.id;
    s.speed = 0;
    if (s.activity)
        s.activity.interrupted = true;
    core.log(s, english("phrase.6e56915d327342", { p0: contact.name }));
}
function contactNews(s, c) {
    const key = english("phrase.8b55eb05fe936a", { p0: c.id });
    if (s.intelligence.completed.includes(key)) {
        report(s, english("phrase.63dceb8800b2dd"), 'routine', english("phrase.578d1bf22fef82", { p0: c.name }));
        return;
    }
    s.intelligence.completed.push(key);
    if (c.merchant) {
        const t = traderById[c.merchant];
        if (t) {
            const rare = traders.find(t => t.city === c.city && t.type === 'hidden');
            if (rare) {
                if (!s.discovered.includes(c.city))
                    s.discovered.push(c.city);
                s.intelligence.leads.push({ id: english("phrase.21e06c85875c37", { p0: c.id }), title: english("phrase.8c9bd3ab13ae79", { p0: c.name }), location: c.city, site: rare.site, merchantId: rare.id, expires: s.time + 1440, status: 'active', kind: 'merchant' });
                s.quests[english("phrase.21e06c85875c37", { p0: c.id })] = 1;
                report(s, english("phrase.63dceb8800b2dd"), 'useful', english("phrase.e81a7b71b561e6"), c.city, s.time + 1440);
                return;
            }
        }
    }
    if (['aisa', 'seda'].includes(c.id)) {
        const loc = locationById[c.city], site = loc.sites.find(x => /clinic|hospital|medical/i.test(x));
        if (site) {
            s.intelligence.leads.push({ id: english("phrase.36b9f4025cee01", { p0: c.id }), title: english("phrase.8073ed0fc7f3ce", { p0: c.name }), location: c.city, site, expires: s.time + 1440, status: 'active', kind: 'medical' });
            s.quests[english("phrase.36b9f4025cee01", { p0: c.id })] = 1;
            if (!s.discovered.includes(c.city))
                s.discovered.push(c.city);
            report(s, english("phrase.63dceb8800b2dd"), 'useful', english("phrase.d374d9dafa12a2", { p0: loc.name, p1: site }), c.city, s.time + 1440);
            return;
        }
    }
    const destination = c.id === 'umar' || c.id === 'kheda' ? 'cache' : locationById[s.location].links[0];
    if (destination) {
        if (!s.discovered.includes(destination))
            s.discovered.push(destination);
        s.scouted[destination + ':phone-route'] = core.day(s);
        report(s, english("phrase.63dceb8800b2dd"), 'useful', english("phrase.f56940cb381e99", { p0: c.name, p1: locationById[destination].name }), destination);
    }
    else
        report(s, english("phrase.63dceb8800b2dd"), 'routine', english("phrase.835bed4c200c01", { p0: c.name }));
}
function decisionMinutes(s, n) { advanceWorld(s, n); s.speed = 0; if (s.activity) {
    s.activity.interrupted = true;
    s.activity.endAt = (s.activity.endAt || s.time) + n;
} }
export function intelligenceCommand(s, cmd) {
    if (!['intel-scan', 'intel-call', 'intel-answer', 'intel-ignore', 'intel-followup', 'intel-contact'].includes(cmd.type))
        return false;
    intelligenceDefaults(s);
    const q = s.intelligence;
    if (s.dead || s.ending)
        return true;
    if (cmd.type === 'intel-answer' || cmd.type === 'intel-ignore') {
        const call = q.calls.find(c => c.id === q.pendingCall && c.status === 'ringing'), c = call && q.contacts.find(c => c.id === call.contactId);
        if (!call || !c)
            return true;
        q.pendingCall = null;
        call.status = cmd.type === 'intel-answer' ? 'answered' : 'missed';
        q.completed.push(call.id);
        decisionMinutes(s, 3);
        if (cmd.type === 'intel-answer' && hasPhone(s)) {
            history(s, c, 'incoming', 'answered', english("phrase.d1fb9dbb983e74", { p0: c.name }));
            contactNews(s, c);
        }
        else
            history(s, c, 'incoming', 'missed', english("phrase.1f7261c284f4fe"));
        return true;
    }
    if (q.pendingCall || busy(s) && !(cmd.type === 'intel-contact' && s.tradeOpen))
        return true;
    if (cmd.type === 'intel-contact') {
        const t = selectedTrader(s);
        if (!t || !traderStatus(s, t).accessible || !['general', 'tools', 'valuables', 'rare'].includes(t.specialty))
            return true;
        if (addContact(s, { id: english("phrase.bc3d63758ab2db", { p0: t.id }), name: t.name, number: english("phrase.5e5d9a0cdbd778", { p0: String([...traders, ...roamingTraders].findIndex(x => x.id === t.id) + 100).padStart(3, '0') }), city: s.location, merchant: t.id, relationship: s.trust[t.npc] || 0, acquiredAt: s.time })) {
            s.trust[t.npc] = (s.trust[t.npc] || 0) + 1;
            decisionMinutes(s, 10);
        }
        return true;
    }
    if (s.activity) {
        core.log(s, english("phrase.2997c2aaa27763"));
        return true;
    }
    if (cmd.type === 'intel-scan') {
        if (!hasRadio(s) || !radioChannels.includes(cmd.channel) || s.time - q.lastScan < 20) {
            core.log(s, english("phrase.ba9fc9b3789e02"));
            return true;
        }
        decisionMinutes(s, 10);
        q.lastScan = s.time;
        const r = core.random(s), channel = cmd.channel, linked = locationById[s.location].links, destination = linked[Math.floor(core.random(s) * linked.length)] || s.location;
        if (r < .35)
            report(s, channel, 'routine', english("phrase.1edcd8c0de91b9"));
        else if (r < .56)
            report(s, channel, 'rumor', english("phrase.4a49a2884484c2", { p0: locationById[destination].name }), destination, s.time + 180);
        else if (r < .66)
            report(s, channel, 'misleading', english("phrase.25b133acc862ca"));
        else if (r < .96) {
            if (channel === english("phrase.39896785e21750") || channel === english("phrase.ae6e98909c98e7")) {
                const edge = [s.location, destination].sort().join(':');
                s.roads[edge] = { until: s.time + 120, reason: english("phrase.bdcc4999035e4c") };
                report(s, channel, 'useful', english("phrase.027763fa3545af", { p0: locationById[destination].name }), destination, s.time + 120);
            }
            else {
                if (!s.discovered.includes(destination))
                    s.discovered.push(destination);
                s.scouted[destination + ':radio'] = core.day(s);
                report(s, channel, 'useful', english("phrase.8dc951b702ff8d", { p0: locationById[destination].name }), destination, s.time + 360);
            }
        }
        else {
            const rare = traders.find(t => t.type === 'hidden' && t.city === s.location);
            if (rare && !s.discoveredMerchants.includes(rare.id) && !s.intelligence.leads.some(l => l.id === english("phrase.99718dace778af", { p0: rare.id }))) {
                s.intelligence.leads.push({ id: english("phrase.99718dace778af", { p0: rare.id }), title: english("phrase.200e3c751e5db1"), location: s.location, site: rare.site, merchantId: rare.id, expires: s.time + 360, status: 'active', kind: 'merchant' });
                s.quests[english("phrase.99718dace778af", { p0: rare.id })] = 1;
                report(s, channel, 'rare', english("phrase.9aa0828a3700b5"), s.location, s.time + 360);
            }
            else
                report(s, channel, 'rare', english("phrase.7683427d1090bf", { p0: locationById[destination].name }), destination);
            if (!s.discovered.includes(destination))
                s.discovered.push(destination);
        }
        return true;
    }
    if (cmd.type === 'intel-call') {
        const c = q.contacts.find(c => c.id === cmd.id);
        if (!c || !hasPhone(s) || c.npc && s.fallen.includes(c.npc))
            return true;
        if ((q.lastOutgoing[c.id] || 0) + 60 > s.time) {
            core.log(s, english("phrase.1117941ca4275a"));
            return true;
        }
        decisionMinutes(s, 5);
        q.lastOutgoing[c.id] = s.time;
        if (core.random(s) >= phoneService(s).chance) {
            history(s, c, 'outgoing', 'unavailable', english("phrase.66ea539fe0cde5", { p0: c.name, p1: phoneService(s).text }));
            return true;
        }
        c.relationship++;
        if (c.npc)
            s.trust[c.npc] = Math.max(s.trust[c.npc] || 0, c.relationship);
        history(s, c, 'outgoing', 'connected', english("phrase.0fca6b0072517d", { p0: c.name }));
        contactNews(s, c);
        return true;
    }
    if (cmd.type === 'intel-followup') {
        const lead = q.leads.find(l => l.id === cmd.id);
        if (!lead || lead.status !== 'active' || lead.expires <= s.time || q.completed.includes(lead.id))
            return true;
        if (s.location !== lead.location || lead.kind === 'medical' && s.site !== lead.site) {
            core.log(s, english("phrase.385b2738c8b4f9", { p0: locationById[lead.location].name, p1: lead.site }));
            return true;
        }
        if (lead.kind === 'medical') {
            if (!core.quantity(s, 'water')) {
                core.log(s, english("phrase.198793dc0fc8e2"));
                return true;
            }
            core.remove(s, 'water');
            s.cash += 40;
            s.rep.civilian += 2;
        }
        else {
            const t = traderById[lead.merchantId || ''];
            if (!t)
                return true;
            if (!s.discoveredMerchants.includes(t.id))
                s.discoveredMerchants.push(t.id);
            s.trust[t.npc] = Math.max(2, s.trust[t.npc] || 0);
        }
        lead.status = 'completed';
        q.completed.push(lead.id);
        s.quests[lead.id] = 2;
        decisionMinutes(s, 15);
        report(s, 'Follow-up', 'useful', english("phrase.5254607cdde443", { p0: lead.title, p1: (lead.kind === 'merchant' ? ' The merchant now appears in Market; stock and opening restrictions still apply.' : ' Clean water delivered; civilian standing improves.') }));
        return true;
    }
    return true;
}
export function validateIntelligence(s) { const q = s.intelligence; if (q === undefined)
    return; if (!q || !Array.isArray(q.contacts) || !Array.isArray(q.reports) || !Array.isArray(q.calls) || !Array.isArray(q.history) || !Array.isArray(q.leads) || !Array.isArray(q.completed) || !q.lastOutgoing || !Number.isFinite(q.lastScan))
    throw new Error(english("phrase.17b94ca4a019ba")); for (const records of [q.contacts, q.reports, q.calls, q.history, q.leads])
    if (new Set(records.map(r => r.id)).size !== records.length)
        throw new Error(english("phrase.bc206966a17afd")); if (new Set(q.completed).size !== q.completed.length || q.completed.some(x => typeof x !== 'string'))
    throw new Error(english("phrase.1822a58deb4506")); for (const c of q.contacts)
    if (!locationById[c.city] || typeof c.name !== 'string' || typeof c.number !== 'string' || !Number.isFinite(c.acquiredAt) || !Number.isInteger(c.relationship) || c.relationship < 0 || c.npc && !eligibleNpcContacts.includes(c.npc) || c.merchant && !traderById[c.merchant] || !c.npc && !c.merchant)
        throw new Error(english("phrase.c1a4d398a2b3e2")); for (const c of q.calls)
    if (!q.contacts.some(x => x.id === c.contactId) || !Number.isFinite(c.dueAt) || !Number.isFinite(c.expiresAt) || c.expiresAt <= c.dueAt || !['queued', 'ringing', 'answered', 'missed', 'expired'].includes(c.status))
        throw new Error(english("phrase.90837974ed114f")); if (q.pendingCall !== null && !q.calls.some(c => c.id === q.pendingCall && c.status === 'ringing') || q.calls.filter(c => c.status === 'ringing').length !== (q.pendingCall ? 1 : 0))
    throw new Error(english("phrase.1f8c8322f5404e")); for (const l of q.leads)
    if (!locationById[l.location] || !Number.isFinite(l.expires) || !['active', 'completed', 'expired'].includes(l.status) || !['medical', 'merchant'].includes(l.kind) || l.kind === 'medical' && !locationById[l.location].sites.includes(l.site) || l.kind === 'merchant' && !traderById[l.merchantId || ''])
        throw new Error(english("phrase.09bdee0e0d65e9")); for (const r of q.reports)
    if (!Number.isFinite(r.time) || typeof r.text !== 'string' || !['useful', 'routine', 'rumor', 'misleading', 'rare'].includes(r.kind) || r.location && !locationById[r.location] || r.expires !== undefined && !Number.isFinite(r.expires))
        throw new Error(english("phrase.8153e4e3683421")); for (const h of q.history)
    if (!q.contacts.some(c => c.id === h.contactId) || !Number.isFinite(h.time) || typeof h.text !== 'string')
        throw new Error(english("phrase.5d9b247a55fb00")); if (Object.values(q.lastOutgoing).some(t => !Number.isFinite(t)))
    throw new Error(english("phrase.f367f2d02198fb")); }
