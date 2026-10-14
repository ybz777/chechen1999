import test from 'node:test';
import assert from 'node:assert/strict';
import { feedAnimalCompanion, settleAnimalRations } from '../src/services/animalDomain.mjs';

const dog = (overrides = {}) => ({ id: 'ridge', name: 'Ridge', species: 'dog', condition: 72, behavior: 'Alert', adoptedDay: 1, ...overrides });
const ration = (quantity = 2) => ({ id: 'food-1', templateId: 'food_hardtack', name: 'Hardtack', category: 'food', condition: 100, quantity, weightKg: 0.3, valueRoubles: 10, description: '' });

test('feeding consumes exactly one squad ration and persists condition and fed state', () => {
  const state = { animals: [dog()], squadInventory: [ration()] };
  const result = feedAnimalCompanion(state, 'ridge');
  assert.equal(result.ok, true);
  assert.equal(result.state.squadInventory[0].quantity, 1);
  assert.equal(result.state.animals[0].condition, 97);
  assert.equal(result.state.animals[0].fedToday, true);
  assert.equal(state.squadInventory[0].quantity, 2, 'feeding does not mutate the saved snapshot');
});

test('feeding rejects missing, already-fed, and unfed companions without changing inventory', () => {
  const state = { animals: [dog({ fedToday: true })], squadInventory: [ration()] };
  assert.equal(feedAnimalCompanion(state, 'missing').reason, 'animal_missing');
  assert.equal(feedAnimalCompanion(state, 'ridge').reason, 'already_fed');
  assert.equal(feedAnimalCompanion({ animals: [dog()], squadInventory: [] }, 'ridge').reason, 'missing_food');
  assert.equal(state.squadInventory[0].quantity, 2);
});

test('daily rations prioritize animals not manually fed and reduce condition when food is short', () => {
  const result = settleAnimalRations([dog({ fedToday: true }), dog({ id: 'stray', condition: 20 })], 0);
  assert.deepEqual(result.animals.map(animal => animal.condition), [76, 2]);
  assert.deepEqual(result.animals.map(animal => animal.fedToday), [false, false]);
  assert.equal(result.rationsUsed, 0);
  const supplied = settleAnimalRations([dog()], 1);
  assert.equal(supplied.animals[0].condition, 76);
  assert.equal(supplied.rationsUsed, 1);
});
