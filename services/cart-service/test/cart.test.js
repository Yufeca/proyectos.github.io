const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const app = require('../src/index');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
after(async () => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())));

async function request(path, options) {
  return fetch(`${baseUrl}${path}`, options);
}

function jsonOptions(method, body) {
  return { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
}

test('health and empty cart', async () => {
  assert.equal((await request('/health')).status, 200);
  const response = await request('/cart/user-1');
  assert.deepEqual((await response.json()).items, []);
});

test('adds, updates and merges cart items', async () => {
  let response = await request('/cart/user-1/items', jsonOptions('POST', { productId: 1, quantity: 2 }));
  assert.equal(response.status, 201);
  response = await request('/cart/user-1/items', jsonOptions('POST', { productId: 1, quantity: 3 }));
  assert.equal((await response.json()).items[0].quantity, 5);

  response = await request('/cart/user-1/items/1', jsonOptions('PATCH', { quantity: 7 }));
  assert.equal((await response.json()).items[0].quantity, 7);

  response = await request('/cart/user-1/items/1', { method: 'DELETE' });
  assert.equal(response.status, 204);
  assert.deepEqual((await (await request('/cart/user-1')).json()).items, []);
});

test('validates ids and quantities', async () => {
  assert.equal((await request('/cart/bad id')).status, 404);
  assert.equal((await request('/cart/bad/id')).status, 404);
  const invalid = await request('/cart/user-2/items', jsonOptions('POST', { productId: 0, quantity: -1 }));
  assert.equal(invalid.status, 400);
  assert.ok((await invalid.json()).details.length >= 2);
});

test('replaces and clears a cart', async () => {
  let response = await request('/cart/user-3', jsonOptions('PUT', { items: [{ productId: 2, quantity: 4 }, { productId: 2, quantity: 2 }] }));
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).items, [{ productId: 2, quantity: 6 }]);

  response = await request('/cart/user-3', { method: 'DELETE' });
  assert.equal(response.status, 204);
});
