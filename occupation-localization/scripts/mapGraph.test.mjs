import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { getNearbyRoadAmbushSites } from '../src/services/ambushEligibility.mjs';
import { createTileViewport, fitGeographicBounds } from '../src/services/mapProjection.mjs';

async function loadTypeScriptModule(relativePath, { stubItemFactory = false } = {}) {
  let source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  if (stubItemFactory) source = source.replace("import { createItem } from './items';", 'const createItem = (...args) => args;');
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(output).toString('base64')}`);
}

const [locationsData, mapData, tradersData] = await Promise.all([
  loadTypeScriptModule('../src/data/locations.ts'),
  loadTypeScriptModule('../src/data/mapRoutes.ts'),
  loadTypeScriptModule('../src/data/traders.ts', { stubItemFactory: true })
]);

test('every authored map route and local-area node resolves to an existing canonical location', () => {
  const locationIds = new Set(locationsData.INITIAL_LOCATIONS.map(location => location.id));
  assert.equal(new Set(mapData.MAP_ROUTES.map(route => route.id)).size, mapData.MAP_ROUTES.length, 'route IDs stay unique');
  for (const route of mapData.MAP_ROUTES) {
    assert.ok(locationIds.has(route.fromLocationId), `${route.id} starts at a missing location`);
    assert.ok(locationIds.has(route.toLocationId), `${route.id} ends at a missing location`);
    assert.ok(Number.isFinite(route.distanceKm) && route.distanceKm > 0, `${route.id} has a positive distance`);
  }
  for (const area of mapData.LOCAL_MAP_AREAS) {
    for (const locationId of area.locationIds) assert.ok(locationIds.has(locationId), `${area.id} references missing ${locationId}`);
  }
});

test('the mapped campaign graph connects its existing start, urban, and regional hubs', () => {
  const route = mapData.findRoutePlan('loc_player_camp', 'loc_region_grozny');
  assert.ok(route);
  assert.equal(route.locationPath[0], 'loc_player_camp');
  assert.equal(route.locationPath.at(-1), 'loc_region_grozny');
  assert.ok(route.locationPath.length > 2);
});

test('current camp exposes only its directly connected, nearby mapped ambush sites', () => {
  const sites = getNearbyRoadAmbushSites('loc_player_camp', mapData.MAP_ROUTES, [
    'loc_checkpoint_volk', 'loc_pass_black_gorge', 'loc_kolkhoz_pobeda', 'loc_rail_junction'
  ]);
  assert.deepEqual(sites, [
    { siteId: 'loc_pass_black_gorge', distanceKm: 14 },
    { siteId: 'loc_checkpoint_volk', distanceKm: 18 }
  ]);
});

test('regional hub markers project their stored latitude and longitude in geographic order', () => {
  const byId = Object.fromEntries(locationsData.INITIAL_LOCATIONS.map(location => [location.id, location]));
  const nalchik = mapData.projectRegionalMapPosition(byId.loc_region_nalchik);
  const vladikavkaz = mapData.projectRegionalMapPosition(byId.loc_region_vladikavkaz);
  const nazran = mapData.projectRegionalMapPosition(byId.loc_region_nazran);
  const grozny = mapData.projectRegionalMapPosition(byId.loc_region_grozny);
  const makhachkala = mapData.projectRegionalMapPosition(byId.loc_region_makhachkala);

  assert.ok(nalchik.x < vladikavkaz.x && vladikavkaz.x < nazran.x && nazran.x < grozny.x && grozny.x < makhachkala.x);
  assert.ok(nalchik.y < vladikavkaz.y, 'more northerly Nalchik appears above Vladikavkaz');
  for (const point of [nalchik, vladikavkaz, nazran, grozny, makhachkala]) {
    assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y));
    assert.ok(point.x >= 0 && point.x <= 1000 && point.y >= 0 && point.y <= 800);
  }
});

test('additional Chechen city references project to their researched geographic positions', () => {
  const byId = Object.fromEntries(mapData.REGIONAL_REFERENCE_CITIES.map(city => [city.id, mapData.projectRegionalMapPosition(city)]));
  assert.ok(byId.urus_martan.x < byId.argun.x && byId.argun.x < byId.gudermes.x);
  assert.ok(byId.shali.y > byId.argun.y, 'Shali lies south of Argun');
  for (const point of Object.values(byId)) {
    assert.ok(point.x >= 0 && point.x <= 1000 && point.y >= 0 && point.y <= 800);
  }
});

test('each regional city links to arms, medical, inn, and fuel services', () => {
  const cities = [
    ['nalchik', 'loc_region_nalchik'],
    ['vladikavkaz', 'loc_region_vladikavkaz'],
    ['nazran', 'loc_region_nazran'],
    ['grozny', 'loc_region_grozny'],
    ['khasavyurt', 'loc_region_khasavyurt'],
    ['makhachkala', 'loc_region_makhachkala']
  ];
  const byId = Object.fromEntries(locationsData.INITIAL_LOCATIONS.map(location => [location.id, location]));
  const traders = tradersData.REGIONAL_TRADERS;
  assert.equal(new Set(traders.map(trader => trader.id)).size, traders.length, 'trader IDs stay unique');

  for (const [city, anchorId] of cities) {
    const cityTraders = traders.filter(trader => trader.id.startsWith(`trader_city_${city}_`));
    assert.deepEqual(cityTraders.map(trader => trader.traderType).sort(), ['fuel_station', 'general', 'inn', 'mechanic', 'medical', 'military']);
    for (const trader of cityTraders) {
      assert.ok(byId[trader.locationId], `${trader.id} is attached to a mapped location`);
      assert.ok(byId[trader.locationId].traderIds?.includes(trader.id), `${trader.id} is discoverable from its location`);
      assert.ok(trader.stock.length > 0 || ['inn', 'fuel_station'].includes(trader.traderType));
      if (trader.traderType === 'inn') assert.ok(trader.innPrice > 0, `${trader.id} has a positive overnight price`);
      if (trader.traderType === 'fuel_station') assert.ok(trader.fuelPricePerLiter > 0, `${trader.id} has a positive fuel price`);
    }
    assert.ok(byId[anchorId], `${city} regional anchor exists`);
  }
});

test('six regional cities expose reachable residential, grocery, clinic, garage, and abandoned sites', () => {
  const cities = ['nalchik', 'vladikavkaz', 'nazran', 'grozny', 'khasavyurt', 'makhachkala'];
  const byId = Object.fromEntries(locationsData.INITIAL_LOCATIONS.map(location => [location.id, location]));
  const traders = tradersData.REGIONAL_TRADERS;
  const routePairs = new Set(mapData.MAP_ROUTES.map(route => `${route.fromLocationId}->${route.toLocationId}`));

  for (const city of cities) {
    const anchor = `loc_region_${city}`;
    for (const site of ['residential', 'grocery', 'clinic', 'garage', 'abandoned']) {
      const locationId = `loc_${city}_${site}`;
      assert.ok(byId[locationId], `${locationId} exists`);
      assert.ok(mapData.LOCAL_MAP_AREAS.find(area => area.id === `area_${city}`)?.locationIds.includes(locationId), `${locationId} appears in its local map`);
      assert.ok(routePairs.has(`${anchor}->${locationId}`), `${locationId} is reachable from its city hub`);
    }

    for (const service of ['general', 'mechanic']) {
      const traderId = `trader_city_${city}_${service}`;
      const trader = traders.find(entry => entry.id === traderId);
      assert.ok(trader, `${traderId} exists`);
      assert.ok(byId[trader.locationId]?.traderIds?.includes(traderId), `${traderId} is discoverable at its location`);
      assert.ok(trader.stock.length > 0, `${traderId} has finite initial stock`);
    }
  }
});

test('new Chechen towns expose a playable hub, five local services, and working route connections', () => {
  const towns = ['argun', 'shali', 'urus_martan', 'gudermes'];
  const byId = Object.fromEntries(locationsData.INITIAL_LOCATIONS.map(location => [location.id, location]));
  const traders = tradersData.REGIONAL_TRADERS;
  const routePairs = new Set(mapData.MAP_ROUTES.map(route => `${route.fromLocationId}->${route.toLocationId}`));

  for (const town of towns) {
    const anchorId = `loc_region_${town}`;
    const siteIds = ['market', 'arms', 'clinic', 'hostel', 'garage'].map(site => `loc_${town}_${site}`);
    const townTraders = traders.filter(trader => trader.id.startsWith(`trader_city_${town}_`));

    assert.ok(byId[anchorId], `${town} regional anchor exists`);
    assert.equal(new Set(siteIds).size, 5);
    assert.deepEqual(siteIds.map(id => byId[id]?.mapScope), Array(5).fill('local'));
    assert.deepEqual(townTraders.map(trader => trader.traderType).sort(), ['general', 'inn', 'mechanic', 'medical', 'military']);

    for (const trader of townTraders) {
      assert.ok(byId[trader.locationId], `${trader.id} is attached to a mapped location`);
      assert.ok(byId[trader.locationId].traderIds?.includes(trader.id), `${trader.id} is discoverable at its location`);
    }
    for (const siteId of siteIds) {
      assert.ok(routePairs.has(`${anchorId}->${siteId}`) || routePairs.has(`${siteId}->${anchorId}`)
        || routePairs.has(`loc_${town}_market->${siteId}`) || routePairs.has(`${siteId}->loc_${town}_market`), `${siteId} connects to the local route graph`);
    }
    assert.ok(mapData.findRoutePlan('loc_region_grozny', anchorId), `${town} connects to the regional campaign graph`);
  }
});

test('every supported local area has geographic coordinates that fit a usable satellite viewport', () => {
  const byId = Object.fromEntries(locationsData.INITIAL_LOCATIONS.map(location => [location.id, location]));
  for (const area of mapData.LOCAL_MAP_AREAS) {
    const locations = area.locationIds.map(id => byId[id]);
    assert.ok(locations.every(Boolean), `${area.id} resolves all map locations`);
    const fit = fitGeographicBounds(locations, 820, 520);
    assert.ok(Number.isFinite(fit.centerLatitude) && Number.isFinite(fit.centerLongitude), `${area.id} has a finite center`);
    assert.ok(fit.zoom >= 8 && fit.zoom <= 17, `${area.id} has a usable zoom`);
    const viewport = createTileViewport({ ...fit, width: 820, height: 520 });
    assert.ok(viewport.tiles.length > 0, `${area.id} requests image tiles`);
    for (const location of locations) {
      const point = viewport.project(location.latitude, location.longitude);
      assert.ok(point.x >= 0 && point.x <= 820, `${location.id} is visible horizontally in ${area.id}`);
      assert.ok(point.y >= 0 && point.y <= 520, `${location.id} is visible vertically in ${area.id}`);
    }
  }
});
