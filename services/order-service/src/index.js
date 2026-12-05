const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const orders = [];

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'orders' }));
app.get('/orders', (_req, res) => res.json(orders));
app.post('/orders', (req, res) => {
  const order = {
    id: orders.length + 1,
    status: 'pending',
    items: req.body.items || [],
    total: req.body.total || 0,
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  res.status(201).json(order);
});

app.listen(process.env.PORT || 3003, () => console.log('Order service activo'));
