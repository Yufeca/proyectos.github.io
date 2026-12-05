const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

const services = {
  catalog: process.env.CATALOG_URL || 'http://catalog-service:3001',
  cart: process.env.CART_URL || 'http://cart-service:3002',
  orders: process.env.ORDER_URL || 'http://order-service:3003',
  users: process.env.USER_URL || 'http://user-service:3004',
  payments: process.env.PAYMENT_URL || 'http://payment-service:3005'
};

app.get('/api/catalog', async (_req, res) => {
  try {
    const response = await fetch(`${services.catalog}/products`);
    res.status(response.status).json(await response.json());
  } catch (error) {
    res.status(502).json({ error: 'Catálogo no disponible' });
  }
});

app.get('/api/catalog/:id', async (req, res) => {
  try {
    const response = await fetch(`${services.catalog}/products/${req.params.id}`);
    res.status(response.status).json(await response.json());
  } catch (error) {
    res.status(502).json({ error: 'Catálogo no disponible' });
  }
});

app.use('/api/cart', (req, res) => proxyRequest(req, res, services.cart));
app.use('/api/orders', (req, res) => proxyRequest(req, res, services.orders));
app.use('/api/users', (req, res) => proxyRequest(req, res, services.users));
app.use('/api/payments', (req, res) => proxyRequest(req, res, services.payments));

async function proxyRequest(req, res, baseUrl) {
  try {
    const path = req.originalUrl.replace(/^\/api/, '');
    const options = { method: req.method, headers: { 'content-type': 'application/json' } };
    if (!['GET', 'HEAD'].includes(req.method)) options.body = JSON.stringify(req.body);
    const response = await fetch(`${baseUrl}${path}`, options);
    res.status(response.status).json(await response.json());
  } catch (error) {
    res.status(502).json({ error: 'Microservicio no disponible' });
  }
}

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API Gateway escuchando en puerto ${port}`));
