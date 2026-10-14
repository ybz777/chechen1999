import test from 'node:test';
import assert from 'node:assert/strict';
import { createCorpseInspectionState, resolveCorpseInspection } from '../src/services/corpseInspectionDomain.mjs';

const makeState = (corpse = {}) => {
  const soldier = { id: 'scout-1', name: 'Scout', health: 80, maxHealth: 100, stats: { scouting: 8 }, injuries: [] };
  const event = { id: 'corpse-1', scenarioId: 'roadside_corpse', resolved: false, corpseInspection: {
    trapped: false, inspectionRoll: 0.1, contentsRoll: 0.1, lootTemplateId: 'ammo_545x39', lootQuantity: 1,
    targetSoldierId: soldier.id, hazardResolved: false, lootClaimed: false, ...corpse
  } };
  return { activeEventModalId: event.id, events: [event], squad: [soldier], squadInventory: [], animals: [] };
};
const createItem = (templateId, quantity) => ({ id: `loot-${templateId}`, templateId, name: templateId, quantity, condition: 100, weightKg: 0.5, valueRoubles: 50 });

test('careful inspection can detect a trap using the best scout and recover one persisted item', () => {
  const state = makeState({ trapped: true, inspectionRoll: 0.2 });
  const result = resolveCorpseInspection(state, 'corpse-1', 'inspect_carefully', createItem, 50);
  assert.equal(result.ok, true);
  assert.equal(result.state.squad[0].health, 80);
  assert.equal(result.state.squad[0].injuries.length, 0);
  assert.equal(result.state.squadInventory[0].templateId, 'ammo_545x39');
  assert.equal(result.state.events[0].corpseInspection.hazardResolved, true);
  assert.equal(result.state.events[0].corpseInspection.lootClaimed, true);
});

test('an immediate search triggers a persisted trap once and applies an established soldier injury', () => {
  const state = makeState({ trapped: true });
  const result = resolveCorpseInspection(state, 'corpse-1', 'search_immediately', createItem, 50);
  assert.equal(result.ok, true);
  assert.equal(result.state.squad[0].health, 68);
  assert.deepEqual(result.state.squad[0].injuries[0], {
    id: 'injury_corpse_corpse-1', type: 'shrapnel', severity: 'moderate', bodyPart: 'left_arm', treated: false, daysToHeal: 5
  });
  assert.equal(result.state.squadInventory.length, 0);
  assert.equal(result.state.events[0].corpseInspection.hazardResolved, true);
});

test('leaving the body neither triggers its hidden trap nor grants its contents', () => {
  const state = makeState({ trapped: true });
  const result = resolveCorpseInspection(state, 'corpse-1', 'leave_body', createItem, 50);
  assert.equal(result.state.squad[0].health, 80);
  assert.equal(result.state.squadInventory.length, 0);
  assert.equal(result.state.events[0].corpseInspection.hazardResolved, false);
  assert.equal(result.state.events[0].resolved, true);
});

test('an empty corpse and a full pack yield clear outcomes without fabricated loot', () => {
  const empty = resolveCorpseInspection(makeState({ lootTemplateId: undefined, lootQuantity: 0 }), 'corpse-1', 'inspect_carefully', createItem, 50);
  assert.equal(empty.state.squadInventory.length, 0);
  const full = resolveCorpseInspection(makeState(), 'corpse-1', 'inspect_carefully', createItem, 0.1);
  assert.equal(full.state.squadInventory.length, 0);
  assert.match(full.outcome, /too full|carry/i);
});

test('event pre-rolls survive JSON save/reload and resolved events cannot be searched twice', () => {
  const seeded = createCorpseInspectionState([{ id: 'scout-1' }], (() => { const values = [0.1, 0.2, 0.3, 0.5, 0, 0.4]; return () => values.shift() ?? 0; })());
  const state = makeState(seeded);
  const loaded = JSON.parse(JSON.stringify(state));
  assert.deepEqual(loaded.events[0].corpseInspection, seeded);
  const first = resolveCorpseInspection(loaded, 'corpse-1', 'search_immediately', createItem, 50);
  const repeat = resolveCorpseInspection(first.state, 'corpse-1', 'search_immediately', createItem, 50);
  assert.equal(repeat.ok, false);
  assert.equal(first.state.squadInventory.length, 0);
});
