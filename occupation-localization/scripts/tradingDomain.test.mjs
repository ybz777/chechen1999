import test from 'node:test';
import assert from 'node:assert/strict';
import { executeTraderTransaction, getTraderUnitPrice } from '../src/services/tradingDomain.mjs';

const item = (id, quantity, weightKg, valueRoubles, category = 'food') => ({
  id, templateId: 'food_tushonka', name: id, category, quantity, weightKg, valueRoubles, condition: 100
});

const makeFixture = () => {
  const stockItem = item('stock_food', 3, 3, 300);
  const ownedItem = item('owned_food', 2, 2, 200);
  const state = {
    currentLocationId: 'market', day: 1, hour: 12, roubles: 1000,
    squadInventory: [ownedItem], traderStocks: { trader_test: [stockItem] }
  };
  const trader = {
    id: 'trader_test', locationId: 'market', buyMultiplier: 1.2, sellMultiplier: 0.5,
    acceptedCategories: ['food'], availability: { openHour: 8, closeHour: 18 }
  };
  return { state, trader, stockItem, ownedItem };
};

test('buy debits canonical price and atomically moves stock into player inventory', () => {
  const { state, trader } = makeFixture();
  const result = executeTraderTransaction(state, trader, 'buy', 'stock_food', 2, 100);
  assert.equal(result.ok, true);
  assert.equal(result.amount, 240);
  assert.equal(result.nextState.roubles, 760);
  assert.equal(result.nextState.squadInventory.at(-1).quantity, 2);
  assert.equal(result.nextState.traderStocks.trader_test[0].quantity, 1);
});

test('sell credits canonical proceeds and stock receives the sold goods', () => {
  const { state, trader } = makeFixture();
  const result = executeTraderTransaction(state, trader, 'sell', 'owned_food', 1, 100);
  assert.equal(result.ok, true);
  assert.equal(result.amount, 50);
  assert.equal(result.nextState.roubles, 1050);
  assert.equal(result.nextState.squadInventory[0].quantity, 1);
  assert.equal(result.nextState.traderStocks.trader_test.length, 2);
});

test('buy rejects insufficient funds without mutating the source state', () => {
  const { state, trader } = makeFixture();
  state.roubles = 100;
  const before = structuredClone(state);
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', 'stock_food', 1, 100), { ok: false, reason: 'insufficient_funds' });
  assert.deepEqual(state, before);
});

test('buy rejects insufficient stock, excess carry weight, and invalid quantities', () => {
  const { state, trader } = makeFixture();
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', 'stock_food', 4, 100), { ok: false, reason: 'insufficient_stock' });
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', 'stock_food', 1, 2.5), { ok: false, reason: 'capacity' });
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', 'stock_food', 0, 100), { ok: false, reason: 'invalid_quantity' });
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', 'stock_food', 1.5, 100), { ok: false, reason: 'invalid_quantity' });
});

test('sell rejects unowned and unaccepted items without changing currency', () => {
  const { state, trader } = makeFixture();
  const before = state.roubles;
  assert.deepEqual(executeTraderTransaction(state, trader, 'sell', 'missing', 1, 100), { ok: false, reason: 'not_owned' });
  state.squadInventory.push(item('rifle', 1, 4, 500, 'weapon'));
  assert.deepEqual(executeTraderTransaction(state, trader, 'sell', 'rifle', 1, 100), { ok: false, reason: 'not_accepted' });
  assert.equal(state.roubles, before);
});

test('remote or closed traders cannot transact', () => {
  const { state, trader } = makeFixture();
  assert.deepEqual(executeTraderTransaction({ ...state, currentLocationId: 'elsewhere' }, trader, 'buy', 'stock_food', 1, 100), { ok: false, reason: 'not_local' });
  assert.deepEqual(executeTraderTransaction({ ...state, hour: 22 }, trader, 'buy', 'stock_food', 1, 100), { ok: false, reason: 'closed' });
  assert.equal(getTraderUnitPrice({ ...item('x', 2, 2, 100) }, 1.25), 63);
});

test('a referral-gated hidden trader cannot transact before the contact is saved', () => {
  const { state, trader, stockItem } = makeFixture();
  trader.requiresContactId = 'contact_ruslan_sable';
  const before = structuredClone(state);
  assert.deepEqual(executeTraderTransaction(state, trader, 'buy', stockItem.id, 1, 100), { ok: false, reason: 'not_local' });
  assert.deepEqual(state, before);
  const introduced = { ...state, playerContacts: [{ id: 'contact_ruslan_sable' }] };
  assert.equal(executeTraderTransaction(introduced, trader, 'buy', stockItem.id, 1, 100).ok, true);
});
