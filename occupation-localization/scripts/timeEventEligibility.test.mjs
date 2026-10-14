import test from 'node:test';
import assert from 'node:assert/strict';
import { canGenerateTimeDrivenEncounter } from '../src/services/timeEventEligibility.mjs';

test('ordinary time encounters can occur outside an encounter flow', () => {
  assert.equal(canGenerateTimeDrivenEncounter({}), true);
  assert.equal(canGenerateTimeDrivenEncounter({ eventContext: 'travel' }), true);
  assert.equal(canGenerateTimeDrivenEncounter({ eventContext: 'exploration' }), true);
});

test('ambient events cannot interrupt an active ambush operation or its modal', () => {
  assert.equal(canGenerateTimeDrivenEncounter({ ambushOperation: { roadLocationId: 'road-a' } }), false);
  assert.equal(canGenerateTimeDrivenEncounter({ isAmbushModalOpen: true }), false);
  assert.equal(canGenerateTimeDrivenEncounter({ ambushOperation: { selectedTargetId: 'target-a' } }), false);
});

test('an already active event remains the only event allowed to occupy the popup slot', () => {
  assert.equal(canGenerateTimeDrivenEncounter({ activeEventModalId: 'evt-target' }), false);
});
