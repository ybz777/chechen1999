import test from 'node:test';
import assert from 'node:assert/strict';
import { purchaseVehicleFuel } from '../src/services/fuelServiceDomain.mjs';

const state = {
  roubles: 450,
  vehicles: [
    { id: 'uaz', fuelLiters: 18, maxFuel: 75 },
    { id: 'truck', fuelLiters: 120, maxFuel: 120 }
  ]
};

test('fuel purchase charges for available liters and fills only the selected vehicle', () => {
  const result = purchaseVehicleFuel(state, 'uaz', 25);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.litersPurchased, 18);
  assert.equal(result.amount, 450);
  assert.equal(result.nextState.vehicles[0].fuelLiters, 36);
  assert.equal(result.nextState.vehicles[1].fuelLiters, 120);
  assert.equal(state.vehicles[0].fuelLiters, 18, 'purchase leaves the input state unchanged');
});

test('fuel purchase is bounded by cash and rejects a full or missing vehicle', () => {
  const partial = purchaseVehicleFuel({ ...state, roubles: 100 }, 'uaz', 25);
  assert.equal(partial.ok, true);
  if (partial.ok) {
    assert.equal(partial.litersPurchased, 4);
    assert.equal(partial.nextState.vehicles[0].fuelLiters, 22);
  }
  assert.deepEqual(purchaseVehicleFuel(state, 'truck', 25), { ok: false, reason: 'invalid_service' });
  assert.deepEqual(purchaseVehicleFuel(state, 'missing', 25), { ok: false, reason: 'invalid_service' });
  assert.deepEqual(purchaseVehicleFuel({ ...state, roubles: 0 }, 'uaz', 25), { ok: false, reason: 'insufficient_funds' });
});
