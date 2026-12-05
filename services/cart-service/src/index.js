const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));

const carts = new Map();

function isValidUserId(value) {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(value);
}

function validateItems(items) {
  if (!Array.isArray(items)) return ['items debe ser un arreglo'];
  const errors = [];
  items.forEach((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`items[${index}] debe ser un objeto`);
      return;
    }
    if (!Number.isInteger(item.productId) || item.productId <= 0) {
      errors.push(`items[${index}].productId debe ser un entero positivo`);
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0 || item.quantity > 999) {
      errors.push(`items[${index}].quantity debe ser un entero entre 1 y 999`);
    }
  });
  return errors;
}

function normalizeItems(items) {
  const grouped = new Map();
  for (const item of items) {
    const quantity = grouped.get(item.productId) || 0;
    grouped.set(item.productId, Math.min(999, quantity + item.quantity));
  }
  return [...grouped].map(([productId, quantity]) => ({ productId, quantity }));
}

function getCart(userId) {
  if (!carts.has(userId)) carts.set(userId, []);
  return carts.get(userId);
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'cart', timestamp: new Date().toISOString() });
});

app.get('/cart/:userId', (req, res) => {
  if (!isValidUserId(req.params.userId)) {
    return res.status(400).json({ error: 'userId inválido' });
  }
  const items = getCart(req.params.userId);
  res.json({ items, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) });
});

app.put('/cart/:userId', (req, res) => {
  if (!isValidUserId(req.params.userId)) {
    return res.status(400).json({ error: 'userId inválido' });
  }
  const items = req.body && req.body.items;
  const errors = validateItems(items);
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });

  const normalized = normalizeItems(items);
  carts.set(req.params.userId, normalized);
  res.json({ items: normalized, itemCount: normalized.reduce((sum, item) => sum + item.quantity, 0) });
});

app.post('/cart/:userId/items', (req, res) => {
  if (!isValidUserId(req.params.userId)) {
    return res.status(400).json({ error: 'userId inválido' });
  }
  const input = req.body;
  const errors = validateItems(input ? [input] : []);
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });

  const cart = getCart(req.params.userId);
  const existing = cart.find(item => item.productId === input.productId);
  if (existing) {
    existing.quantity = Math.min(999, existing.quantity + input.quantity);
  } else {
    cart.push({ productId: input.productId, quantity: input.quantity });
  }
  res.status(201).json({ items: cart, itemCount: cart.reduce((sum, item) => sum + item.quantity, 0) });
});

app.patch('/cart/:userId/items/:productId', (req, res) => {
  if (!isValidUserId(req.params.userId)) return res.status(400).json({ error: 'userId inválido' });
  const productId = Number(req.params.productId);
  const quantity = req.body && req.body.quantity;
  if (!Number.isInteger(productId) || productId <= 0) return res.status(400).json({ error: 'productId inválido' });
  if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 999) {
    return res.status(400).json({ error: 'quantity debe ser un entero entre 1 y 999' });
  }

  const cart = getCart(req.params.userId);
  const item = cart.find(entry => entry.productId === productId);
  if (!item) return res.status(404).json({ error: 'Producto no encontrado en el carrito' });
  item.quantity = quantity;
  res.json({ items: cart, itemCount: cart.reduce((sum, entry) => sum + entry.quantity, 0) });
});

app.delete('/cart/:userId/items/:productId', (req, res) => {
  if (!isValidUserId(req.params.userId)) return res.status(400).json({ error: 'userId inválido' });
  const productId = Number(req.params.productId);
  const cart = getCart(req.params.userId);
  const index = cart.findIndex(item => item.productId === productId);
  if (index === -1) return res.status(404).json({ error: 'Producto no encontrado en el carrito' });
  cart.splice(index, 1);
  res.status(204).send();
});

app.delete('/cart/:userId', (req, res) => {
  if (!isValidUserId(req.params.userId)) return res.status(400).json({ error: 'userId inválido' });
  carts.delete(req.params.userId);
  res.status(204).send();
});

app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400) return res.status(400).json({ error: 'JSON inválido' });
  console.error(error);
  res.status(500).json({ error: 'Error interno del servicio de carrito' });
});

if (require.main === module) {
  const port = process.env.PORT || 3002;
  app.listen(port, () => console.log(`Cart service escuchando en puerto ${port}`));
}

module.exports = app;
