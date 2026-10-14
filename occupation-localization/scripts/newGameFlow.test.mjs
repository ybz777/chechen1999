import test from 'node:test';
import assert from 'node:assert/strict';
import { clearNewGameDraft, filterPlayerPortraitsByGender, NEW_GAME_DRAFT_KEY, readNewGameDraft, selectStartingSquad, shouldShowCampaignStartScreen, shouldShowNewGameSetup, STARTING_EQUIPMENT_BY_BACKGROUND, writeNewGameDraft } from '../src/services/newGameFlow.mjs';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
}

test('fresh campaigns show setup; existing campaigns continue unless a new game is pending', () => {
  assert.equal(shouldShowNewGameSetup(false, null), true);
  assert.equal(shouldShowNewGameSetup(true, null), false);
  assert.equal(shouldShowNewGameSetup(true, 'true'), true);
});

test('a saved campaign opens on the start screen until the player explicitly continues', () => {
  assert.equal(shouldShowCampaignStartScreen(true, false), true);
  assert.equal(shouldShowCampaignStartScreen(true, true), false);
  assert.equal(shouldShowCampaignStartScreen(false, false), false);
});

test('background selection and setup step survive a preview refresh through the draft', () => {
  const storage = memoryStorage();
  const draft = { step: 'specialty', backgroundId: 'afghan_veteran', name: 'Artem' };
  writeNewGameDraft(storage, draft);
  const restored = readNewGameDraft(storage);
  assert.equal(restored.backgroundId, 'afghan_veteran');
  assert.equal(restored.step, 'specialty');
  assert.equal(shouldShowNewGameSetup(true, 'true'), true, 'pending setup opens over the existing save after refresh');
  clearNewGameDraft(storage);
  assert.equal(storage.getItem(NEW_GAME_DRAFT_KEY), null);
});

test('starting squad selection creates exactly one, two, or three real roster members by origin', () => {
  const roster = [
    { id: 'player', isPlayer: true },
    { id: 'soldier_danilov' }, { id: 'soldier_anna' }, { id: 'soldier_grisha' },
    { id: 'soldier_pavel' }, { id: 'soldier_yura' }
  ];
  assert.deepEqual(selectStartingSquad(roster, 1, 'factory_worker').map(member => member.id), ['player']);
  assert.deepEqual(selectStartingSquad(roster, 2, 'factory_worker').map(member => member.id), ['player', 'soldier_grisha']);
  assert.deepEqual(selectStartingSquad(roster, 3, 'afghan_veteran').map(member => member.id), ['player', 'soldier_danilov', 'soldier_anna']);
});

test('avatar filtering uses explicit gender metadata and excludes other-gender portraits', () => {
  const portraits = [
    { id: 'viktor', gender: 'male' }, { id: 'anna', gender: 'female' },
    { id: 'crew-chief', gender: 'female' }
  ];
  assert.deepEqual(filterPlayerPortraitsByGender(portraits, 'female').map(portrait => portrait.id), ['anna', 'crew-chief']);
  assert.deepEqual(filterPlayerPortraitsByGender(portraits, 'male').map(portrait => portrait.id), ['viktor']);
});

test('every background has a distinct, coherent equipment profile without guaranteeing two firearms', () => {
  assert.deepEqual(Object.keys(STARTING_EQUIPMENT_BY_BACKGROUND).sort(), [
    'afghan_veteran', 'factory_worker', 'local_guide', 'mechanic', 'pilot'
  ]);
  const armedProfiles = Object.entries(STARTING_EQUIPMENT_BY_BACKGROUND)
    .filter(([, loadout]) => loadout.primaryWeapon || loadout.secondaryWeapon);
  assert.deepEqual(armedProfiles.map(([id]) => id).sort(), ['afghan_veteran', 'local_guide', 'pilot']);
  for (const [, loadout] of Object.entries(STARTING_EQUIPMENT_BY_BACKGROUND)) {
    assert.ok(!(loadout.primaryWeapon && loadout.secondaryWeapon), 'no background starts with both primary and secondary firearms');
    assert.ok(loadout.backpack, 'every background has a carry option');
    assert.ok(loadout.firstAid, 'every background has basic first aid');
  }
  assert.equal(STARTING_EQUIPMENT_BY_BACKGROUND.afghan_veteran.primaryWeapon, 'akm');
  assert.equal(STARTING_EQUIPMENT_BY_BACKGROUND.pilot.secondaryWeapon, 'makarov_pm');
  assert.equal(STARTING_EQUIPMENT_BY_BACKGROUND.local_guide.primaryWeapon, 'sks');
  assert.equal(STARTING_EQUIPMENT_BY_BACKGROUND.factory_worker.primaryWeapon, null);
  assert.equal(STARTING_EQUIPMENT_BY_BACKGROUND.mechanic.primaryWeapon, null);
});
