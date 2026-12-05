const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'payments' }));
app.post('/payments', (req, res) => {
  res.status(201).json({ id: `PAY-${Date.now()}`, status: 'approved', amount: req.body.amount || 0 });
});

app.listen(process.env.PORT || 3005, () => console.log('Payment service activo'));
