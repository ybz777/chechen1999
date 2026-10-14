import { english } from './messages.mjs';
const portraits=[
  {
    "id": "grozny-provisions",
    "portrait": "/art/merchant-grozny-provisions.png",
    "identity": "grozny-provisions",
    "reused": false
  },
  {
    "id": "grozny-medical",
    "portrait": "/art/npc-aisa.png",
    "identity": "grozny-medical",
    "reused": true
  },
  {
    "id": "grozny-general",
    "portrait": "/art/merchant-grozny-general.png",
    "identity": "grozny-general",
    "reused": false
  },
  {
    "id": "grozny-clothing",
    "portrait": "/art/merchant-grozny-clothing.png",
    "identity": "grozny-clothing",
    "reused": false
  },
  {
    "id": "grozny-tools",
    "portrait": "/art/merchant-grozny-tools.png",
    "identity": "grozny-tools",
    "reused": false
  },
  {
    "id": "grozny-valuables",
    "portrait": "/art/merchant-grozny-valuables.png",
    "identity": "grozny-valuables",
    "reused": false
  },
  {
    "id": "grozny-surplus",
    "portrait": "/art/merchant-grozny-surplus.png",
    "identity": "grozny-surplus",
    "reused": false
  },
  {
    "id": "grozny-firearms",
    "portrait": "/art/merchant-grozny-firearms.png",
    "identity": "grozny-firearms",
    "reused": false
  },
  {
    "id": "argun-provisions",
    "portrait": "/art/npc-madina-v2.png",
    "identity": "madina",
    "reused": true
  },
  {
    "id": "argun-medical",
    "portrait": "/art/merchant-argun-medical.png",
    "identity": "argun-medical",
    "reused": false
  },
  {
    "id": "argun-tools",
    "portrait": "/art/merchant-argun-tools.png",
    "identity": "argun-tools",
    "reused": false
  },
  {
    "id": "argun-clothing",
    "portrait": "/art/merchant-argun-clothing.png",
    "identity": "argun-clothing",
    "reused": false
  },
  {
    "id": "argun-surplus",
    "portrait": "/art/merchant-argun-surplus.png",
    "identity": "argun-surplus",
    "reused": false
  },
  {
    "id": "argun-firearms",
    "portrait": "/art/merchant-argun-firearms.png",
    "identity": "argun-firearms",
    "reused": false
  },
  {
    "id": "gudermes-provisions",
    "portrait": "/art/npc-madina-v2.png",
    "identity": "madina",
    "reused": true
  },
  {
    "id": "gudermes-medical",
    "portrait": "/art/merchant-gudermes-medical.png",
    "identity": "gudermes-medical",
    "reused": false
  },
  {
    "id": "gudermes-tools",
    "portrait": "/art/npc-musa-v2.png",
    "identity": "gudermes-tools",
    "reused": true
  },
  {
    "id": "gudermes-clothing",
    "portrait": "/art/merchant-gudermes-clothing.png",
    "identity": "gudermes-clothing",
    "reused": false
  },
  {
    "id": "gudermes-surplus",
    "portrait": "/art/merchant-gudermes-surplus.png",
    "identity": "gudermes-surplus",
    "reused": false
  },
  {
    "id": "gudermes-firearms",
    "portrait": "/art/merchant-gudermes-firearms.png",
    "identity": "gudermes-firearms",
    "reused": false
  },
  {
    "id": "shali-provisions",
    "portrait": "/art/merchant-shali-provisions.png",
    "identity": "shali-provisions",
    "reused": false
  },
  {
    "id": "shali-medical",
    "portrait": "/art/merchant-shali-medical.png",
    "identity": "shali-medical",
    "reused": false
  },
  {
    "id": "shali-tools",
    "portrait": "/art/npc-ruslan.png",
    "identity": "shali-tools",
    "reused": true
  },
  {
    "id": "shali-clothing",
    "portrait": "/art/merchant-shali-clothing.png",
    "identity": "shali-clothing",
    "reused": false
  },
  {
    "id": "shali-surplus",
    "portrait": "/art/merchant-shali-surplus.png",
    "identity": "shali-surplus",
    "reused": false
  },
  {
    "id": "shali-firearms",
    "portrait": "/art/merchant-shali-firearms.png",
    "identity": "shali-firearms",
    "reused": false
  },
  {
    "id": "urus-provisions",
    "portrait": "/art/merchant-urus-provisions.png",
    "identity": "urus-provisions",
    "reused": false
  },
  {
    "id": "urus-medical",
    "portrait": "/art/merchant-urus-medical.png",
    "identity": "urus-medical",
    "reused": false
  },
  {
    "id": "urus-tools",
    "portrait": "/art/merchant-urus-tools.png",
    "identity": "urus-tools",
    "reused": false
  },
  {
    "id": "urus-clothing",
    "portrait": "/art/merchant-urus-clothing.png",
    "identity": "urus-clothing",
    "reused": false
  },
  {
    "id": "urus-surplus",
    "portrait": "/art/merchant-urus-surplus.png",
    "identity": "urus-surplus",
    "reused": false
  },
  {
    "id": "urus-firearms",
    "portrait": "/art/merchant-urus-firearms.png",
    "identity": "urus-firearms",
    "reused": false
  },
  {
    "id": "achkhoy-provisions",
    "portrait": "/art/npc-adam-v2.png",
    "identity": "achkhoy-provisions",
    "reused": true
  },
  {
    "id": "achkhoy-general",
    "portrait": "/art/merchant-achkhoy-general.png",
    "identity": "achkhoy-general",
    "reused": false
  },
  {
    "id": "samashki-general",
    "portrait": "/art/merchant-samashki-general.png",
    "identity": "samashki-general",
    "reused": false
  },
  {
    "id": "slep-provisions",
    "portrait": "/art/merchant-slep-provisions.png",
    "identity": "slep-provisions",
    "reused": false
  },
  {
    "id": "slep-general",
    "portrait": "/art/merchant-slep-general.png",
    "identity": "slep-general",
    "reused": false
  },
  {
    "id": "nazran-provisions",
    "portrait": "/art/merchant-nazran-provisions.png",
    "identity": "nazran-provisions",
    "reused": false
  },
  {
    "id": "nazran-medical",
    "portrait": "/art/npc-seda.png",
    "identity": "nazran-medical",
    "reused": true
  },
  {
    "id": "nazran-general",
    "portrait": "/art/merchant-nazran-general.png",
    "identity": "nazran-general",
    "reused": false
  },
  {
    "id": "nazran-clothing",
    "portrait": "/art/merchant-nazran-clothing.png",
    "identity": "nazran-clothing",
    "reused": false
  },
  {
    "id": "nazran-tools",
    "portrait": "/art/merchant-nazran-tools.png",
    "identity": "nazran-tools",
    "reused": false
  },
  {
    "id": "nazran-valuables",
    "portrait": "/art/merchant-nazran-valuables.png",
    "identity": "nazran-valuables",
    "reused": false
  },
  {
    "id": "tolstoy-provisions",
    "portrait": "/art/merchant-tolstoy-provisions.png",
    "identity": "tolstoy-provisions",
    "reused": false
  },
  {
    "id": "tolstoy-general",
    "portrait": "/art/merchant-tolstoy-general.png",
    "identity": "tolstoy-general",
    "reused": false
  },
  {
    "id": "chervlennaya-provisions",
    "portrait": "/art/merchant-chervlennaya-provisions.png",
    "identity": "chervlennaya-provisions",
    "reused": false
  },
  {
    "id": "chervlennaya-general",
    "portrait": "/art/merchant-chervlennaya-general.png",
    "identity": "chervlennaya-general",
    "reused": false
  },
  {
    "id": "shelkovskaya-provisions",
    "portrait": "/art/merchant-shelkovskaya-provisions.png",
    "identity": "shelkovskaya-provisions",
    "reused": false
  },
  {
    "id": "shelkovskaya-general",
    "portrait": "/art/merchant-shelkovskaya-general.png",
    "identity": "shelkovskaya-general",
    "reused": false
  },
  {
    "id": "kurchaloy-provisions",
    "portrait": "/art/merchant-kurchaloy-provisions.png",
    "identity": "kurchaloy-provisions",
    "reused": false
  },
  {
    "id": "kurchaloy-general",
    "portrait": "/art/merchant-kurchaloy-general.png",
    "identity": "kurchaloy-general",
    "reused": false
  },
  {
    "id": "vedeno-general",
    "portrait": "/art/merchant-vedeno-general.png",
    "identity": "vedeno-general",
    "reused": false
  },
  {
    "id": "nozhay-general",
    "portrait": "/art/merchant-nozhay-general.png",
    "identity": "nozhay-general",
    "reused": false
  },
  {
    "id": "shatoy-general",
    "portrait": "/art/merchant-shatoy-general.png",
    "identity": "shatoy-general",
    "reused": false
  },
  {
    "id": "gorge-general",
    "portrait": "/art/merchant-gorge-general.png",
    "identity": "gorge-general",
    "reused": false
  },
  {
    "id": "itum-general",
    "portrait": "/art/merchant-itum-general.png",
    "identity": "itum-general",
    "reused": false
  },
  {
    "id": "bamut-general",
    "portrait": "/art/merchant-bamut-general.png",
    "identity": "bamut-general",
    "reused": false
  },
  {
    "id": "vedeno-medical",
    "portrait": "/art/merchant-vedeno-medical.png",
    "identity": "vedeno-medical",
    "reused": false
  },
  {
    "id": "vedeno-tools",
    "portrait": "/art/merchant-vedeno-tools.png",
    "identity": "vedeno-tools",
    "reused": false
  },
  {
    "id": "nozhay-medical",
    "portrait": "/art/merchant-nozhay-medical.png",
    "identity": "nozhay-medical",
    "reused": false
  },
  {
    "id": "nozhay-tools",
    "portrait": "/art/merchant-nozhay-tools.png",
    "identity": "nozhay-tools",
    "reused": false
  },
  {
    "id": "shatoy-medical",
    "portrait": "/art/merchant-shatoy-medical.png",
    "identity": "shatoy-medical",
    "reused": false
  },
  {
    "id": "shatoy-tools",
    "portrait": "/art/merchant-shatoy-tools.png",
    "identity": "shatoy-tools",
    "reused": false
  },
  {
    "id": "gorge-medical",
    "portrait": "/art/merchant-gorge-medical.png",
    "identity": "gorge-medical",
    "reused": false
  },
  {
    "id": "gorge-tools",
    "portrait": "/art/merchant-gorge-tools.png",
    "identity": "gorge-tools",
    "reused": false
  },
  {
    "id": "itum-medical",
    "portrait": "/art/merchant-itum-medical.png",
    "identity": "itum-medical",
    "reused": false
  },
  {
    "id": "itum-tools",
    "portrait": "/art/merchant-itum-tools.png",
    "identity": "itum-tools",
    "reused": false
  },
  {
    "id": "grozny-rare",
    "portrait": "/art/merchant-grozny-rare.png",
    "identity": "grozny-rare",
    "reused": false
  },
  {
    "id": "gudermes-rare",
    "portrait": "/art/merchant-gudermes-rare.png",
    "identity": "gudermes-rare",
    "reused": false
  },
  {
    "id": "shali-rare",
    "portrait": "/art/merchant-shali-rare.png",
    "identity": "shali-rare",
    "reused": false
  },
  {
    "id": "argun-rare",
    "portrait": "/art/merchant-argun-rare.png",
    "identity": "argun-rare",
    "reused": false
  },
  {
    "id": "vedeno-rare",
    "portrait": "/art/merchant-vedeno-rare.png",
    "identity": "vedeno-rare",
    "reused": false
  },
  {
    "id": "kheda",
    "portrait": "/art/npc-kheda-v2.png",
    "identity": "kheda",
    "reused": true
  },
  {
    "id": "grozny-fuel",
    "portrait": "/art/merchant-grozny-fuel.png",
    "identity": "grozny-fuel",
    "reused": false
  },
  {
    "id": "grozny-vehicles",
    "portrait": "/art/merchant-grozny-vehicles.png",
    "identity": "grozny-vehicles",
    "reused": false
  },
  {
    "id": "argun-fuel",
    "portrait": "/art/merchant-argun-fuel.png",
    "identity": "argun-fuel",
    "reused": false
  },
  {
    "id": "argun-vehicles",
    "portrait": "/art/merchant-argun-vehicles.png",
    "identity": "argun-vehicles",
    "reused": false
  },
  {
    "id": "gudermes-fuel",
    "portrait": "/art/merchant-gudermes-fuel.png",
    "identity": "gudermes-fuel",
    "reused": false
  },
  {
    "id": "gudermes-vehicles",
    "portrait": "/art/merchant-gudermes-vehicles.png",
    "identity": "gudermes-vehicles",
    "reused": false
  },
  {
    "id": "shali-fuel",
    "portrait": "/art/merchant-shali-fuel.png",
    "identity": "shali-fuel",
    "reused": false
  },
  {
    "id": "shali-vehicles",
    "portrait": "/art/merchant-shali-vehicles.png",
    "identity": "shali-vehicles",
    "reused": false
  },
  {
    "id": "urus-fuel",
    "portrait": "/art/merchant-urus-fuel.png",
    "identity": "urus-fuel",
    "reused": false
  },
  {
    "id": "urus-vehicles",
    "portrait": "/art/merchant-urus-vehicles.png",
    "identity": "urus-vehicles",
    "reused": false
  },
  {
    "id": "achkhoy-fuel",
    "portrait": "/art/merchant-achkhoy-fuel.png",
    "identity": "achkhoy-fuel",
    "reused": false
  },
  {
    "id": "achkhoy-vehicles",
    "portrait": "/art/merchant-achkhoy-vehicles.png",
    "identity": "achkhoy-vehicles",
    "reused": false
  },
  {
    "id": "slep-fuel",
    "portrait": "/art/merchant-slep-fuel.png",
    "identity": "slep-fuel",
    "reused": false
  },
  {
    "id": "slep-vehicles",
    "portrait": "/art/merchant-slep-vehicles.png",
    "identity": "slep-vehicles",
    "reused": false
  },
  {
    "id": "nazran-fuel",
    "portrait": "/art/merchant-nazran-fuel.png",
    "identity": "nazran-fuel",
    "reused": false
  },
  {
    "id": "nazran-vehicles",
    "portrait": "/art/merchant-nazran-vehicles.png",
    "identity": "nazran-vehicles",
    "reused": false
  },
  {
    "id": "tolstoy-fuel",
    "portrait": "/art/merchant-tolstoy-fuel.png",
    "identity": "tolstoy-fuel",
    "reused": false
  },
  {
    "id": "tolstoy-vehicles",
    "portrait": "/art/merchant-tolstoy-vehicles.png",
    "identity": "tolstoy-vehicles",
    "reused": false
  },
  {
    "id": "chervlennaya-fuel",
    "portrait": "/art/merchant-chervlennaya-fuel.png",
    "identity": "chervlennaya-fuel",
    "reused": false
  },
  {
    "id": "chervlennaya-vehicles",
    "portrait": "/art/merchant-chervlennaya-vehicles.png",
    "identity": "chervlennaya-vehicles",
    "reused": false
  },
  {
    "id": "shelkovskaya-fuel",
    "portrait": "/art/merchant-shelkovskaya-fuel.png",
    "identity": "shelkovskaya-fuel",
    "reused": false
  },
  {
    "id": "shelkovskaya-vehicles",
    "portrait": "/art/merchant-shelkovskaya-vehicles.png",
    "identity": "shelkovskaya-vehicles",
    "reused": false
  },
  {
    "id": "kurchaloy-fuel",
    "portrait": "/art/merchant-kurchaloy-fuel.png",
    "identity": "kurchaloy-fuel",
    "reused": false
  },
  {
    "id": "kurchaloy-vehicles",
    "portrait": "/art/merchant-kurchaloy-vehicles.png",
    "identity": "kurchaloy-vehicles",
    "reused": false
  },
  {
    "id": "boris-roaming",
    "portrait": "/art/npc-boris-v2.png",
    "identity": "boris-roaming",
    "reused": true
  },
  {
    "id": "roaming-provisions",
    "portrait": "/art/merchant-roaming-provisions.png",
    "identity": "roaming-provisions",
    "reused": false
  },
  {
    "id": "roaming-clothing",
    "portrait": "/art/merchant-roaming-clothing.png",
    "identity": "roaming-clothing",
    "reused": false
  },
  {
    "id": "city-food",
    "portrait": "/art/merchant-city-food.png",
    "identity": "city-food",
    "reused": false
  },
  {
    "id": "city-medical",
    "portrait": "/art/merchant-city-medical.png",
    "identity": "city-medical",
    "reused": false
  },
  {
    "id": "city-clothing",
    "portrait": "/art/merchant-city-clothing.png",
    "identity": "city-clothing",
    "reused": false
  },
  {
    "id": "city-surplus",
    "portrait": "/art/merchant-city-surplus.png",
    "identity": "city-surplus",
    "reused": false
  },
  {
    "id": "city-cargo",
    "portrait": "/art/merchant-city-cargo.png",
    "identity": "city-cargo",
    "reused": false
  }
];
import { items, itemById, locations, locationById } from './data.mjs';
import { isHistorical, drawHistorical, acquisitionFor } from './distribution.mjs';
const specialties = {
    provisions: { categories: [english("phrase.e4eb18069d65aa"), english("phrase.7ca7dea906800f"), english("phrase.6be75605dc98cd")], source: 'civilian', hours: [7, 19], price: 1, refresh: 12 },
    medical: { categories: [english("phrase.fec80bef0d8a00")], source: 'medical', hours: [8, 20], price: 1.12, refresh: 24 },
    general: { categories: [english("phrase.1710782c5d15b9"), english("phrase.f5ba1f5823a375"), english("phrase.e4eb18069d65aa"), english("phrase.7ca7dea906800f"), english("phrase.6be75605dc98cd"), english("phrase.252abc95d19bca"), english("phrase.b4e929d8bcfe04"), english("phrase.5bea3ab36d8847"), english("phrase.ea93d6a262ecb8"), english("phrase.fd10a146e9625b"), english("phrase.919a92533fbe1d"), english("phrase.5118f76d9067ed"), english("phrase.2e24eb8ac3378a")], source: 'civilian', hours: [8, 18], price: 1.04, refresh: 18 },
    clothing: { categories: [english("phrase.5bea3ab36d8847"), english("phrase.0e97ad021672d4"), english("phrase.5118f76d9067ed")], source: 'civilian', hours: [9, 17], price: 1.05, refresh: 24 },
    surplus: { categories: [english("phrase.5bea3ab36d8847"), english("phrase.0e97ad021672d4"), english("phrase.f5ba1f5823a375"), english("phrase.6be75605dc98cd"), english("phrase.5118f76d9067ed")], source: 'federal', hours: [8, 17], price: 1.14, refresh: 24 },
    firearms: { categories: [english("phrase.1710782c5d15b9"), english("phrase.f5ba1f5823a375"), english("phrase.1ec0b161fe049a")], source: 'federal', hours: [10, 18], price: 1.2, refresh: 24 },
    tools: { categories: [english("phrase.ea93d6a262ecb8"), english("phrase.a80f942f411203"), english("phrase.fd10a146e9625b"), english("phrase.6be75605dc98cd"), english("phrase.919a92533fbe1d")], source: 'mechanic', hours: [8, 18], price: 1.08, refresh: 12 },
    valuables: { categories: [english("phrase.252abc95d19bca"), english("phrase.b4e929d8bcfe04"), english("phrase.6be75605dc98cd"), english("phrase.919a92533fbe1d")], source: 'civilian', hours: [10, 16], price: 1.25, refresh: 24 },
    vehicles: { categories: [english("phrase.a80f942f411203")], source: 'mechanic', hours: [8, 18], price: 1.12, refresh: 48 },
    fuel: { categories: [english("phrase.a80f942f411203")], source: 'mechanic', hours: [7, 19], price: 1.04, refresh: 24 },
    rare: { categories: [english("phrase.1710782c5d15b9"), english("phrase.22614ace1aef77"), english("phrase.01a4847fb229da"), english("phrase.f57afb7d275a26"), english("phrase.0e97ad021672d4"), english("phrase.1ec0b161fe049a"), english("phrase.f5ba1f5823a375"), english("phrase.5118f76d9067ed"), english("phrase.ea93d6a262ecb8"), english("phrase.919a92533fbe1d")], source: 'specialist', hours: [20, 2], price: 1.42, refresh: 36 }
};
export const cityScale = (id) => id === 'grozny' || id === 'nazran' ? 4 : ['gudermes', 'argun', 'shali', 'urus'].includes(id) ? 3 : ['slep', 'achkhoy', 'kurchaloy', 'tolstoy', 'chervlennaya', 'shelkovskaya'].includes(id) ? 2 : 1;
export const traderBudget = (specialty) => specialty === 'rare' ? 16000 : specialty === 'firearms' ? 9000 : specialty === 'surplus' ? 5500 : specialty === 'medical' ? 3500 : 1800;
const names = { vehicles: english("phrase.f875aae5087f2b"), fuel: english("phrase.caa1514e99c1d7"), provisions: english("phrase.94cf02576e8a5a"), medical: english("phrase.ec0e4f40b9175b"), general: english("phrase.ce784de9bd1780"), clothing: english("phrase.13d8b302351bdf"), surplus: english("phrase.81eb721c3de4a4"), firearms: english("phrase.e24bc9edf988fb"), tools: english("phrase.bced0a122a769c"), valuables: english("phrase.0f8678b8b91b08"), rare: english("phrase.11a0c618692cbc") };
const make = (city, specialty, n, type = 'static') => { const c = specialties[specialty], id = city + '-' + specialty; return { id, name: locationById[city].name + ' · ' + names[specialty], description: english("phrase.ebb71d8f442c3c", { p0: names[specialty].toLowerCase() }), city, site: specialty === 'medical' ? english("phrase.b8e9682a67056c") : specialty === 'tools' ? english("phrase.51b3f95ac5609b") : specialty === 'rare' ? english("phrase.147eb0e9194e53") : english("phrase.65f15623f8c27f"), type, specialty, hours: c.hours, refreshHours: c.refresh, price: c.price, source: c.source, npc: id, hidden: type === 'hidden', year: 1999, minimumRep: specialty === 'firearms' ? -5 : -30, minimumTrust: type === 'hidden' ? 2 : 0, portrait: '/art/merchant-' + id + '.png', image: '/art/' + (specialty === 'tools' ? 'facility-5' : specialty === 'medical' ? 'facility-3' : specialty === 'rare' ? 'facility-9' : 'environment-8') + '.png' }; };
export const traders = locations.flatMap(l => { const scale = cityScale(l.id), specs = l.id === 'cache' ? [] : scale === 4 ? ['provisions', 'medical', 'general', 'clothing', 'tools', 'valuables'] : scale === 3 ? ['provisions', 'medical', 'tools', 'clothing'] : scale === 2 ? ['provisions', 'general'] : ['general']; if (!['slep', 'nazran', 'cache'].includes(l.id) && scale >= 3)
    specs.push('surplus', 'firearms'); return specs.map((sp, n) => make(l.id, sp, n)); });
for (const l of locations) {
    for (const [sp, pattern] of [['medical', /clinic|hospital|medical/i], ['tools', /workshop|repair|garage/i]])
        if (l.sites.some(site => pattern.test(site)) && !traders.some(t => t.city === l.id && t.specialty === sp))
            traders.push(make(l.id, sp, 0));
}
for (const t of traders)
    if (t.source === 'federal' && ['firearms', 'surplus'].includes(t.specialty) && !['grozny', 'tolstoy', 'chervlennaya', 'shelkovskaya', 'gudermes'].includes(t.city))
        t.year = 2000;
for (const t of traders)
    if (['argun-provisions', 'gudermes-provisions'].includes(t.id)) {
        t.name = english("phrase.201762deb4b87f", { p0: locationById[t.city].name });
        t.npc = 'madina';
        t.description = english("phrase.90bded9aee1525");
    }
for (const city of ['grozny', 'gudermes', 'shali', 'argun', 'vedeno', 'cache']) {
    const t = make(city, 'rare', 0, 'hidden');
    t.source = city === 'vedeno' ? 'ichkeria' : 'specialist';
    if (city === 'cache') {
        t.id = 'kheda';
        t.npc = 'kheda';
        t.name = english("phrase.0a567827036954");
        t.minimumTrust = 0;
    }
    traders.push(t);
}
export const roamingTraders = [
    { ...make('shali', 'tools', 0, 'roaming'), id: 'boris-roaming', npc: 'boris', name: english("phrase.52ea436408e016"), description: english("phrase.4dd429ea300d5d"), route: ['shali', 'argun', 'gudermes'], image: '/art/trader-boris.png', hours: [7, 19], minimumTrust: 0 },
    { ...make('grozny', 'provisions', 0, 'roaming'), id: 'roaming-provisions', npc: 'roaming-provisions', name: english("phrase.51800ef08f0db0"), description: english("phrase.81c3c4790f89fd"), route: ['grozny', 'argun', 'urus', 'shali'], image: '/art/trader-zaira.png', hours: [6, 18] },
    { ...make('nazran', 'clothing', 0, 'roaming'), id: 'roaming-clothing', npc: 'roaming-clothing', name: english("phrase.be9c7873c31d41"), description: english("phrase.36dbd30d83d7f7"), route: ['nazran', 'slep', 'achkhoy', 'kurchaloy'], image: '/art/trader-musa.png', hours: [8, 20] }
];
roamingTraders.push(...[['city-food', english("phrase.c577b32c063fff"), 'provisions', 'civilian', ['tolstoy', 'shelkovskaya', 'chervlennaya', 'kurchaloy'], 'food-seller'], ['city-medical', english("phrase.a5fa062807bae9"), 'medical', 'medical', ['grozny', 'gudermes', 'tolstoy', 'nazran'], 'medical-seller'], ['city-clothing', english("phrase.f1b6579ef3e2c7"), 'clothing', 'civilian', ['nazran', 'slep', 'achkhoy', 'kurchaloy', 'tolstoy'], 'clothing-seller'], ['city-surplus', english("phrase.c65c24ac568d5f"), 'surplus', 'federal', ['tolstoy', 'chervlennaya', 'gudermes'], 'surplus-seller'], ['city-cargo', english("phrase.671d1bacbc9dc9"), 'general', 'civilian', ['gudermes', 'argun', 'tolstoy'], 'cargo-seller']].map(([id, name, specialty, source, route, image]) => ({ ...make(route[0], specialty, 0, 'roaming'), id: id, npc: id, name: name, source: source, route: route, image: '/art/city-' + image + '.png', hours: [8, 18], description: english("phrase.941898b72cb9a6"), minimumRep: source === 'federal' ? 2 : -30 })));
roamingTraders.find(t => t.id === 'city-cargo').description += english("phrase.1a15e8736dc5e9");
for (const l of locations) {
    if (l.id === 'cache' || ['forest', 'mountain'].includes(l.terrain))
        continue;
    const represented = cityScale(l.id) >= 2 || l.sites.some(site => /repair|garage|workshop|farm depot/i.test(site));
    if (represented) {
        const site = l.sites.find(site => /repair|garage|workshop|farm depot/i.test(site)) || l.sites.find(site => /market/i.test(site)) || l.sites[0];
        const fuel = make(l.id, 'fuel', 0);
        fuel.site = site;
        traders.push(fuel);
        if (cityScale(l.id) >= 2) {
            const dealer = make(l.id, 'vehicles', 0);
            dealer.site = site;
            traders.push(dealer);
        }
    }
}
for (const t of [...traders, ...roamingTraders]) {
    const face = portraits.find(p => p.id === t.id);
    if (!face)
        throw new Error(english("phrase.03cc965101fea0", { p0: t.id }));
    t.portrait = face.portrait;
}
export const traderById = Object.fromEntries([...traders, ...roamingTraders].map(t => [t.id, t]));
export function isOpen(time, hours) { const h = ((time % 1440) + 1440) % 1440 / 60; return hours[0] < hours[1] ? h >= hours[0] && h < hours[1] : h >= hours[0] || h < hours[1]; }
export function nextOpening(time, hours) { if (isOpen(time, hours))
    return time; const day = Math.floor(time / 1440) * 1440, opening = day + hours[0] * 60; return opening > time ? opening : opening + 1440; }
export const clock = (h) => String(h).padStart(2, '0') + ':00';
export function traderStatus(s, t) { const open = isOpen(s.time, t.hours), trust = s.trust?.[t.npc] || 0, rep = s.rep[t.source === 'ichkeria' ? 'ichkeria' : t.source === 'federal' ? 'federal' : 'civilian']; const restrictions = t.year > new Date(s.time * 60000).getUTCFullYear() ? english("phrase.6d8c9d7dede6b4") : rep < t.minimumRep ? english("phrase.4b5eedee338b13") : trust < t.minimumTrust && !s.quests.specialist ? english("phrase.01cc7363a3d911", { p0: t.minimumTrust }) : ''; const next = nextOpening(s.time, t.hours), tomorrow = Math.floor(next / 1440) > Math.floor(s.time / 1440); return { open, accessible: open && !restrictions, restrictions, message: restrictions || (open ? english("phrase.ed077f3d8125d6") : english("phrase.7d6465393cdcb3", { p0: (tomorrow ? 'tomorrow at ' : 'at '), p1: clock(t.hours[0]) })), hours: clock(t.hours[0]) + '–' + clock(t.hours[1]), next }; }
export function knownTraders(s) { const known = traders.filter(t => t.city === s.location && (t.type === 'static' || (s.discoveredMerchants || []).includes(t.id))); const visit = s.roamingVisit; if (visit?.accepted && visit.city === s.location && visit.expires > s.time) {
    const t = traderById[visit.id];
    if (t)
        known.push({ ...t, city: s.location });
} return known; }
function fallback(s) { const c = s; return knownTraders(c).find(t => t.id === c.merchantId) || knownTraders(c).find(t => t.type === 'static' && t.specialty === (/clinic|hospital/i.test(s.site) ? 'medical' : /garage|repair|workshop/i.test(s.site) ? 'tools' : 'provisions')) || knownTraders(c).find(t => t.type === 'static'); }
export const selectedTrader = (s) => knownTraders(s).find(t => t.id === s.merchantId) || (!s.merchantId || s.merchantId === 'local' ? fallback(s) : undefined);
export const economySource = (s) => selectedTrader(s)?.source || (/clinic|hospital/i.test(s.site) ? 'medical' : /garage|repair|workshop/i.test(s.site) ? 'mechanic' : locationById[s.location].source);
export const economyAccessible = (s) => { const t = selectedTrader(s); return !!t && traderStatus(s, t).accessible; };
// Stock RNG is deterministic by trader/restock interval. Reading the UI never advances campaign RNG.
function rng(seed) { return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
function hash(text) { let n = 2166136261; for (const c of text)
    n = Math.imul(n ^ c.charCodeAt(0), 16777619); return n >>> 0; }
export function stockWeight(rarity) { return rarity <= 2 ? 1 : rarity === 3 ? .72 : rarity === 4 ? .3 : rarity === 5 ? .085 : .018; }
export function stockProfile(t) { const tier = t.type === 'hidden' ? 3 : t.type === 'roaming' ? (t.id === 'city-cargo' || t.specialty === 'tools' ? 1 : 0) : Math.max(0, cityScale(t.city) - 1); return { tier, minKinds: [3, 6, 12, 18][tier], maxKinds: [6, 12, 24, 36][tier], commonMin: [2, 4, 7, 10][tier], commonRange: [3, 5, 8, 11][tier], ammoMin: [10, 30, 50, 80][tier], ammoRange: [16, 31, 61, 101][tier] }; }
export function economyStock(s) {
    const t = selectedTrader(s);
    if (!t || !traderStatus(s, t).accessible)
        return {};
    const key = s.location + ':' + t.source + ':' + t.id, cycle = Math.floor(s.time / (t.refreshHours * 60)), existing = s.merchant[key], current = existing && s.time < (existing.refreshAt ?? (existing.day + 3) * 1440);
    if (current) {
        existing.cash ??= traderBudget(t.specialty);
        existing.stockVersion = 3;
        return existing.stock;
    }
    const roll = rng(hash(t.id + ':' + cycle)), spec = specialties[t.specialty], y = new Date(s.time * 60000).getUTCFullYear(), trust = s.trust?.[t.npc] || 0, inv = {}, profile = stockProfile(t);
    const eligible = items.filter(i => !isHistorical(i) && !(t.specialty === 'general' && i.category === english("phrase.1710782c5d15b9") && i.role !== 'shotgun') && i.year <= y && i.price > 0 && spec.categories.includes(i.category) && (i.sources.includes(t.source) || t.source === 'specialist' && i.sources.includes('federal') || t.specialty === 'clothing' && i.category === english("phrase.0e97ad021672d4") && (i.armorTier || 0) <= 1 && trust >= 2 && i.sources.includes('federal')) && (i.rarity < 4 || trust >= 3 || s.quests.specialist || t.specialty === 'firearms' && i.rarity <= 4) && !(t.specialty === 'clothing' && i.category === english("phrase.0e97ad021672d4") && i.armorTier > 1));
    const staples = { fuel: ['fuel', 'fuel-diesel'], vehicles: ['fuel'], provisions: ['bread', 'water', 'tin'], medical: ['bandage', 'gauze', 'painkiller'], general: ['bread', 'water', 'matches', 'soap'], clothing: ['coat', 'boots', 'gloves'], tools: ['spares', 'fuel', 'rope'], surplus: ['ration', '545', 'boots'], firearms: ['akm', 'ak74', 'pm'] };
    const candidates = eligible.map(i => ({ i, rank: roll(), chosen: roll() < Math.min(1, stockWeight(i.rarity) * (1 + profile.tier * .2)) }));
    const chosen = candidates.filter(x => (staples[t.specialty] || []).includes(x.i.id));
    for (const x of candidates.filter(x => x.chosen).sort((a, b) => a.rank - b.rank))
        if (chosen.length < profile.maxKinds && !chosen.includes(x))
            chosen.push(x);
    for (const x of candidates.filter(x => x.i.rarity <= 3).sort((a, b) => a.rank - b.rank))
        if (chosen.length < Math.min(profile.minKinds, eligible.length) && !chosen.includes(x))
            chosen.push(x);
    for (const { i } of chosen) {
        inv[i.id] = i.category === english("phrase.f5ba1f5823a375") ? profile.ammoMin + Math.floor(roll() * profile.ammoRange) : i.rarity <= 2 ? profile.commonMin + Math.floor(roll() * profile.commonRange) : i.rarity === 3 ? 1 + Math.floor(roll() * Math.max(1, profile.tier)) : 1;
    }
    if (t.specialty === 'fuel') {
        inv.fuel = 30 + Math.floor(roll() * 51);
        inv['fuel-diesel'] = 25 + Math.floor(roll() * 51);
    }
    const vehiclePool = items.filter(i => i.category === english("phrase.a62394ba4acc97") && i.year <= y).map(i => { let chance = 0; if (t.specialty === 'vehicles' && i.id !== 'vehicle-btr80')
        chance = i.id === 'vehicle-lada2106' ? .45 : i.id === 'vehicle-uaz469' ? .09 : i.id === 'vehicle-gaz69' ? .06 : i.id === 'vehicle-uaz452' ? .09 : .025; if (t.specialty === 'tools' && cityScale(s.location) >= 2 && i.id === 'vehicle-lada2106')
        chance = .16; if (t.type === 'hidden' && t.specialty === 'rare' && i.id === 'vehicle-btr80' && ['grozny', 'gudermes', 'cache'].includes(s.location) && trust >= 6 && s.rep.federal >= 8)
        chance = .003; return { i, chance }; });
    let vehicleRoll = vehiclePool.some(v => v.chance > 0) ? roll() : 1;
    for (const { i, chance } of vehiclePool) {
        vehicleRoll -= chance;
        if (vehicleRoll < 0) {
            inv[i.id] = 1;
            break;
        }
    }
    const acquisition = acquisitionFor(s, 'merchant', t.source, { specialty: t.specialty, hidden: t.type === 'hidden', roaming: t.type === 'roaming', merchantId: t.id });
    const historical = drawHistorical(acquisition, roll);
    if (historical && (historical.rarity < 4 || trust >= 3 || s.quests.specialist || t.specialty === 'firearms' && historical.rarity <= 4))
        inv[historical.id] = 1;
    for (const category of [english("phrase.919a92533fbe1d"), english("phrase.0e97ad021672d4"), english("phrase.5bea3ab36d8847")]) {
        const extra = drawHistorical(acquisition, roll, category);
        if (extra)
            inv[extra.id] = 1;
    }
    const ammunition = drawHistorical(acquisition, roll, english("phrase.f5ba1f5823a375"));
    if (ammunition && (ammunition.rarity < 4 || trust >= 3 || s.quests.specialist || t.specialty === 'firearms' && ammunition.rarity <= 4))
        inv[ammunition.id] = 3 + Math.floor(roll() * 18);
    for (const id of Object.keys(inv)) {
        const i = itemById[id];
        if (i.ammo) {
            inv[i.ammo] ||= i.singleUse ? 1 : Math.min(profile.ammoMin + profile.ammoRange, i.feed || 30);
        }
    }
    if (current) {
        let kinds = Object.values(existing.stock).filter(n => n > 0).length;
        for (const [id, q] of Object.entries(inv))
            if (!(id in existing.stock) && kinds < profile.maxKinds) {
                existing.stock[id] = q;
                kinds++;
            }
        existing.cash ??= traderBudget(t.specialty);
        existing.stockVersion = 2;
        return existing.stock;
    }
    s.merchant[key] = { day: Math.floor(s.time / 1440), stock: inv, stockVersion: 3, cash: existing?.cash === undefined ? traderBudget(t.specialty) : Math.min(traderBudget(t.specialty) * 4, existing.cash + Math.floor(traderBudget(t.specialty) * .35)), refreshAt: (cycle + 1) * t.refreshHours * 60 };
    return inv;
}
export function priceModifiers(s) { const t = selectedTrader(s), trust = Math.min(8, s.trust?.[t?.npc || s.merchantId] || 0), rep = Math.max(-20, Math.min(25, s.rep[t?.source === 'federal' ? 'federal' : t?.source === 'ichkeria' ? 'ichkeria' : 'civilian'])), negotiation = s.profile?.skills?.negotiation || 0, danger = locationById[s.location].danger * .12; return { specialty: t?.price || 1, trust: -trust * .012, negotiation: -negotiation * .012, reputation: -rep * .008, danger }; }
export function economyPrice(s, id, sell = false) { const m = priceModifiers(s); return Math.max(1, Math.round(itemById[id].price * (sell ? .48 : Math.max(.65, m.specialty + .15 + m.trust + m.negotiation + m.reputation + m.danger)))); }
export function hiddenDiscoveryChance(s) { if (s.debug)
    return 1; const t = selectedTrader(s); return Math.max(.04, Math.min(.78, .06 + (s.profile.skills.negotiation || 1) * .055 + Math.min(8, s.trust[t?.npc || ''] || 0) * .035 + Math.max(0, s.rep.civilian) * .003)); }
export function roamingCandidate(s) { return roamingTraders.find(t => !s.party.some(p => p.id === t.npc) && !s.fallen.includes(t.npc) && t.route?.[Math.floor(s.time / 1440) % t.route.length] === s.location && isOpen(s.time, t.hours) && (!(s.traderCooldowns?.[t.id]) || s.time - s.traderCooldowns[t.id] >= 1440) && !Object.entries(s.roads).some(([edge, c]) => edge.split(':').includes(s.location) && c.until > s.time)); }
export function roamingPool(s) { if (s.activity?.kind === 'wait' || s.target || s.tradeOpen)
    return []; const ctx = /clinic|medical|hospital/i.test(s.site) ? 'medical' : /farm store|market|shop|bakery|depot|barn/i.test(s.site) ? 'commercial' : 'other'; return roamingTraders.filter(t => !s.party.some(p => p.id === t.npc) && !s.fallen.includes(t.npc) && t.route?.includes(s.location) && t.year <= new Date(s.time * 60000).getUTCFullYear() && traderStatus(s, t).accessible && isOpen(s.time, t.hours) && (!s.traderCooldowns[t.id] || s.time - s.traderCooldowns[t.id] >= 1440) && (!t.id.startsWith('city-') ? t.route[Math.floor(s.time / 1440) % t.route.length] === s.location : ctx === 'commercial' || ctx === 'medical' && t.specialty === 'medical') && !Object.entries(s.roads).some(([edge, c]) => edge.split(':').includes(s.location) && c.until > s.time)); }
export function traderAtSite(s) { const specialty = /farm store|bakery|market/i.test(s.site) ? 'provisions' : /clinic|medical|hospital/i.test(s.site) ? 'medical' : /workshop|repair|factory|garage/i.test(s.site) ? 'tools' : null; return specialty ? knownTraders(s).find(t => t.type === 'static' && t.specialty === specialty) : undefined; }
