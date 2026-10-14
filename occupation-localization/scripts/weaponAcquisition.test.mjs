import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseShipmentWeapon, getShipmentAcquisitionPath, shipmentEligibleWeapons } from '../src/services/weaponAcquisition.mjs';

const registry = {
  local: { eraAvailable: '1998_available', isWestern: false, rarity: 'Common' },
  emerging: { eraAvailable: '1998_emerging', isWestern: false, rarity: 'Exotic' },
  western: { eraAvailable: '1998_available', isWestern: true, rarity: 'Rare' },
  future: { eraAvailable: 'post_1998', isWestern: true, rarity: 'Common' }
};

test('shipment routes divide campaign-era firearms by source faction and exclude later designs', () => {
  assert.deepEqual(shipmentEligibleWeapons(registry, 'faction_58th_army').map(([id]) => id), ['local', 'emerging']);
  assert.deepEqual(shipmentEligibleWeapons(registry, 'faction_black_river_pmc').map(([id]) => id), ['western']);
  assert.equal(getShipmentAcquisitionPath(registry.future), undefined);
  assert.equal(typeof getShipmentAcquisitionPath(registry.emerging), 'string');
});

test('shipment rolls preserve rarity and scarcity while allowing every eligible ID a path', () => {
  assert.equal(chooseShipmentWeapon(registry, 'faction_58th_army', () => 0.99), undefined);
  assert.equal(chooseShipmentWeapon(registry, 'faction_58th_army', () => 0), 'local');
  const rolls = values => { const sequence = [...values]; return () => sequence.shift() ?? 0; };
  assert.equal(chooseShipmentWeapon(registry, 'faction_58th_army', rolls([0.12, 0])), 'local');
  assert.equal(chooseShipmentWeapon(registry, 'faction_58th_army', rolls([0, 0.999])), 'emerging');
  assert.equal(chooseShipmentWeapon(registry, 'faction_black_river_pmc', () => 0.3), undefined);
});
