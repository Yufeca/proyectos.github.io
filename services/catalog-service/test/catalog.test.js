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

after(async () => {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
});

async function request(path, options) {
  return fetch(`${baseUrl}${path}`, options);
}

test('health endpoint reports the catalog service', async () => {
  const response = await request('/health');
  assert.equal(response.status, 200);
  assert.equal((await response.json()).service, 'catalog');
});

test('lists products with pagination and category/search filters', async () => {
  const response = await request('/products?category=tecnolog%C3%ADa&search=teclado&page=1&limit=2');
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.items.length, 1);
  assert.equal(body.items[0].name, 'Teclado mecánico');
  assert.equal(body.pagination.total, 1);
});

test('rejects invalid pagination and product input', async () => {
  assert.equal((await request('/products?page=0')).status, 400);
  const response = await request('/products', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'x', price: -1 })
  });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).details.length > 0);
});

test('creates, reads, updates and soft-deletes a product', async () => {
  const create = await request('/products', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Producto de prueba', description: 'Producto creado en la prueba',
      price: 2500, category: 'Pruebas', stock: 3
    })
  });
  assert.equal(create.status, 201);
  const product = await create.json();

  assert.equal((await request(`/products/${product.id}`)).status, 200);
  const invalidUpdate = await request(`/products/${product.id}`, {
    method: 'PUT', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ price: -10 })
  });
  assert.equal(invalidUpdate.status, 400);
  assert.equal((await (await request(`/products/${product.id}`)).json()).price, 2500);

  const update = await request(`/products/${product.id}`, {
    method: 'PUT', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ stock: 0 })
  });
  assert.equal(update.status, 200);
  assert.equal((await update.json()).stock, 0);

  assert.equal((await request(`/products/${product.id}`, { method: 'DELETE' })).status, 204);
  assert.equal((await request(`/products/${product.id}`)).status, 404);
});

test('returns 404 for unknown routes and products', async () => {
  assert.equal((await request('/not-a-route')).status, 404);
  assert.equal((await request('/products/999999')).status, 404);
});
