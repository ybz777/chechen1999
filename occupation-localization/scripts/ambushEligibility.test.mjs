import test from 'node:test';
import assert from 'node:assert/strict';
import { getNearbyRoadAmbushSites } from '../src/services/ambushEligibility.mjs';

test('ambush planner exposes only mapped direct local roads within the allowed distance', () => {
  const routes = [
    { fromLocationId: 'here', toLocationId: 'checkpoint', distanceKm: 18, scope: 'local' },
    { fromLocationId: 'gorge', toLocationId: 'here', distanceKm: 14, scope: 'local' },
    { fromLocationId: 'here', toLocationId: 'too-far', distanceKm: 21, scope: 'local' },
    { fromLocationId: 'here', toLocationId: 'regional', distanceKm: 4, scope: 'regional' },
    { fromLocationId: 'here', toLocationId: 'unmapped', distanceKm: 8, scope: 'local' },
    { fromLocationId: 'here', toLocationId: 'checkpoint', distanceKm: 19, scope: 'local' }
  ];
  assert.deepEqual(getNearbyRoadAmbushSites('here', routes, ['checkpoint', 'gorge']), [
    { siteId: 'checkpoint', distanceKm: 18 },
    { siteId: 'gorge', distanceKm: 14 }
  ]);
  assert.deepEqual(getNearbyRoadAmbushSites('distant', routes, ['checkpoint', 'gorge']), []);
});

test('ambush eligibility does not invent a position for a disconnected node', () => {
  assert.deepEqual(getNearbyRoadAmbushSites('here', [], ['checkpoint']), []);
});
