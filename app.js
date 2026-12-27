const express = require('express');
const client = require('prom-client');
const app = express();

client.collectDefaultMetrics();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(await client.register.metrics());
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};
  if (![quantity, sold].every(n => Number.isSafeInteger(n) && n >= 0)) {
    return res.status(400).json({ error: 'quantity and sold must be non-negative integers' });
  }
  if (sold > quantity) {
    return res.status(400).json({ error: 'sold cannot exceed quantity' });
  }
  res.json({ remaining: quantity - sold });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next(err);
});

if (require.main === module) {
  app.listen(3000, () => console.log('Inventory API listening on port 3000'));
}

module.exports = app;
