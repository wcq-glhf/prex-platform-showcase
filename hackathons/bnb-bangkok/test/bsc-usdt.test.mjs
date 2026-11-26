import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createBscUsdtReferenceReader } from '../bsc-usdt-reference.mjs';

const key = 'fake-test-key-only';
const token = '0x55d398326f99059ff775485246999027b3197955';
const now = Date.UTC(2026, 10, 26, 12, 0);
const quote = { pdex: 'BSC', a: '0x55d398326f99059fF775485246999027B3197955', p: 0.9989, l: 130_000_000, ts: String(now - 60_000) };
const reply = (data = quote, code = '0', status = 200) => Response.json({ status: { error_code: code }, data }, { status });

test('requests one fixed BSC token using CMC Pro, and exposes only validated public fields', async () => {
  const read = createBscUsdtReferenceReader({ clock: () => now, fetchImpl: async (url, opts) => {
    assert.equal(url.origin, 'https://pro-api.coinmarketcap.com');
    assert.equal(url.pathname, '/v1/dex/token/price');
    assert.deepEqual([...url.searchParams], [['platform', 'bsc'], ['address', token]]);
    assert.equal(opts.method, 'GET');
    assert.equal(opts.redirect, 'error');
    assert.equal(opts.headers['X-CMC_PRO_API_KEY'], key);
    assert.ok(opts.signal instanceof AbortSignal);
    return reply({ ...quote, shouldNotEscape: 'irrelevant upstream attribute' });
  } });
  assert.deepEqual(await read(key), {
    chainId: 56, network: 'bsc-mainnet', asset: 'USDT', tokenAddress: token, source: 'coinmarketcap-pro', endpoint: '/v1/dex/token/price',
    status: 'fresh', priceUsd: 0.9989, liquidityUsd: 130_000_000, quotedAt: new Date(now - 60_000).toISOString(),
  });
});

test('rejects another chain or token, invalid data and upstream failures without adding a number', async () => {
  const failures = [
    () => reply({ ...quote, pdex: 'ETH' }),
    () => reply({ ...quote, a: '0x0000000000000000000000000000000000000000' }),
    () => reply({ ...quote, p: 0 }),
    () => reply({ ...quote, l: null }),
    () => reply({ ...quote, ts: String(now + 60_001) }),
    () => reply({ ...quote, ts: '1795694000' }),
    () => reply(quote, null),
    () => reply(quote, '429', 429),
    () => new Response('invalid JSON'),
    () => { throw Error('timeout'); },
  ];
  for (const fetchImpl of failures) {
    const read = createBscUsdtReferenceReader({ clock: () => now, fetchImpl });
    const result = await read(key);
    assert.equal(result.status, 'unavailable');
    assert.ok(!('liquidityUsd' in result) && !('priceUsd' in result) && !('quotedAt' in result));
  }
});

test('deduplicates and caches quotes, labels old data and backs off on failure', async () => {
  let calls = 0;
  let clock = now;
  const read = createBscUsdtReferenceReader({ clock: () => clock, fetchImpl: async () => {
    calls++;
    return calls < 3 ? reply() : reply(null, 429, 429);
  } });
  assert.equal((await read('')).status, 'unavailable');
  assert.equal(calls, 0);
  const [first, second] = await Promise.all([read(key), read(key)]);
  assert.deepEqual(first, second);
  assert.equal((await read(key)).status, 'fresh');
  assert.equal(calls, 1);
  clock += 16 * 60_000;
  assert.equal((await read(key)).status, 'stale');
  assert.equal(calls, 2);
  clock += 90_000;
  assert.equal((await read(key)).status, 'unavailable');
  clock += 1_000;
  assert.equal((await read(key)).status, 'unavailable');
  assert.equal(calls, 3);
});
