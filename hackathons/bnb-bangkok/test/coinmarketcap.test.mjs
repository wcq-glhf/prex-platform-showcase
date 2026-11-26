import assert from 'node:assert/strict';
import test from 'node:test';
import { createCmcReferenceHistory, mapAsterCmcMarkets, readAsterCmcCatalog,
  CMC_HISTORY_SOURCE } from '../coinmarketcap.mjs';

const width = 3_600_000;
const closedAt = Date.parse('2026-11-26T05:00:00Z');
const endMs = closedAt + 20_000;
const startMs = closedAt - 60 * width;
const query = { symbol: '1000PEPEUSDT', interval: '1h', startMs, endMs };
const apiKey = 'not-a-real-cmc-token';
const asset = (exchange_symbol, symbol, crypto_id) => ({ exchange_symbol, symbol, crypto_id, currency_type: 'cryptocurrency' });
const pair = (base, symbol, cmcId, quote = asset('USDT', 'USDT', 825)) => ({ category: 'perpetual', market_pair_symbol: base + '/USDT',
  market_pair_base: asset(base, symbol, cmcId), market_pair_quote: quote });
const pairs = (...market_pairs) => ({ exchange_id: 1452, exchange_slug: 'aster-pro', num_market_pairs: market_pairs.length, market_pairs });
const aster = (...symbols) => new Map(symbols.map(symbol => [symbol, { kind: symbol === 'SNDKUSDT' ? 'stock' : 'crypto' }]));
const catalog = { ...mapAsterCmcMarkets(aster(query.symbol), pairs(pair('1000PEPE', 'PEPE', 24478))),
  evidence: { exchangeSlug: 'aster-pro', credits: 1 } };
const currency = () => ({ status: { error_code: '0', credit_count: 1 }, data: Array.from({ length: 60 }, (_, i) => {
  const start = startMs + i * width;
  const time = new Date(start).toISOString();
  return [0.00001, 0.000012, 0.000009, 0.000011, 12345, 90000, time, time, time, new Date(start + width - 1).toISOString()];
}) });

test('loads the exact CMC venue list, including new coins without fuzzy-matching names or stock contracts', async () => {
  const data = pairs(pair('BTC', 'BTC', 1), pair('BULLA', 'BULLA', 36769), pair('SNDK', 'SNDK', 40901),
    pair('CASHCAT', 'CASHCAT', 40809), pair('1000PEPE', 'PEPE', 24478), pair('1000NEW', 'NEW', 99));
  const result = await readAsterCmcCatalog({ apiKey,
    asterMarkets: aster('BTCUSDT', 'BULLAUSDT', 'CASHCATUSDT', 'SNDKUSDT', query.symbol, '1000NEWUSDT'),
    fetchImpl: async (url, opts) => {
      assert.equal(url.pathname, '/v5/exchange/derivatives/market-pairs/list/latest');
      assert.deepEqual(Object.fromEntries(url.searchParams), { exchange_slug: 'aster-pro', category: 'perpetual', matched_id: '825', limit: '1000' });
      assert.equal(opts.headers['X-CMC_PRO_API_KEY'], apiKey);
      return Response.json({ status: { error_code: 0, credit_count: 3 }, data });
    } });
  assert.deepEqual([...result.markets], [['BTCUSDT', { cmcId: 1, lot: 1 }], ['BULLAUSDT', { cmcId: 36769, lot: 1 }],
    ['CASHCATUSDT', { cmcId: 40809, lot: 1 }], [query.symbol, { cmcId: 24478, lot: 1000 }]]);
  assert.deepEqual(result.excluded, [{ symbol: '1000NEWUSDT', reason: 'cmc-identity-unverified' }]);
});

test('rejects incomplete catalogs and excludes duplicate, remapped and wrongly quoted contracts', () => {
  const data = pairs(pair('BTC', 'BTC', 9), pair('ETH', 'ETH', 1027), pair('ETH', 'ETH', 999),
    pair('LINK', 'LINK', 1975, asset('USD', 'USD', 2781)));
  assert.throws(() => mapAsterCmcMarkets(aster('BTCUSDT'), { ...data, exchange_slug: 'another-venue' }), /CATALOG_INCOMPLETE/);
  assert.throws(() => mapAsterCmcMarkets(aster('BTCUSDT'), { ...data, num_market_pairs: 1001 }), /CATALOG_INCOMPLETE/);
  const result = mapAsterCmcMarkets(aster('BTCUSDT', 'ETHUSDT', 'LINKUSDT', 'BEAMXUSDT'), data);
  assert.equal(result.markets.size, 0);
  assert.deepEqual(result.excluded.map(row => row.reason), ['cmc-identity-unverified', 'ambiguous-cmc-pair',
    'cmc-identity-unverified', 'not-listed-by-cmc']);
});

test('requests Pro v5 closed USD candles by stable asset ID and preserves the contract multiplier', async () => {
  let requests = 0;
  const feed = createCmcReferenceHistory({ apiKey, catalog, clock: () => endMs, fetchImpl: async (url, options) => {
    requests++;
    assert.equal(url.origin, 'https://pro-api.coinmarketcap.com');
    assert.equal(url.pathname, '/v5/cryptocurrency/ohlcv/historical');
    assert.equal(url.searchParams.get('id'), '24478');
    assert.equal(url.searchParams.get('convert_id'), '2781');
    assert.equal(url.searchParams.get('time_end'), new Date(closedAt - width).toISOString());
    assert.equal(url.searchParams.get('symbol'), null);
    assert.equal(options.headers['X-CMC_PRO_API_KEY'], apiKey);
    assert.equal(options.redirect, 'error');
    return Response.json(currency());
  } });
  const [a, b] = await Promise.all([feed.readSeries(query), feed.readSeries(query)]);
  assert.equal(requests, 1);
  assert.equal(a, b);
  assert.equal(a.series.ts.at(-1), closedAt - width);
  assert.equal(a.series.close[0], 0.000011 * 1000);
  assert.equal(a.series.quoteVolume[0], 12345);
  assert(Number.isNaN(a.series.volume[0]));
  assert.deepEqual(feed.evidence(), { source: CMC_HISTORY_SOURCE, endpoint: '/v5/cryptocurrency/ohlcv/historical',
    catalog: catalog.evidence,
    markets: [{ symbol: '1000PEPEUSDT', cmcId: 24478, bars: 60, lastClosedAt: new Date(closedAt).toISOString(), credits: 1 }] });
  assert(!feed.supports('SNDKUSDT'));
  assert(!feed.supports('CASHCATUSDT'));
});

test('missing or misaligned/unclosed periods and bad candle values are not filled with another source', async () => {
  for (const [mutate, reason] of [
    [p => p.data.pop(), /LATEST_CANDLE_NOT_PUBLISHED/],
    [p => p.data.splice(20, 1), /COVERAGE_INCOMPLETE/],
    [p => { p.data[1] = p.data[0]; }, /UNCLOSED_OR_GAP/],
    [p => { p.data.at(-1)[9] = new Date(closedAt + width).toISOString(); }, /UNCLOSED_OR_GAP/],
    [p => { p.data[0][4] = null; }, /INVALID_CANDLE/],
  ]) {
    const payload = currency(); mutate(payload);
    let requests = 0;
    const feed = createCmcReferenceHistory({ apiKey, catalog, clock: () => endMs, fetchImpl: async () => { requests++; return Response.json(payload); } });
    await assert.rejects(feed.readSeries(query), reason);
    assert.equal(requests, 1);
    assert.equal(feed.evidence().markets.length, 0);
  }
});

test('missing entitlement or quota fails closed and surfaces only safe error codes', async () => {
  assert.throws(() => createCmcReferenceHistory(), /PRO_KEY_REQUIRED/);
  assert.throws(() => createCmcReferenceHistory({ apiKey }), /VERIFIED_ASTER_CATALOG_REQUIRED/);
  for (const [http, reason] of [[403, 'CMC_PRO_HISTORY_NOT_AUTHORIZED'], [429, 'CMC_PRO_HISTORY_RATE_LIMIT']]) {
    let requests = 0;
    const feed = createCmcReferenceHistory({ apiKey, catalog, clock: () => endMs, fetchImpl: async () => {
      requests++; return Response.json({ status: { error_code: 1006, error_message: apiKey } }, { status: http });
    } });
    await assert.rejects(feed.readSeries(query), e => e.message === reason && e.httpStatus === http && e.cmcCode === 1006);
    assert.equal(requests, 1);
  }
});
