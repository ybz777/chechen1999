import { english } from './messages.mjs';
import { knownTraders, traderById, traderStatus } from './economy.mjs';
import { ambushExclusive, log, stock } from './engine.mjs';
// Every entry point resolves the canonical seller and the same availability gate.
export function openTrader(s, id, temporary = false) {
    const fail = (message) => { s.tradeNotice = message; log(s, message); return false; };
    if (s.dead || s.ending || ambushExclusive(s) || s.pending || s.combat || s.outcome || s.target || s.lootOpen || s.roamingPopup || s.intelligence?.pendingCall)
        return fail(english("phrase.9b17531a7c7f25"));
    if (s.activity && s.speed > 0)
        return fail(english("phrase.480cfbfd2e28ac"));
    const t = traderById[id];
    if (!t)
        return fail(english("phrase.fc9d7fc420c893"));
    if (temporary) {
        if (t.type !== 'roaming' || !t.route?.includes(s.location))
            return fail(english("phrase.c7e4e0b6876200"));
    }
    else if (!knownTraders(s).some(t => t.id === id))
        return fail(t.type === 'roaming' ? english("phrase.b8ba7d8bc49885") : english("phrase.0a7f10b1d0c2cc"));
    const status = traderStatus(s, t);
    if (!status.accessible)
        return fail(t.name + ': ' + status.message + '.');
    if (temporary && !(s.roamingVisit?.id === id && s.roamingVisit.city === s.location && s.roamingVisit.expires > s.time))
        s.roamingVisit = { id, city: s.location, accepted: true, expires: s.time + 120 };
    if (s.tradeOpen && s.merchantId === id)
        return true;
    s.merchantId = id;
    s.tradeOpen = true;
    s.speed = 0;
    if (s.activity)
        s.activity.interrupted = true;
    delete s.tradeResult;
    delete s.tradeNotice;
    stock(s);
    return true;
}
