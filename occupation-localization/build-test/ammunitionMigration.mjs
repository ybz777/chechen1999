import { english } from './messages.mjs';
const legacy={
  "mag-akm": {
    "ammo": "762x39",
    "capacity": 30
  },
  "mag-ak74": {
    "ammo": "545",
    "capacity": 30
  },
  "mag-svd": {
    "ammo": "762r",
    "capacity": 10
  },
  "mag-val": {
    "ammo": "9x39",
    "capacity": 20
  },
  "mag-vss": {
    "ammo": "9x39",
    "capacity": 10
  },
  "mag-sv98": {
    "ammo": "762r",
    "capacity": 10
  },
  "mag-bizon": {
    "ammo": "9x18",
    "capacity": 64
  }
};
const old = legacy;
export const ammunitionSchema = 1;
// Legacy feed devices are recovery metadata only; they are not catalog items.
export function migrateAmmunition(s) {
    if (!s || typeof s !== 'object')
        throw new Error(english("phrase.de1f1274f12fd0"));
    const owned = Array.isArray(s.ownedVehicles) ? s.ownedVehicles : [];
    const physical = [...(s.party || []).flatMap((p) => p.inventory || []), ...(s.shared || []), ...Object.values(s.storage || {}).flat(), ...(owned.length ? owned.flatMap((v) => v.cargo || []) : s.vehicle?.cargo || [])];
    const ids = physical.map((x) => x.uid);
    if (new Set(ids).size !== ids.length)
        throw new Error(english("phrase.cbda36f10adc28"));
    if (owned.length && s.vehicle?.uid) {
        const v = owned.find((v) => v.uid === s.vehicle.uid);
        if (v && JSON.stringify(v.cargo) !== JSON.stringify(s.vehicle.cargo))
            throw new Error(english("phrase.bde4f8612dac28"));
    }
    const replacements = new Map();
    const visit = (node) => {
        if (!node || typeof node !== 'object')
            return;
        if (Array.isArray(node)) {
            for (let n = node.length - 1; n >= 0; n--) {
                const x = node[n], m = x && old[x.id];
                if (m && typeof x.uid === 'string') {
                    if (!Number.isInteger(x.qty) || x.qty !== 1 || !Number.isInteger(x.loaded) || x.loaded < 0 || x.loaded > m.capacity || !Number.isFinite(x.condition) || x.condition < 0 || x.condition > 100 || x.ammo && x.ammo !== m.ammo)
                        throw new Error(english("phrase.f71159f7742585"));
                    if (x.loaded) {
                        const converted = { ...x, uid: 'ammo-from-' + x.uid, id: m.ammo, qty: x.loaded, loaded: 0 };
                        delete converted.ammo;
                        node[n] = converted;
                        replacements.set(x.uid, { uid: converted.uid, id: m.ammo, qty: converted.qty });
                    }
                    else {
                        node.splice(n, 1);
                        replacements.set(x.uid, null);
                    }
                }
                else
                    visit(x);
            }
            return;
        }
        for (const [key, value] of Object.entries(node)) {
            if (key === 'stock' && value && typeof value === 'object') {
                for (const id of Object.keys(old))
                    delete value[id];
            }
            else
                visit(value);
        }
    };
    visit(s);
    const clean = (node) => {
        if (!node || typeof node !== 'object')
            return;
        if (node.equipment)
            for (const [slot, uid] of Object.entries(node.equipment))
                if (replacements.has(uid))
                    delete node.equipment[slot];
        if (node.offer && old[node.offer.id]) {
            const replacement = replacements.get(node.offer.uid);
            if (replacement) {
                node.offer = { ...node.offer, ...replacement, qty: replacement.qty };
            }
            else {
                delete node.offer.id;
                delete node.offer.uid;
                delete node.offer.qty;
                if (!node.offer.cash && !node.offer.info) {
                    node.threatStep = 'failed';
                    node.rewardManaging = false;
                    node.threatResult = { success: false, message: english("phrase.0bbc84c403a5d6") };
                    s.lootOpen = false;
                }
            }
        }
        if (Array.isArray(node.gearUids))
            node.gearUids = node.gearUids.flatMap((uid) => replacements.has(uid) ? replacements.get(uid) ? [replacements.get(uid).uid] : [] : [uid]);
        for (const value of Object.values(node))
            if (value && typeof value === 'object')
                Array.isArray(value) ? value.forEach(clean) : clean(value);
    };
    clean(s);
    if (owned.length && s.vehicle?.uid) {
        const v = owned.find((v) => v.uid === s.vehicle.uid);
        if (v)
            s.vehicle = v;
    }
    s.ammunitionSchema = ammunitionSchema;
    return s;
}
