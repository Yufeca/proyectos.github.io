const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const carts = new Map();

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'cart' }));
app.get('/cart/:userId', (req, res) => res.json(carts.get(req.params.userId) || []));
app.put('/cart/:userId', (req, res) => {
  carts.set(req.params.userId, Array.isArray(req.body.items) ? req.body.items : []);
  res.json({ items: carts.get(req.params.userId) });
});
app.delete('/cart/:userId', (req, res) => {
  carts.delete(req.params.userId);
  res.status(204).send();
});

app.listen(process.env.PORT || 3002, () => console.log('Cart service activo'));
