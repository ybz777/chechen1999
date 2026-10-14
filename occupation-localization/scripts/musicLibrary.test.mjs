import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ALL_MUSIC_TRACKS, MUSIC_LIBRARY, ORIGINAL_SCORE_LIBRARY, getMusicTrack, getNextPlayableTrack, normalizeMusicPreferences, stepMusicSelection } from '../src/data/musicLibrary.mjs';

test('the requested Russian playlist keeps all six exact song titles and selectable stable IDs', () => {
  assert.deepEqual(MUSIC_LIBRARY.map(track => track.id), [
    'podmoskovnye-vechera', 'katyusha', 'komsomolskaya-pesnya', 'proshchanie-slavyanki', 'sluzhit-rossii', 'uralskaya-ryabinushka'
  ]);
  assert.deepEqual(MUSIC_LIBRARY.map(track => track.title), [
    'Подмосковные вечера', 'Катюша', 'Комсомольская песня', 'Прощание славянки', 'Служить России', 'Уральская рябинушка'
  ]);
  assert.ok(MUSIC_LIBRARY.every(track => track.rightsStatus && track.note));
  assert.ok(MUSIC_LIBRARY.every(track => !track.audioSrc), 'no uncleared recording is presented as playable');
  assert.equal(MUSIC_LIBRARY.find(track => track.id === 'komsomolskaya-pesnya').availability, 'ambiguous');
});

test('original synthesized cues remain bundled and playable in a separate score list', () => {
  assert.deepEqual(ORIGINAL_SCORE_LIBRARY.map(track => track.id), ['ridge-watch', 'road-at-first-light', 'quiet-over-the-terek']);
  assert.equal(ORIGINAL_SCORE_LIBRARY.every(track => track.audioSrc && track.availability === 'available'), true);
  for (const track of ORIGINAL_SCORE_LIBRARY) {
    assert.equal(track.audioSrc.startsWith('file:'), true, `${track.id} resolves as a local source in Node`);
    assert.equal(fs.existsSync(fileURLToPath(track.audioSrc)), true, `${track.id} is present on disk`);
  }
  assert.equal(getMusicTrack('ridge-watch').category, 'Original campaign score');
});

test('track navigation stays in its chosen playlist and skips uncleared recordings', () => {
  assert.equal(stepMusicSelection('podmoskovnye-vechera', -1).id, 'uralskaya-ryabinushka');
  assert.equal(stepMusicSelection('ridge-watch', -1).id, 'quiet-over-the-terek');
  assert.equal(getNextPlayableTrack('ridge-watch').id, 'road-at-first-light');
  assert.equal(getNextPlayableTrack('podmoskovnye-vechera'), undefined);
  const tracks = [{ id: 'a', availability: 'unavailable' }, { id: 'b', audioSrc: '/music/b.ogg', availability: 'available' }, { id: 'c', availability: 'unavailable' }];
  assert.equal(getNextPlayableTrack('a', 1, tracks).id, 'b');
  assert.equal(getNextPlayableTrack('c', -1, tracks).id, 'b');
});

test('music preferences safely normalize persisted track and volume values, preserving old score selections', () => {
  assert.deepEqual(normalizeMusicPreferences('{"trackId":"road-at-first-light","volume":1.4}'), { trackId: 'road-at-first-light', volume: 1 });
  assert.deepEqual(normalizeMusicPreferences('{broken'), { trackId: MUSIC_LIBRARY[0].id, volume: 0.35 });
  assert.deepEqual(normalizeMusicPreferences({ trackId: 'unknown', volume: -2 }), { trackId: MUSIC_LIBRARY[0].id, volume: 0 });
  assert.equal(ALL_MUSIC_TRACKS.some(track => track.id === 'ridge-watch'), true);
});
