import test from 'node:test';
import assert from 'node:assert/strict';
import { beginTravelTransition, completeTravelTransition, evaluateTravelEligibility } from '../src/services/travelDomain.mjs';

const plan = { locationPath: ['a', 'b', 'c'], distanceKm: 90, terrainHours: 140, dangerLevel: 'moderate' };
const state = (overrides = {}) => ({
  currentLocationId: 'a',
  timeSpeed: 1,
  travelState: undefined,
  locations: [
    { id: 'a', discovered: true },
    { id: 'b', discovered: false },
    { id: 'c', discovered: false }
  ],
  vehicles: [{ id: 'truck', condition: 80, fuelLiters: 40, maxFuel: 100, type: 'military_truck' }],
  ...overrides
});

test('reachable foot and vehicle routes share the departure eligibility rules', () => {
  assert.equal(evaluateTravelEligibility(state(), 'c', undefined, plan, 0).ok, true);
  assert.equal(evaluateTravelEligibility(state(), 'c', 'truck', plan, 30).ok, true);
});

test('unreachable destination and an in-progress journey return explicit reasons', () => {
  assert.equal(evaluateTravelEligibility(state(), 'c', undefined, undefined).reason, 'no_route');
  assert.equal(evaluateTravelEligibility(state({ travelState: { destinationId: 'b' } }), 'c', undefined, plan).reason, 'travel_in_progress');
  assert.equal(evaluateTravelEligibility(state(), 'missing', undefined, undefined).reason, 'destination_missing');
});

test('broken vehicles and insufficient fuel block departure without mutating the save', () => {
  const broken = state({ vehicles: [{ id: 'truck', condition: 0, fuelLiters: 40 }] });
  assert.equal(evaluateTravelEligibility(broken, 'c', 'truck', plan, 10).reason, 'vehicle_broken');
  const lowFuel = state();
  const result = evaluateTravelEligibility(lowFuel, 'c', 'truck', plan, 45);
  assert.equal(result.reason, 'insufficient_fuel');
  assert.equal(result.requiredFuel, 45);
  assert.equal(result.availableFuel, 40);
  assert.equal(lowFuel.vehicles[0].fuelLiters, 40);
});

test('an intermediate stop is recorded and becomes discovered on successful arrival', () => {
  const before = state();
  const underway = beginTravelTransition(before, { destinationId: 'c', vehicleId: 'truck', routePlan: plan, hoursNeeded: 8, fuelNeeded: 30 });
  assert.equal(underway.vehicles[0].fuelLiters, 10);
  assert.deepEqual(underway.travelState.routePath, ['a', 'b', 'c']);
  const arrived = completeTravelTransition(underway);
  assert.equal(arrived.currentLocationId, 'c');
  assert.equal(arrived.travelState, undefined);
  assert.equal(arrived.timeSpeed, 1);
  assert.equal(arrived.locations.find(location => location.id === 'b').discovered, true);
  assert.equal(arrived.locations.find(location => location.id === 'c').discovered, true);
  assert.equal(before.vehicles[0].fuelLiters, 40, 'departure transition leaves the original snapshot unchanged');
});
