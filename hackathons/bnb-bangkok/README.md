# PREX at BNB Bangkok: from market data to a test order

[Live demo: PREX homepage](https://prex.best/) · [Living Brain walkthrough](LIVING_BRAIN.md) · [One-page CMC integration brief](INTEGRATION.md) · [Historical testnet fills](TESTNET_EVIDENCE.md)

**Before the hackathon:** PREX already let traders describe a strategy in chat, backtest it, publish or follow it, and monitor positions and fills. It already supported trading workflows for Binance, OKX and Hyperliquid. Those features explain where the demo fits; they are not new submissions.

**What we added:** The existing PREX strategy workspace can now turn CoinMarketCap Pro data into order plans for Aster Testnet. Users can inspect what the strategy would trade before any order is sent. A separately authorized demo account can execute manual orders or enable automatic rebalancing using test USDT.

| Who does what? | In this demo |
| --- | --- |
| Living Brain — memory | Helps an authorized user find a strategy they saved in a previous chat, using its summary and research note. PREX restores the exact version. Memory does not select trades. |
| CoinMarketCap Pro — data | Identifies crypto assets and supplies closed USD candles. It also supplies a separate BNB Smart Chain USDT price and pool-liquidity reference. It does not choose trades. |
| PREX — decisions and sizing | Applies the selected strategy, calculates direction and target weights, then sizes orders against Aster's book and contract rules. A preview assumes a flat account; the authorized strategy runner uses its actual positions. |
| Aster Testnet — execution | Provides the executable order book, receives authorized orders and reports fills. The trading account uses test USDT, not BSC mainnet funds. |

## Start from the homepage

- **Resume strategy research:** Open **Strategies → Backtest → Chat**. Save an executable draft with **Remember**, then start a **New chat** and ask: “Use my last strategy, change rebalance to weekly.” [See the two-session walkthrough](LIVING_BRAIN.md), including what a new account can try and how to identify a Living Brain match.
- **Preview a trade plan:** Open **Strategies → Live Management** and follow the steps below. No saved memory is required for this demo.

## Try the CMC and Aster preview as a new user

1. Sign in at [PREX Strategies](https://prex.best/strategies?view=live#live), open **Create Live Setup** (创建实盘) and select **BNB · Aster**.
2. Enter **180** as the test allocation and click **Try a long/short basket** (试算多空组合). It is a sizing input, not a deposit. No exchange account, funds or wallet signature are needed to preview.
3. Inspect **PREX target weights**, the estimated quantities and the notice that no orders were sent. Expand **Verify CMC data source** (核对 CMC 数据来源) for the endpoint and per-market candle counts. The BNB Chain panel identifies the mainnet USDT reference separately. Results can change when a new candle closes.
4. To see the order ticket, open [PREX Markets](https://prex.best/markets?venue=aster-testnet&view=crypto&symbol=ETHUSDT#crypto). The manual ticket uses the **Aster** book, not a CMC candle, for its reference price.

**Access boundary:** A new account can preview but cannot submit orders or start a scheduled strategy. Only a linked demo account with active trading authorization can do either. A preview is not a fill. The optional SNDK example uses a fixed target and Aster depth; it is not a CMC-powered stock signal.

## Reproduce the integration (Node.js 24, no dependencies)

From the repository root:

```sh
cd hackathons/bnb-bangkok
node --test test/*.test.mjs
node verify.mjs
```

The tests use fixtures. The second command reads the live public Aster Testnet ETHUSDT contract and top of book. For a live CMC verification, set your own server-side `PREX_CMC_API_KEY` with access to the listed endpoints and run `node verify.mjs --cmc`. This checks the CMC asset mapping, the latest 60 closed hourly candles for ETH and the separate BSC USDT reference. A plan restriction or rate limit will return an error, not a fabricated result. No command in this folder can sign, submit or withdraw.

[CMC mapping and candle reader](coinmarketcap.mjs) · [BNB Chain USDT reader](bsc-usdt-reference.mjs) · [Public venue check](verify.mjs) · [Recorded Aster fills](TESTNET_EVIDENCE.md)

This public example contains data adapters, not the private strategy engine. The hosted preview shows the strategy calculation and resulting order plan. Dates and fill IDs in the evidence are historical, not a live account balance or BSC transaction hashes.

Team: **PREX** · Contact: **Ward**, [hello@prex.best](mailto:hello@prex.best)
