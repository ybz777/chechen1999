import test from 'node:test';
import assert from 'node:assert/strict';
import { createTileViewport, fitGeographicBounds, latLonToWorldPixel } from '../src/services/mapProjection.mjs';

test('Web Mercator keeps geographic landmarks aligned with raster tile coordinates', () => {
  const viewport = createTileViewport({ centerLatitude: 43.3, centerLongitude: 45.4, zoom: 8.25, width: 1000, height: 600 });
  const center = viewport.project(43.3, 45.4);
  assert.ok(Math.abs(center.x - 500) < 0.001);
  assert.ok(Math.abs(center.y - 300) < 0.001);
  const grozny = viewport.project(43.3178, 45.6949);
  const gudermes = viewport.project(43.3508, 46.101);
  assert.ok(gudermes.x > grozny.x);
  assert.ok(gudermes.y < grozny.y);
  assert.equal(viewport.tiles.length > 0, true);
  assert.ok(viewport.tiles.every(tile => tile.x >= 0 && tile.x < 2 ** viewport.tileZoom && tile.y >= 0 && tile.y < 2 ** viewport.tileZoom));
});

test('zooming and panning move tiles and geographic overlays together', () => {
  const baseline = createTileViewport({ centerLatitude: 43.3, centerLongitude: 45.4, zoom: 8, width: 800, height: 500 });
  const panned = createTileViewport({ centerLatitude: 43.3, centerLongitude: 45.4, zoom: 8, width: 800, height: 500, panX: 90, panY: -35 });
  const point = baseline.project(43.3, 45.4);
  const moved = panned.project(43.3, 45.4);
  assert.deepEqual(moved, { x: point.x + 90, y: point.y - 35 });
  assert.ok(latLonToWorldPixel(43.3, 45.4, 9).x > latLonToWorldPixel(43.3, 45.4, 8).x);
});

test('local map bounds fit every city site into a centered imagery viewport', () => {
  const sites = [
    { latitude: 43.0246, longitude: 44.6819 },
    { latitude: 43.0256, longitude: 44.6799 },
    { latitude: 43.0266, longitude: 44.6839 },
    { latitude: 43.0216, longitude: 44.6839 }
  ];
  const fit = fitGeographicBounds(sites, 720, 480);
  const viewport = createTileViewport({ ...fit, width: 720, height: 480 });

  assert.ok(fit.zoom >= 8 && fit.zoom <= 17);
  for (const site of sites) {
    const point = viewport.project(site.latitude, site.longitude);
    assert.ok(point.x >= 0 && point.x <= 720, `site x=${point.x} remains visible`);
    assert.ok(point.y >= 0 && point.y <= 480, `site y=${point.y} remains visible`);
  }
  const center = viewport.project(fit.centerLatitude, fit.centerLongitude);
  assert.deepEqual(center, { x: 360, y: 240 });
});

test('local map fitting handles one point and empty coordinate sets', () => {
  const single = fitGeographicBounds([{ latitude: 43.1, longitude: 45.2 }], 800, 500);
  assert.ok(Math.abs(single.centerLatitude - 43.1) < 1e-9);
  assert.ok(Math.abs(single.centerLongitude - 45.2) < 1e-9);
  assert.equal(single.zoom, 17);
  assert.deepEqual(fitGeographicBounds([], 800, 500), { centerLatitude: 43.35, centerLongitude: 45.5, zoom: 8 });
});
