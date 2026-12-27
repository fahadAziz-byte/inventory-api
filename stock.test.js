const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('./app');

async function postStock(t, body) {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  return fetch(`http://127.0.0.1:${server.address().port}/stock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

test('subtracts sold units from quantity', async t => {
  const res = await postStock(t, { quantity: 10, sold: 3 });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { remaining: 8 });
});

test('rejects sales exceeding available stock', async t => {
  const res = await postStock(t, { quantity: 3, sold: 4 });
  assert.equal(res.status, 400);
});
