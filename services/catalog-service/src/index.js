const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));

// Demo-only in-memory storage. Data is reset whenever the process restarts.
const products = [
  { id: 1, name: 'Audífonos inalámbricos', description: 'Audífonos inalámbricos con batería de larga duración.', price: 149900, category: 'Tecnología', stock: 12, image: '🎧', active: true },
  { id: 2, name: 'Reloj inteligente', description: 'Reloj deportivo con notificaciones y monitoreo de actividad.', price: 229900, category: 'Tecnología', stock: 8, image: '⌚', active: true },
  { id: 3, name: 'Mochila urbana', description: 'Mochila resistente con compartimento para portátil.', price: 99900, category: 'Accesorios', stock: 20, image: '🎒', active: true },
  { id: 4, name: 'Teclado mecánico', description: 'Teclado compacto con switches mecánicos RGB.', price: 189900, category: 'Tecnología', stock: 5, image: '⌨️', active: true }
];
let nextId = Math.max(...products.map(product => product.id)) + 1;

const isNonEmptyString = (value, minLength = 1) =>
  typeof value === 'string' && value.trim().length >= minLength;

function validateProduct(input) {
  const errors = [];
  if (!isNonEmptyString(input.name, 2)) errors.push('name debe tener al menos 2 caracteres');
  if (!isNonEmptyString(input.description, 5)) errors.push('description debe tener al menos 5 caracteres');
  if (typeof input.price !== 'number' || !Number.isFinite(input.price) || input.price < 0) {
    errors.push('price debe ser un número mayor o igual a cero');
  }
  if (!isNonEmptyString(input.category, 2)) errors.push('category debe tener al menos 2 caracteres');
  if (!Number.isInteger(input.stock) || input.stock < 0) errors.push('stock debe ser un entero mayor o igual a cero');
  if (input.image !== undefined && typeof input.image !== 'string') errors.push('image debe ser texto');
  return errors;
}

function parsePositiveInteger(value, defaultValue) {
  if (value === undefined) return defaultValue;
  if (!/^\d+$/.test(String(value))) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'catalog', timestamp: new Date().toISOString() });
});

// GET /products?search=teclado&category=Tecnología&page=1&limit=10
app.get('/products', (req, res) => {
  const page = parsePositiveInteger(req.query.page, 1);
  const requestedLimit = parsePositiveInteger(req.query.limit, 10);
  if (page === null || requestedLimit === null) {
    return res.status(400).json({ error: 'page y limit deben ser enteros positivos' });
  }
  if (requestedLimit > 100) return res.status(400).json({ error: 'limit no puede ser mayor que 100' });
  if (req.query.search !== undefined && typeof req.query.search !== 'string') {
    return res.status(400).json({ error: 'search debe ser un único texto' });
  }
  if (req.query.category !== undefined && typeof req.query.category !== 'string') {
    return res.status(400).json({ error: 'category debe ser un único texto' });
  }

  const search = (req.query.search || '').trim().toLocaleLowerCase('es');
  const category = (req.query.category || '').trim().toLocaleLowerCase('es');
  let filtered = products.filter(product => product.active);

  if (search) {
    filtered = filtered.filter(product =>
      `${product.name} ${product.description}`.toLocaleLowerCase('es').includes(search)
    );
  }
  if (category) {
    filtered = filtered.filter(product => product.category.toLocaleLowerCase('es') === category);
  }

  const total = filtered.length;
  const offset = (page - 1) * requestedLimit;
  res.json({
    items: filtered.slice(offset, offset + requestedLimit),
    pagination: {
      page,
      limit: requestedLimit,
      total,
      totalPages: Math.ceil(total / requestedLimit)
    }
  });
});

app.get('/products/:id', (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'El identificador debe ser numérico' });
  const product = products.find(item => item.id === Number(req.params.id) && item.active);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(product);
});

app.post('/products', (req, res) => {
  const errors = validateProduct(req.body || {});
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });

  const product = {
    id: nextId++,
    name: req.body.name.trim(),
    description: req.body.description.trim(),
    price: req.body.price,
    category: req.body.category.trim(),
    stock: req.body.stock,
    image: typeof req.body.image === 'string' && req.body.image.trim() ? req.body.image.trim() : '📦',
    active: true
  };
  products.push(product);
  res.status(201).json(product);
});

app.put('/products/:id', (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'El identificador debe ser numérico' });
  const product = products.find(item => item.id === Number(req.params.id) && item.active);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON' });
  }

  const allowedFields = ['name', 'description', 'price', 'category', 'stock', 'image'];
  const unknownFields = Object.keys(req.body).filter(field => !allowedFields.includes(field));
  if (unknownFields.length) {
    return res.status(400).json({ error: 'Campos no permitidos', details: unknownFields });
  }
  const candidate = { ...product, ...req.body };
  const errors = validateProduct(candidate);
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      product[field] = typeof candidate[field] === 'string' ? candidate[field].trim() : candidate[field];
    }
  }
  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'El identificador debe ser numérico' });
  const product = products.find(item => item.id === Number(req.params.id) && item.active);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  product.active = false;
  res.status(204).send();
});

app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'JSON inválido' });
  }
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'El cuerpo supera el límite permitido' });
  console.error(error);
  res.status(500).json({ error: 'Error interno del servicio de catálogo' });
});

if (require.main === module) {
  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`Catalog service escuchando en puerto ${port}`));
}

module.exports = app;
