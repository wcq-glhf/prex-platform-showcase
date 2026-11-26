import { readAsterCmcCatalog, createCmcReferenceHistory } from './coinmarketcap.mjs';
import { readBscUsdtReference } from './bsc-usdt-reference.mjs';

// Public read-only example. No wallet or account credentials are used.
const origin = 'https://fapi.asterdex-testnet.com';
const symbol = 'ETHUSDT';
async function get(path) {
  const res = await fetch(origin + path, { method: 'GET', redirect: 'error', signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw Error('Aster public API: HTTP ' + res.status);
  return res.json();
}
async function run() {
  const args = process.argv.slice(2);
  if (args.length && !(args.length === 1 && args[0] === '--cmc')) throw Error('Usage: node verify.mjs [--cmc]');
  const meta = await get('/fapi/v3/exchangeInfo');
  if (!meta.symbols?.some(m => m.symbol === symbol && m.status === 'TRADING' && m.contractType === 'PERPETUAL' && m.quoteAsset === 'USDT')) {
    throw Error('ETHUSDT not listed for trading on Aster Testnet.');
  }
  const book = await get('/fapi/v3/depth?symbol=ETHUSDT&limit=5');
  const bid = Number(book.bids?.[0]?.[0]), ask = Number(book.asks?.[0]?.[0]);
  if (!Number.isFinite(bid) || !Number.isFinite(ask) || bid <= 0 || ask < bid) throw Error('Invalid top of book.');
  const report = { venue: 'Aster Testnet', symbol, bid, ask, ordersSubmitted: 0 };
  if (args.length) {
    const apiKey = process.env.PREX_CMC_API_KEY;
    const catalog = await readAsterCmcCatalog({ apiKey, asterMarkets: new Map([[symbol, {kind:'crypto'}]]) });
    const feed = createCmcReferenceHistory({ apiKey, catalog });
    const hour = 3600000, endMs = Math.floor(Date.now() / hour) * hour;
    await feed.readSeries({symbol, interval: '1h', startMs: endMs - 60 * hour, endMs});
    report.candles = feed.evidence();
    report.bscUsdt = await readBscUsdtReference(apiKey);
  }
  console.log(JSON.stringify(report, null, 2));
}
run().catch(e => { console.error(e.message); process.exitCode = 1; });
