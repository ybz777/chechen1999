import test from 'node:test';
import assert from 'node:assert/strict';
import { createNarrativeBattle, getBattleOdds, resolveNarrativeBattleAction } from '../src/services/narrativeCombat.mjs';

const soldier = (overrides = {}) => ({
  id: 's1', name: 'Scout', health: 100, maxHealth: 100, morale: 70, fatigue: 10, injuries: [],
  stats: { combat: 8, leadership: 6, scouting: 8, persuasion: 6 },
  equipment: { primaryWeapon: { id: 'rifle', weaponCategory: 'assault_rifle', condition: 90, caliber: '5.45x39mm', loadedAmmo: 3, armorClass: 0 } },
  ...overrides
});
const state = (overrides = {}) => ({ day: 1, squad: [soldier()], squadInventory: [], casualties: [], ...overrides });
const event = (overrides = {}) => ({ id: 'battle-1', type: 'active_battle', dangerRating: 2, detailedBriefing: 'An armed patrol opened fire.', title: 'Roadside contact', ...overrides });

test('equipment, weapon condition, ammunition, morale, fatigue, injuries, and combat skill change return-fire odds', () => {
  const battle = createNarrativeBattle(event());
  const skilledOdds = getBattleOdds(state(), battle, 'return_fire');
  const poorState = state({ squad: [soldier({ morale: 20, fatigue: 90, injuries: [{ id: 'w1' }, { id: 'w2' }], stats: { combat: 2 }, equipment: { primaryWeapon: { id: 'rifle', weaponCategory: 'assault_rifle', condition: 20, caliber: '5.45x39mm', loadedAmmo: 3 } } })] });
  assert.ok(skilledOdds > getBattleOdds(poorState, battle, 'return_fire'));
  assert.equal(getBattleOdds(state({ squad: [soldier({ equipment: {} })] }), battle, 'return_fire'), 0);
});

test('recon confidence and concealment determine detection and change the actual first-action odds', () => {
  const low = createNarrativeBattle(event({ type: 'ambushed_convoy', enemyGroupSize: 4, enemyProtectionLevel: 3, ambushIntelConfidence: 25, ambushConcealmentQuality: 35 }), () => 0.4);
  const high = createNarrativeBattle(event({ type: 'ambushed_convoy', enemyGroupSize: 4, enemyProtectionLevel: 3, ambushIntelConfidence: 90, ambushConcealmentQuality: 90 }), () => 0.4);
  assert.equal(low.surpriseOpening, false);
  assert.equal(high.surpriseOpening, true);
  assert.ok(getBattleOdds(state(), high, 'return_fire') > getBattleOdds(state(), low, 'return_fire'));
  assert.equal(high.enemyStrength, low.enemyStrength, 'recon changes the opening chance without hiding the actual target size or protection');
});

test('narrative choices consume magazine and reserve rounds and reach coherent combat aftermath', () => {
  const combatState = state({
    squad: [soldier({ equipment: { primaryWeapon: { id: 'rifle', weaponCategory: 'assault_rifle', condition: 90, caliber: '5.45x39mm', loadedAmmo: 2 } } })],
    squadInventory: [{ id: 'ammo', category: 'ammunition', caliber: '5.45x39mm', quantity: 1, roundsRemaining: 4 }]
  });
  const battle = { ...createNarrativeBattle(event({ dangerRating: 1 })), enemyStrength: 4, enemyMaxStrength: 12 };
  const result = resolveNarrativeBattleAction(combatState, battle, event(), 'return_fire', () => 0);
  assert.equal(result.ok, true);
  assert.equal(result.ammoSpent, 3);
  assert.equal(result.state.squad[0].equipment.primaryWeapon.loadedAmmo, 0);
  assert.equal(result.state.squadInventory[0].roundsRemaining, 3);
  assert.equal(result.battle.phase, 'aftermath');
  assert.equal(result.battle.outcome, 'victory');
  assert.equal(combatState.squad[0].equipment.primaryWeapon.loadedAmmo, 2, 'resolution does not mutate the pre-choice save snapshot');
});

test('negotiation and withdrawal terminate without requiring a tactical grid or action points', () => {
  const peacefulEnd = resolveNarrativeBattleAction(state(), createNarrativeBattle(event()), event(), 'negotiate', () => 0);
  assert.equal(peacefulEnd.battle.outcome, 'surrender');
  assert.equal(peacefulEnd.battle.phase, 'aftermath');
  const withdrawal = resolveNarrativeBattleAction(state(), createNarrativeBattle(event()), event(), 'withdraw', () => 0);
  assert.equal(withdrawal.battle.outcome, 'retreat');
  assert.equal(withdrawal.battle.phase, 'aftermath');
  const stalled = { ...createNarrativeBattle(event()), round: 3, maxRounds: 4 };
  const finalRound = resolveNarrativeBattleAction(state(), stalled, event(), 'take_cover', () => 0.99);
  assert.equal(finalRound.battle.outcome, 'retreat');
  assert.equal(finalRound.battle.phase, 'aftermath');
});

test('taking cover reduces the enemy response only when the cover decision succeeds', () => {
  const exposed = resolveNarrativeBattleAction(
    state({ squad: [soldier({ isPlayer: true, equipment: {} })] }),
    { ...createNarrativeBattle(event()), enemyStrength: 36, enemyMaxStrength: 36 }, event(), 'take_cover',
    (() => { const rolls = [0.99, 0.32, 0, 0]; return () => rolls.shift() ?? 0; })()
  );
  const covered = resolveNarrativeBattleAction(
    state({ squad: [soldier({ isPlayer: true, equipment: {} })] }),
    { ...createNarrativeBattle(event()), enemyStrength: 36, enemyMaxStrength: 36 }, event(), 'take_cover',
    (() => { const rolls = [0, 0.32, 0, 0]; return () => rolls.shift() ?? 0; })()
  );
  assert.equal(exposed.injuryNames.length, 1);
  assert.equal(covered.injuryNames.length, 0);
});
