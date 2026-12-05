const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Audífonos inalámbricos', price: 149900, category: 'Tecnología', image: '🎧' },
  { id: 2, name: 'Reloj inteligente', price: 229900, category: 'Tecnología', image: '⌚' },
  { id: 3, name: 'Mochila urbana', price: 99900, category: 'Accesorios', image: '🎒' },
  { id: 4, name: 'Teclado mecánico', price: 189900, category: 'Tecnología', image: '⌨️' }
];

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'catalog' }));
app.get('/products', (_req, res) => res.json(products));
app.get('/products/:id', (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(product);
});

app.listen(process.env.PORT || 3001, () => console.log('Catalog service activo'));
