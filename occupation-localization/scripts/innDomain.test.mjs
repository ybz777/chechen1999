import test from 'node:test';
import assert from 'node:assert/strict';
import { applyInnRecovery } from '../src/services/innDomain.mjs';

const state = { squad: [
  { id: 'a', fatigue: 60, health: 70, maxHealth: 100, morale: 50 },
  { id: 'b', fatigue: 10, health: 100, maxHealth: 100, morale: 98 }
] };

test('a full overnight stay recovers fatigue, modest health, and morale without exceeding bounds', () => {
  const result = applyInnRecovery(state, 480);
  assert.deepEqual(result.squad.map(soldier => [soldier.fatigue, soldier.health, soldier.morale]), [[25, 75, 54], [0, 100, 100]]);
});

test('a stay interrupted early grants proportional recovery and zero time grants none', () => {
  const partial = applyInnRecovery(state, 240);
  assert.deepEqual(partial.squad[0], { ...state.squad[0], fatigue: 42, health: 73, morale: 52 });
  assert.equal(applyInnRecovery(state, 0), state);
});

