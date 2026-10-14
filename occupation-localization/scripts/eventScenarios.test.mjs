import test from 'node:test';
import assert from 'node:assert/strict';
import { ADDITIONAL_EVENT_SCENARIOS, EVENT_SCENARIOS, LEGACY_EVENT_SCENARIO_IDS, getEligibleScenarios, selectEligibleScenario } from '../src/data/eventScenarios.mjs';
import { resolveScenarioChoice, validateScenarioChoice } from '../src/services/eventDomain.mjs';

const unit = (templateId, quantity = 1) => ({
  id: `test-${templateId}-${Math.random()}`,
  templateId,
  name: templateId,
  category: templateId.startsWith('med_') ? 'medicine' : templateId.startsWith('ammo_') ? 'ammunition' : 'food',
  condition: 100,
  quantity,
  weightKg: quantity,
  valueRoubles: 10,
  description: templateId
});

const makeState = (overrides = {}) => ({
  day: 1,
  hour: 12,
  minute: 0,
  weather: 'Clear Frost',
  currentLocationId: 'here',
  locations: [{ id: 'here', type: 'village', discovered: true }, { id: 'next', type: 'pass', discovered: false }],
  squad: [{ id: 's1', health: 60, maxHealth: 100, morale: 50, fatigue: 40, loyalty: 50 }],
  squadInventory: [unit('food_hardtack', 2), unit('food_bottled_water', 2), unit('med_field_bandage', 2)],
  baseInventory: [],
  baseSupplies: { rawFuelLiters: 20, cleanWaterLiters: 10, constructionMaterials: 3 },
  vehicles: [{ id: 'v1', condition: 50 }],
  roubles: 500,
  events: [{ id: 'event-1', scenarioId: 'roadside_scavenge', resolved: false }],
  activeEventModalId: 'event-1',
  ...overrides
});

test('scenario catalog has at least 30 distinct, bilingual event types with event-specific decisions', () => {
  const ids = EVENT_SCENARIOS.map(scenario => scenario.id);
  assert.ok(ids.length >= 30, `Expected 30 event types, got ${ids.length}`);
  assert.equal(new Set(ids).size, ids.length);
  for (const scenario of EVENT_SCENARIOS) {
    assert.ok(scenario.category && scenario.title && scenario.titleZh && scenario.briefing && scenario.briefingZh);
    assert.ok(scenario.choices.length >= 2);
    assert.equal(new Set(scenario.choices.map(choice => choice.id)).size, scenario.choices.length);
    for (const choice of scenario.choices) {
      assert.ok(choice.label && choice.labelZh && choice.outcome && choice.outcomeZh);
      if (choice.description || choice.descriptionZh) assert.ok(choice.description && choice.descriptionZh);
      assert.ok(choice.effect && Object.keys(choice.effect).length > 0, `${scenario.id}/${choice.id} has no campaign effect`);
    }
  }
});

test('at least 30 genuinely new scenarios extend the existing event catalog', () => {
  assert.ok(ADDITIONAL_EVENT_SCENARIOS.length >= 30, `Expected 30 additions beyond the previous catalog, got ${ADDITIONAL_EVENT_SCENARIOS.length}`);
  const originalIds = new Set(EVENT_SCENARIOS.filter(entry => !ADDITIONAL_EVENT_SCENARIOS.includes(entry)).map(entry => entry.id));
  for (const scenario of ADDITIONAL_EVENT_SCENARIOS) assert.ok(!originalIds.has(scenario.id), `${scenario.id} duplicates an earlier event ID`);
  assert.equal(new Set(ADDITIONAL_EVENT_SCENARIOS.map(entry => entry.id)).size, ADDITIONAL_EVENT_SCENARIOS.length);
});

test('new event is selected by the weighted scheduler, presented, and resolved into campaign state', () => {
  const state = makeState({
    locations: [{ id: 'here', type: 'village', discovered: true }],
    squadInventory: [unit('med_morphine', 1)],
    events: []
  });
  const eligible = getEligibleScenarios(state, 100, {});
  const selected = eligible.find(entry => entry.id === 'rural_clinic');
  assert.ok(selected, 'rural clinic should be eligible at a village');
  const totalWeight = eligible.reduce((sum, entry) => sum + entry.weight, 0);
  const weightBefore = eligible.slice(0, eligible.indexOf(selected)).reduce((sum, entry) => sum + entry.weight, 0);
  const scheduled = selectEligibleScenario(state, 100, {}, () => (weightBefore + selected.weight / 2) / totalWeight);
  assert.equal(scheduled.id, selected.id);

  const event = { id: 'event-rural-clinic', type: 'scenario', scenarioId: scheduled.id, locationId: 'here', resolved: false };
  const activeState = { ...state, events: [event], activeEventModalId: event.id };
  const visibleScenario = EVENT_SCENARIOS.find(entry => entry.id === activeState.events[0].scenarioId);
  assert.equal(visibleScenario.title, 'A Clinic with One Working Lamp');
  const result = resolveScenarioChoice(activeState, visibleScenario, 'donate_morphine', unit);
  assert.equal(result.ok, true);
  assert.equal(result.state.squad[0].morale, 54);
  assert.equal(result.state.squadInventory.some(item => item.templateId === 'med_morphine'), false);
  assert.equal(result.state.events[0].resolved, true);
  assert.equal(result.state.events[0].scenarioOutcome, visibleScenario.choices[0].outcome);
});

test('new scenario cooldowns prevent repeat selection', () => {
  const state = makeState({ locations: [{ id: 'here', type: 'village', discovered: true }] });
  const allowed = getEligibleScenarios(state, 100, {});
  assert.ok(allowed.some(entry => entry.id === 'farmhouse_cellar'));
  const cooled = getEligibleScenarios(state, 101, { farmhouse_cellar: 100 });
  assert.ok(!cooled.some(entry => entry.id === 'farmhouse_cellar'));
});

test('eligibility respects location, weather, time, day, and per-event cooldowns', () => {
  const cold = makeState({ weather: 'Mountain Blizzard', hour: 22, locations: [{ id: 'here', type: 'pass', discovered: true }] });
  const eligible = getEligibleScenarios(cold, 100, { weather_emergency: 99 });
  assert.ok(eligible.some(scenario => scenario.id === 'cold_exposure'));
  assert.ok(!eligible.some(scenario => scenario.id === 'weather_emergency'));
  assert.ok(!eligible.some(scenario => scenario.id === 'companion_recruit'));
});

test('successful choice atomically changes inventory, morale, and resolution state', () => {
  const state = makeState({ events: [{ id: 'event-1', scenarioId: 'roadside_scavenge', resolved: false }] });
  const scenario = EVENT_SCENARIOS.find(entry => entry.id === 'roadside_scavenge');
  const result = resolveScenarioChoice(state, scenario, 'search', unit, 3, 100);
  assert.equal(result.ok, true);
  assert.equal(result.state.squadInventory.find(item => item.templateId === 'food_tushonka').quantity, 1);
  assert.equal(result.state.squad[0].fatigue, 43);
  assert.equal(result.state.events[0].resolved, true);
  assert.equal(state.events[0].resolved, false, 'original snapshot remains unchanged');
});

test('choice validation rejects missing supplies, inadequate carrying capacity, and repeat resolution', () => {
  const refugeeScenario = EVENT_SCENARIOS.find(entry => entry.id === 'refugees');
  const noFood = makeState({ squadInventory: [], events: [{ id: 'event-1', scenarioId: refugeeScenario.id, resolved: false }] });
  assert.equal(validateScenarioChoice(noFood, refugeeScenario, 'escort', unit, 0, 100).reason, 'missing_item');

  const scenario = EVENT_SCENARIOS.find(entry => entry.id === 'roadside_scavenge');
  const state = makeState({ events: [{ id: 'event-1', scenarioId: scenario.id, resolved: false }] });
  state.squadInventory = [];
  assert.equal(validateScenarioChoice(state, scenario, 'search', unit, 0, 0).reason, 'capacity');
  state.events[0].resolved = true;
  assert.equal(validateScenarioChoice(state, scenario, 'search', unit).reason, 'event_unavailable');
});

test('failed cash and fuel choices return the identical campaign snapshot', () => {
  const caravan = EVENT_SCENARIOS.find(entry => entry.id === 'trader_caravan');
  const state = makeState({ roubles: 0, events: [{ id: 'event-1', scenarioId: caravan.id, resolved: false }] });
  const failedCash = resolveScenarioChoice(state, caravan, 'buy', unit);
  assert.equal(failedCash.reason, 'insufficient_funds');
  assert.equal(failedCash.state, state);

  const generator = EVENT_SCENARIOS.find(entry => entry.id === 'generator_trade');
  const fuelChoiceScenario = { ...generator, choices: [{ id: 'need_fuel', label: 'Use fuel', labelZh: '使用燃料', effect: { fuel: -5 }, outcome: 'used', outcomeZh: '使用' }] };
  const noFuel = makeState({ baseSupplies: { rawFuelLiters: 0, cleanWaterLiters: 0, constructionMaterials: 0 }, events: [{ id: 'event-1', scenarioId: generator.id, resolved: false }] });
  const failedFuel = resolveScenarioChoice(noFuel, fuelChoiceScenario, 'need_fuel', unit);
  assert.equal(failedFuel.reason, 'insufficient_fuel');
  assert.equal(failedFuel.state, noFuel);
});

test('recruit and lead choices persist real squad and contact changes', () => {
  const recruitScenario = EVENT_SCENARIOS.find(entry => entry.id === 'companion_recruit');
  const state = makeState({
    day: 3,
    squad: [{ ...makeState().squad[0], id: 's1' }, { ...makeState().squad[0], id: 's2' }],
    events: [{ id: 'event-1', scenarioId: recruitScenario.id, resolved: false }]
  });
  const recruited = resolveScenarioChoice(state, recruitScenario, 'recruit', unit, 3, 100);
  assert.equal(recruited.ok, true);
  assert.ok(recruited.state.squad.some(soldier => soldier.id === 'scenario_driver_musa'));

  const leadScenario = EVENT_SCENARIOS.find(entry => entry.id === 'quest_lead');
  const leadState = makeState({ events: [{ id: 'event-1', scenarioId: leadScenario.id, resolved: false }] });
  const lead = resolveScenarioChoice(leadState, leadScenario, 'accept', unit, 3, 100);
  assert.equal(lead.ok, true);
  assert.equal(lead.state.playerContacts[0].locationId, 'loc_checkpoint_volk');
});

test('the dog event is context-gated and adoption persists a ration-consuming companion', () => {
  const state = makeState({
    eventContext: 'waiting',
    activeEventModalId: 'event-dog',
    squadInventory: [unit('food_hardtack', 2)],
    events: [{ id: 'event-dog', scenarioId: 'stray_dog', resolved: false }]
  });
  assert.ok(!getEligibleScenarios(state, 100, {}).some(entry => entry.id === 'stray_dog'));
  const exploring = { ...state, eventContext: 'exploration' };
  assert.ok(getEligibleScenarios(exploring, 100, {}).some(entry => entry.id === 'stray_dog'));
  const adopted = resolveScenarioChoice(exploring, EVENT_SCENARIOS.find(entry => entry.id === 'stray_dog'), 'adopt', unit, 1, 100);
  assert.equal(adopted.ok, true);
  assert.equal(adopted.state.animals[0].id, 'stray_dog');
  assert.equal(adopted.state.animals[0].fedToday, true);
  assert.equal(adopted.state.squadInventory[0].quantity, 1);
  assert.ok(!getEligibleScenarios({ ...exploring, animals: adopted.state.animals }, 1000, {}).some(entry => entry.id === 'stray_dog'));
});

test('peaceful legacy encounters resolve through choice flows while old battle types remain separate', () => {
  assert.equal(LEGACY_EVENT_SCENARIO_IDS.unknown_contact, 'suspicious_traveler');
  assert.equal(LEGACY_EVENT_SCENARIO_IDS.wounded_stragglers, 'injured_survivor');
  assert.equal(LEGACY_EVENT_SCENARIO_IDS.active_battle, undefined);
  const legacyScenario = EVENT_SCENARIOS.find(entry => entry.id === LEGACY_EVENT_SCENARIO_IDS.unknown_contact);
  const legacyState = makeState({ events: [{ id: 'event-1', type: 'unknown_contact', resolved: false }] });
  const resolution = resolveScenarioChoice(legacyState, legacyScenario, 'observe', unit, 3, 100);
  assert.equal(resolution.ok, true);
  assert.equal(resolution.state.events[0].resolved, true);
});
