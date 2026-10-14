import test from 'node:test';
import assert from 'node:assert/strict';
import { getSoldierFirepowerScore, getTeamFirepowerScore } from '../src/services/firepowerDomain.mjs';

const weapons = {
  rifle: { baseDamage: 40, rangeMeters: 500, fireRateRpm: 650, magCapacity: 30 },
  pistol: { baseDamage: 32, rangeMeters: 50, fireRateRpm: 250, magCapacity: 15 }
};
const soldier = (overrides = {}) => ({
  stats: { combat: 6 },
  equipment: {
    primaryWeapon: { category: 'weapon', templateId: 'rifle', condition: 90, magCapacity: 30, loadedAmmo: 30 },
    secondaryWeapon: { category: 'weapon', templateId: 'pistol', condition: 90, magCapacity: 15, loadedAmmo: 15 }
  },
  ...overrides
});

test('firepower reflects the equipped platform, condition, loaded rounds, and combat skill', () => {
  const wellEquipped = soldier();
  const baseline = getSoldierFirepowerScore(wellEquipped, weapons);
  assert.ok(baseline > 0 && baseline <= 100);
  assert.ok(getSoldierFirepowerScore(soldier({ equipment: { primaryWeapon: { ...wellEquipped.equipment.primaryWeapon, condition: 20, loadedAmmo: 0 } } }), weapons) < baseline);
  assert.ok(getSoldierFirepowerScore(soldier({ stats: { combat: 1 } }), weapons) < baseline);
});

test('team score sums current member loadout scores; unarmed members contribute zero', () => {
  const first = soldier();
  const second = soldier({ equipment: { primaryWeapon: { category: 'weapon', templateId: 'rifle', condition: 50, loadedAmmo: 10, magCapacity: 30 } } });
  assert.equal(getTeamFirepowerScore([first, second], weapons), getSoldierFirepowerScore(first, weapons) + getSoldierFirepowerScore(second, weapons));
  assert.equal(getSoldierFirepowerScore({ stats: { combat: 10 }, equipment: {} }, weapons), 0);
});
