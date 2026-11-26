const identity = Object.freeze({
  chainId: 56,
  network: 'bsc-mainnet',
  asset: 'USDT',
  tokenAddress: '0x55d398326f99059ff775485246999027b3197955',
  source: 'coinmarketcap-pro',
  endpoint: '/v1/dex/token/price',
});

const FRESH_FOR_MS = 15 * 60_000;
const CACHE_MS = 90_000;
const FAILURE_CACHE_MS = 30_000;

/** @typedef {{ priceUsd: number, liquidityUsd: number, quotedAtMs: number }} Snapshot */
/** @typedef {typeof identity & ({ status: 'unavailable' } | { status: 'fresh' | 'stale', priceUsd: number, liquidityUsd: number, quotedAt: string })} BscUsdtReference */

/** @returns {Snapshot | null} */
function parseQuote(body, now) {
  const quote = body?.data;
  if (![0, '0'].includes(body?.status?.error_code) || quote?.pdex !== 'BSC'
    || typeof quote.a !== 'string' || quote.a.toLowerCase() !== identity.tokenAddress) return null;
  const { p: priceUsd, l: liquidityUsd, ts } = quote;
  const quotedAtMs = typeof ts === 'string' && /^\d{13}$/.test(ts) ? Number(ts) : ts;
  if (!Number.isFinite(priceUsd) || priceUsd <= 0 || !Number.isFinite(liquidityUsd) || liquidityUsd < 0
    || !Number.isSafeInteger(quotedAtMs) || quotedAtMs < Date.UTC(2020, 0, 1) || quotedAtMs > now + 60_000) return null;
  return { priceUsd, liquidityUsd, quotedAtMs };
}

/** Read-only market context. Keep this reader out of strategy calculation, account and order paths. */
export function createBscUsdtReferenceReader({ fetchImpl = globalThis.fetch, clock = Date.now } = {}) {
  /** @type {{ snapshot: Snapshot | null, until: number } | null} */
  let cached = null;
  /** @type {Promise<Snapshot | null> | null} */
  let pending = null;

  async function refresh(apiKey) {
    const url = new URL(identity.endpoint, 'https://pro-api.coinmarketcap.com');
    url.search = new URLSearchParams({ platform: 'bsc', address: identity.tokenAddress });
    let snapshot = null;
    try {
      const response = await fetchImpl(url, {
        method: 'GET', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(2500),
        headers: { Accept: 'application/json', 'X-CMC_PRO_API_KEY': apiKey },
      });
      if (response.ok) snapshot = parseQuote(await response.json(), clock());
    } catch { /* An optional BSC data outage must never fail the Aster preview. */ }
    cached = { snapshot, until: clock() + (snapshot ? CACHE_MS : FAILURE_CACHE_MS) };
    return snapshot;
  }

  /** @param {string} apiKey @returns {Promise<BscUsdtReference>} */
  return async function read(apiKey) {
    if (typeof apiKey !== 'string' || !/^[A-Za-z0-9._-]{12,200}$/.test(apiKey)) return { ...identity, status: 'unavailable' };
    if (!pending && (!cached || clock() >= cached.until)) pending = refresh(apiKey).finally(() => { pending = null; });
    const snapshot = pending ? await pending : cached?.snapshot;
    if (!snapshot) return { ...identity, status: 'unavailable' };
    return {
      ...identity,
      status: clock() - snapshot.quotedAtMs > FRESH_FOR_MS ? 'stale' : 'fresh',
      priceUsd: snapshot.priceUsd,
      liquidityUsd: snapshot.liquidityUsd,
      quotedAt: new Date(snapshot.quotedAtMs).toISOString(),
    };
  };
}

export const readBscUsdtReference = createBscUsdtReferenceReader();
