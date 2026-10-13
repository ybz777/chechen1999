import { encode, decode } from './campaign.mjs';
export const SAVE_PREFIX = 'stranded-chechnya-v1-';
export function persistCampaign(storage, s, slot = 'auto') {
    if (s.dead) {
        const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter((k) => !!k && k.startsWith(SAVE_PREFIX));
        for (const key of keys) {
            try {
                const saved = JSON.parse(storage.getItem(key) || 'null');
                if (saved?.state?.campaignId === s.campaignId)
                    storage.removeItem(key);
            }
            catch { /* Preserve unrelated or incompatible user data. */ }
        }
        const ledgerKey = SAVE_PREFIX + 'death-ledger';
        let ledger = [];
        try {
            ledger = JSON.parse(storage.getItem(ledgerKey) || '[]');
            if (!Array.isArray(ledger))
                ledger = [];
        }
        catch { }
        if (!ledger.some(x => x.id === s.campaignId))
            ledger.push({ id: s.campaignId, name: s.profile.name, background: s.profile.background, date: s.time, location: s.location, fallen: s.fallen, debug: s.debugUsed, rep: s.rep, cash: s.cash, injuries: s.injuries, entries: s.history.slice(0, 20) });
        storage.setItem(ledgerKey, JSON.stringify(ledger));
        return;
    }
    const value = encode(s);
    storage.setItem(SAVE_PREFIX + 'campaign-' + s.campaignId + '-' + slot, value);
    storage.setItem(SAVE_PREFIX + (s.debugUsed ? 'debug-' : '') + slot, value);
}
export function restoreCampaign(storage, raw) { const s = decode(raw); let ledger = []; try {
    ledger = JSON.parse(storage.getItem(SAVE_PREFIX + 'death-ledger') || '[]');
}
catch { } if (Array.isArray(ledger) && ledger.some(entry => entry.id === s.campaignId))
    throw new Error('This campaign has ended permanently. Its death record prevents restoring an earlier snapshot.'); return s; }
