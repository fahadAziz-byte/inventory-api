const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('./app');

test('GET /metrics exposes prom-client default metrics', async t => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');

  const res = await fetch(`http://127.0.0.1:${server.address().port}/metrics`);
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /process_cpu_user_seconds_total/);
  assert.match(body, /nodejs_heap_size_total_bytes/);
});
