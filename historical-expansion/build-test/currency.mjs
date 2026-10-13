// The carried ruble stack is the wallet's representation, never a second balance.
export function syncWallet(s) {
    s.cash = Math.max(0, Math.round(s.cash));
    const p = s.party[0], rows = p.inventory.filter(x => x.id === 'rubles');
    if (s.cash > 0) {
        const wallet = rows[0] || { uid: 'wallet-' + ++s.serial, id: 'rubles', qty: 0, condition: 100, loaded: 0 };
        wallet.qty = s.cash;
        wallet.condition = 100;
        wallet.loaded = 0;
        if (!rows.length)
            p.inventory.push(wallet);
        else if (rows.length > 1)
            p.inventory = p.inventory.filter(x => x.id !== 'rubles' || x === wallet);
    }
    else
        p.inventory = p.inventory.filter(x => x.id !== 'rubles');
    s.currencyMode = 'wallet';
    return s;
}
export function creditRubles(s, qty) { if (!Number.isInteger(qty) || qty < 0)
    return false; s.cash += qty; syncWallet(s); return true; }
export function cashLoot(s, cash) { return cash > 0 ? [{ uid: 'cash-loot-' + ++s.serial, id: 'rubles', qty: Math.floor(cash), condition: 100, loaded: 0 }] : []; }
