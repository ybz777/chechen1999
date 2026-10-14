import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceExploration, getExplorationDurationMinutes, startExploration } from '../src/services/explorationDomain.mjs';

test('exploration charges only elapsed time and leaves interrupted search progress resumable', () => {
  const started = startExploration({ currentLocationId: 'village', eventContext: 'waiting' }, 'village', 90);
  const interrupted = advanceExploration(started, 30);
  assert.equal(interrupted.explorationState.minutesRemaining, 60);
  assert.equal(interrupted.eventContext, 'exploration');
  const restored = JSON.parse(JSON.stringify(interrupted));
  const resumed = advanceExploration(restored, 60);
  assert.equal(resumed.explorationState, undefined);
  assert.equal(resumed.eventContext, 'waiting');
});

test('exploration completion does not consume time twice and preserves travel context', () => {
  const complete = advanceExploration(startExploration({ travelState: { destinationId: 'x' } }, 'here', 45), 70);
  assert.equal(complete.explorationState, undefined);
  assert.equal(complete.eventContext, 'travel');
  assert.equal(advanceExploration(complete, 30), complete);
});

test('supported location types receive contextual search durations', () => {
  assert.equal(getExplorationDurationMinutes('urban_district'), 120);
  assert.equal(getExplorationDurationMinutes('village'), 90);
  assert.equal(getExplorationDurationMinutes('depot'), 90);
  assert.equal(getExplorationDurationMinutes('pass'), 60);
});

test('an uneventful search records an explicit location-specific result without granting loot', () => {
  const state = {
    day: 4, hour: 15, minute: 30, campaignLanguage: 'en',
    locations: [{ id: 'site_market', name: 'Market Row' }], logs: []
  };
  const complete = advanceExploration(startExploration(state, 'site_market', 60), 60);
  assert.equal(complete.explorationState, undefined);
  assert.match(complete.logs[0].message, /Market Row/);
  assert.match(complete.logs[0].message, /no new encounter/);
  assert.equal(complete.squadInventory, undefined);
});

test('a search interrupted by an active encounter does not report a false empty result', () => {
  const state = {
    activeEventModalId: 'event_now',
    locations: [{ id: 'site_market', name: 'Market Row' }], logs: []
  };
  const complete = advanceExploration(startExploration(state, 'site_market', 30), 30);
  assert.equal(complete.logs.length, 0);
});
