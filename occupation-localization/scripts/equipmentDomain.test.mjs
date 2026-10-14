import test from 'node:test';
import assert from 'node:assert/strict';
import { assignEquipment, getCompatibleEquipmentSlots } from '../src/services/equipmentDomain.mjs';

const item = (id, category, overrides = {}) => ({
  id, templateId: id, name: id, category, condition: 90, quantity: 1, weightKg: 2,
  valueRoubles: 10, description: id, isEquipped: false, ...overrides
});
const soldier = (id, equipment = {}) => ({
  id, name: id, health: 100, equipment, stats: {}, injuries: [],
  ...{ role: 'rifleman', maxHealth: 100 }
});
const state = (overrides = {}) => ({
  squad: [soldier('a'), soldier('b')], squadInventory: [], baseInventory: [], ...overrides
});

test('slot compatibility is based on the canonical item category and weapon role', () => {
  assert.deepEqual(getCompatibleEquipmentSlots(item('rifle', 'weapon', { weaponCategory: 'assault_rifle' })), ['primaryWeapon']);
  assert.deepEqual(getCompatibleEquipmentSlots(item('sidearm', 'weapon', { weaponCategory: 'pistol' })), ['primaryWeapon', 'secondaryWeapon']);
  assert.deepEqual(getCompatibleEquipmentSlots(item('medkit', 'medicine')), ['firstAid']);
  assert.deepEqual(getCompatibleEquipmentSlots(item('rounds', 'ammunition')), []);
});

test('assigning one item from a stack splits a unique equipped instance', () => {
  const supply = item('rifle-stack', 'weapon', { weaponCategory: 'assault_rifle', quantity: 3 });
  const result = assignEquipment(state({ squadInventory: [supply] }), 'a', supply.id, 'primaryWeapon');
  assert.equal(result.ok, true);
  assert.equal(result.state.squad[0].equipment.primaryWeapon.quantity, 1);
  assert.notEqual(result.state.squad[0].equipment.primaryWeapon.id, supply.id);
  assert.equal(result.state.squadInventory[0].id, supply.id);
  assert.equal(result.state.squadInventory[0].quantity, 2);
  const ownedIds = [...result.state.squadInventory.map(entry => entry.id), ...result.state.squad.flatMap(member => Object.values(member.equipment).filter(Boolean).map(entry => entry.id))];
  assert.equal(new Set(ownedIds).size, ownedIds.length);
});

test('moving gear between squad members swaps compatible occupied slots atomically', () => {
  const rifleA = item('rifle-a', 'weapon', { weaponCategory: 'assault_rifle', isEquipped: true });
  const rifleB = item('rifle-b', 'weapon', { weaponCategory: 'carbine', isEquipped: true });
  const current = state({ squad: [soldier('a', { primaryWeapon: rifleA }), soldier('b', { primaryWeapon: rifleB })] });
  const result = assignEquipment(current, 'b', rifleA.id, 'primaryWeapon');
  assert.equal(result.ok, true);
  assert.equal(result.state.squad[0].equipment.primaryWeapon.id, rifleB.id);
  assert.equal(result.state.squad[1].equipment.primaryWeapon.id, rifleA.id);
  assert.equal(result.state.squadInventory.length, 0);
});

test('invalid, base-only, and duplicate ownership assignments leave campaign state unchanged', () => {
  const vest = item('vest', 'armor');
  const current = state({ squadInventory: [vest] });
  assert.equal(assignEquipment(current, 'a', vest.id, 'helmet').reason, 'incompatible_slot');
  assert.equal(assignEquipment(current, 'a', 'depot-only', 'primaryWeapon').reason, 'item_missing');
  const depotItem = item('depot', 'weapon', { weaponCategory: 'assault_rifle' });
  assert.equal(assignEquipment(state({ baseInventory: [depotItem] }), 'a', depotItem.id, 'primaryWeapon').reason, 'move_to_squad_inventory_first');
  assert.equal(assignEquipment(state({ squadInventory: [vest, vest] }), 'a', vest.id, 'armor').reason, 'duplicate_ownership');
  assert.equal(current.squad[0].equipment.armor, undefined);
});

test('swaps that exceed pack capacity are rejected without losing either item', () => {
  const bulky = item('bulk', 'armor', { weightKg: 1 });
  const old = item('old', 'armor', { weightKg: 3, isEquipped: true });
  const cargo = item('cargo', 'food', { weightKg: 39 });
  const current = state({ squad: [soldier('a', { armor: old }), soldier('b')], squadInventory: [bulky, cargo] });
  const result = assignEquipment(current, 'a', bulky.id, 'armor');
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'capacity');
  assert.equal(current.squad[0].equipment.armor.id, old.id);
  assert.equal(current.squadInventory[0].id, bulky.id);
});

test('equipped ownership survives JSON save/load without creating a second inventory copy', () => {
  const weapon = item('saved-rifle', 'weapon', { weaponCategory: 'assault_rifle' });
  const assigned = assignEquipment(state({ squadInventory: [weapon] }), 'a', weapon.id, 'primaryWeapon').state;
  const reloaded = JSON.parse(JSON.stringify(assigned));
  assert.equal(reloaded.squad[0].equipment.primaryWeapon.id, weapon.id);
  assert.equal(reloaded.squadInventory.length, 0);
});
