const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'users' }));
app.post('/users/register', (req, res) => res.status(201).json({ id: 'demo-user', name: req.body.name || 'Usuario' }));
app.post('/users/login', (req, res) => res.json({ token: 'demo-token', email: req.body.email }));

app.listen(process.env.PORT || 3004, () => console.log('User service activo'));
