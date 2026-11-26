function invariant(value, reason) { if (!value) throw new Error(reason); }

export const CMC_HISTORY_SOURCE = 'CoinMarketCap Pro · USD OHLCV';
const origin = 'https://pro-api.coinmarketcap.com';
const historical = '/v5/cryptocurrency/ohlcv/historical';
const derivatives = '/v5/exchange/derivatives/market-pairs/list/latest';
const usdId = '2781';
const usdtId = 825;
const widths = new Map([['1h', 3_600_000], ['4h', 14_400_000], ['1d', 86_400_000]]);
// Keep known IDs as a sanity check on the exchange listing, never as a fallback.
// Aster 1000* markets quote one lot of 1000 tokens, not a single token.
const known = new Map([
  ['BTCUSDT', [1, 1]], ['ETHUSDT', [1027, 1]], ['SOLUSDT', [5426, 1]], ['BNBUSDT', [1839, 1]],
  ['ADAUSDT', [2010, 1]], ['ARBUSDT', [11841, 1]], ['ASTERUSDT', [36341, 1]], ['AVAXUSDT', [5805, 1]],
  ['DOGEUSDT', [74, 1]], ['FETUSDT', [3773, 1]], ['LINKUSDT', [1975, 1]], ['LTCUSDT', [2, 1]],
  ['NEARUSDT', [6535, 1]], ['RENDERUSDT', [5690, 1]], ['SUIUSDT', [20947, 1]], ['XRPUSDT', [52, 1]],
  ['1000PEPEUSDT', [24478, 1000]], ['1000SHIBUSDT', [5994, 1000]],
]);
const maxBars = 600;
const positive = n => typeof n === 'number' && Number.isFinite(n) && n > 0 && n <= 1e13;

export class CmcHistoryError extends Error {
  constructor(reason, httpStatus, cmcCode) { super(reason); this.httpStatus = httpStatus; this.cmcCode = cmcCode; }
}

function requireProKey(apiKey) {
  invariant(typeof apiKey === 'string' && /^[A-Za-z0-9._-]{12,200}$/.test(apiKey), 'CMC_PRO_KEY_REQUIRED');
}

async function requestPro({ endpoint, params, apiKey, fetchImpl, purpose }) {
  const url = new URL(endpoint, origin);
  url.search = new URLSearchParams(params);
  let reply, body;
  try {
    reply = await fetchImpl(url, { method: 'GET', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(8_000),
      headers: { Accept: 'application/json', 'X-CMC_PRO_API_KEY': apiKey } });
    body = await reply.json();
  } catch { throw new CmcHistoryError('CMC_PRO_' + purpose + '_UNAVAILABLE', reply?.status); }
  const code = Number(body?.status?.error_code);
  if (!reply.ok || ![0, '0'].includes(body?.status?.error_code)) {
    const detail = reply.status === 429 ? 'RATE_LIMIT' : [401, 403].includes(reply.status) ? 'NOT_AUTHORIZED' : 'UNAVAILABLE';
    throw new CmcHistoryError('CMC_PRO_' + purpose + '_' + detail, reply.status, Number.isSafeInteger(code) ? code : undefined);
  }
  return body;
}

export function mapAsterCmcMarkets(asterMarkets, data) {
  invariant(asterMarkets instanceof Map && data?.exchange_slug === 'aster-pro' && Number(data.exchange_id) === 1452
    && Array.isArray(data.market_pairs) && data.market_pairs.length === Number(data.num_market_pairs)
    && data.market_pairs.length > 0 && data.market_pairs.length <= 1000, 'CMC_ASTER_CATALOG_INCOMPLETE');
  const pairs = new Map();
  for (const row of data.market_pairs) {
    if (row?.category !== 'perpetual' || typeof row.market_pair_symbol !== 'string') continue;
    const list = pairs.get(row.market_pair_symbol) ?? [];
    list.push(row);
    pairs.set(row.market_pair_symbol, list);
  }
  const markets = new Map(), excluded = [];
  for (const [symbol, market] of asterMarkets) {
    if (market.kind !== 'crypto') continue;
    const base = symbol.slice(0, -4);
    const list = pairs.get(base + '/USDT') ?? [];
    const row = list[0], asset = row?.market_pair_base, quote = row?.market_pair_quote;
    const pinned = known.get(symbol);
    const lot = pinned?.[1] ?? 1, expectedBase = lot === 1000 ? base.slice(4) : base;
    const id = Number(asset?.crypto_id);
    if (list.length !== 1 || asset?.exchange_symbol !== base || asset?.symbol !== expectedBase
      || asset?.currency_type !== 'cryptocurrency' || !Number.isSafeInteger(id) || id <= 0 || (pinned && pinned[0] !== id)
      || quote?.exchange_symbol !== 'USDT' || quote?.symbol !== 'USDT' || Number(quote?.crypto_id) !== usdtId
      || quote?.currency_type !== 'cryptocurrency') {
      excluded.push({ symbol, reason: !list.length ? 'not-listed-by-cmc' : list.length > 1 ? 'ambiguous-cmc-pair' : 'cmc-identity-unverified' });
      continue;
    }
    markets.set(symbol, Object.freeze({ cmcId: id, lot }));
  }
  return { markets, excluded };
}

/** @param {{ apiKey?: string, asterMarkets?: Map<string, { kind: string }>, fetchImpl?: typeof fetch }} [options] */
export async function readAsterCmcCatalog({ apiKey, asterMarkets, fetchImpl = globalThis.fetch } = {}) {
  requireProKey(apiKey);
  const data = await requestPro({ endpoint: derivatives, params: {
    exchange_slug: 'aster-pro', category: 'perpetual', matched_id: String(usdtId), limit: '1000',
  }, apiKey, fetchImpl, purpose: 'CATALOG' });
  const mapping = mapAsterCmcMarkets(asterMarkets, data.data);
  const credits = Number(data.status.credit_count);
  return { ...mapping, evidence: { endpoint: derivatives, exchangeSlug: 'aster-pro',
    ...(Number.isSafeInteger(credits) && credits >= 0 ? { credits } : {}) } };
}

/** @param {{ apiKey?: string, catalog?: ReturnType<typeof mapAsterCmcMarkets> & { evidence: { exchangeSlug: string, endpoint?: string, credits?: number } }, fetchImpl?: typeof fetch, clock?: () => number }} [options] */
export function createCmcReferenceHistory({ apiKey, catalog, fetchImpl = globalThis.fetch, clock = Date.now } = {}) {
  requireProKey(apiKey);
  invariant(catalog?.markets instanceof Map && catalog.evidence?.exchangeSlug === 'aster-pro', 'CMC_VERIFIED_ASTER_CATALOG_REQUIRED');
  const markets = new Map(catalog.markets);
  const calls = new Map();
  const permits = new Map();
  return Object.freeze({
    supports: symbol => markets.has(symbol),
    async readSeries({ symbol, interval, startMs, endMs }) {
      const market = markets.get(symbol), width = widths.get(interval);
      invariant(market && width && Number.isSafeInteger(startMs) && startMs > 0 && Number.isSafeInteger(endMs)
        && endMs <= clock(), 'CMC_INVALID_WINDOW_OR_MARKET');
      const start = Math.ceil(startMs / width) * width;
      const latest = Math.floor(endMs / width) * width - width;
      const count = (latest - start) / width + 1;
      invariant(Number.isSafeInteger(count) && count >= 51 && count <= maxBars, 'CMC_OHLCV_WINDOW_OUT_OF_BOUNDS');
      const { cmcId: id, lot } = market;
      const cacheKey = [symbol, id, interval, start, latest].join(':');
      if (!calls.has(cacheKey)) {
        invariant(calls.size < 24, 'CMC_REQUEST_BUDGET_EXCEEDED');
        calls.set(cacheKey, (async () => {
          const body = await requestPro({ endpoint: historical, params: { id: String(id), convert_id: usdId, interval,
            time_start: new Date(start).toISOString(), time_end: new Date(latest).toISOString() }, apiKey, fetchImpl, purpose: 'HISTORY' });
          if (Array.isArray(body.data) && body.data.length === count - 1 && body.data.every((row, i) =>
            Array.isArray(row) && Date.parse(row[6]) === start + i * width)) {
            throw new CmcHistoryError('CMC_LATEST_CANDLE_NOT_PUBLISHED');
          }
          invariant(Array.isArray(body.data) && body.data.length === count, 'CMC_CANDLE_COVERAGE_INCOMPLETE');
          const series = { symbol, sourceKey: 'cmc:ohlcv:v5:usd:' + id + ':' + lot + ':' + interval,
            ts: new Float64Array(count), open: new Float64Array(count), high: new Float64Array(count), low: new Float64Array(count),
            close: new Float64Array(count), volume: new Float64Array(count).fill(Number.NaN), quoteVolume: new Float64Array(count) };
          for (const [i, row] of body.data.entries()) {
            invariant(Array.isArray(row) && row.length === 10, 'CMC_INVALID_CANDLE');
            const [o, h, l, c, turn, , openTime, , , closeTime] = row;
            const open = Date.parse(openTime), close = Date.parse(closeTime);
            invariant(open === start + i * width && close >= open + width - 1 && close <= open + width && open + width <= endMs,
              'CMC_CANDLE_UNCLOSED_OR_GAP');
            invariant([o, h, l, c].every(positive) && h >= Math.max(o, c) && l <= Math.min(o, c)
              && typeof turn === 'number' && Number.isFinite(turn) && turn >= 0, 'CMC_INVALID_CANDLE');
            series.ts[i] = open; series.open[i] = o * lot; series.high[i] = h * lot;
            series.low[i] = l * lot; series.close[i] = c * lot; series.quoteVolume[i] = turn;
          }
          const credits = Number(body.status.credit_count);
          permits.set(cacheKey, { symbol, cmcId: id, bars: count, lastClosedAt: new Date(latest + width).toISOString(),
            ...(Number.isSafeInteger(credits) && credits >= 0 ? { credits } : {}) });
          return { series, coverage: { symbol, candles: count, start: new Date(start).toISOString(), end: new Date(latest).toISOString(), source: 'cache+download' } };
        })());
      }
      return calls.get(cacheKey);
    },
    evidence: () => ({ source: CMC_HISTORY_SOURCE, endpoint: historical, catalog: { ...catalog.evidence },
      markets: [...permits.values()].map(row => ({ ...row })).sort((a, b) => a.symbol.localeCompare(b.symbol)) }),
  });
}
