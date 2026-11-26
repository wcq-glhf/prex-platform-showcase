# PREX at BNB Bangkok: from a trading idea to a backtest

[Demo: PREX homepage](https://prex.best/) · [Open the backtest chat](https://prex.best/strategies?view=backtest#backtest)

## Try it as a judge

1. From the homepage, open **Strategies → Backtest → Chat** (策略 → 策略回测 → 对话构建). Sign in if prompted. No exchange account, wallet connection or deposit is needed.
2. Paste this idea: **“Backtest BTCUSDT, ETHUSDT and BNBUSDT on Binance USDT perpetuals. Use closed 1h candles. Every 24 bars, rank the three by their past 24-bar return. Hold only the strongest, long at 1×. Use the last 90 days.”**
3. Check that the proposed rules show three candidates, one long position and daily rebalancing. Set the dates or simulation costs if asked, then run the **historical backtest**. Inspect the equity curve and maximum drawdown. That completes the demo; no order is sent.
4. Optional: choose **Remember** to save the daily version. In a **New chat**, ask “Use my last strategy, but rebalance weekly.” Check that only the rebalance interval changes (24 → 168 hourly bars). [How recall works on a new account and on a Living Brain–enabled account](LIVING_BRAIN.md).

**中文示例：**「用币安 USDT 永续的 BTC、ETH、BNB 回测最近 90 天。用已收盘的 1 小时 K 线，每 24 根按过去 24 根涨幅排名，只做多第一名，1 倍杠杆。」核对规则后运行回测，看收益曲线和最大回撤即可。

## What was built

**Before the hackathon:** PREX already let traders describe a strategy in chat, backtest it, publish or follow it, and monitor positions and fills. It already supported trading workflows for Binance, OKX and Hyperliquid. Those features explain where the demo fits; they are not new submissions.

**What we added:** The existing PREX strategy workspace can now turn CoinMarketCap Pro data into order plans for Aster Testnet. Users can inspect what the strategy would trade before any order is sent. A separately authorized demo account can execute manual orders or enable automatic rebalancing using test USDT.

| Who does what? | In this demo |
| --- | --- |
| Living Brain — memory | Helps an authorized user find a strategy they saved in a previous chat, using its summary and research note. PREX restores the exact version. Memory does not select trades. |
| CoinMarketCap Pro — data | Identifies crypto assets and supplies closed USD candles. It also supplies a separate BNB Smart Chain USDT price and pool-liquidity reference. It does not choose trades. |
| PREX — decisions and sizing | Applies the selected strategy, calculates direction and target weights, then sizes orders against Aster's book and contract rules. A preview assumes a flat account; the authorized strategy runner uses its actual positions. |
| Aster Testnet — execution | Provides the executable order book, receives authorized orders and reports fills. The trading account uses test USDT, not BSC mainnet funds. |

The chat example above uses the selected Binance market's historical data. It is not evidence of a CMC call or an Aster fill. For the separate BNB integration, see the [one-page CMC brief](INTEGRATION.md) and [recorded Aster testnet fills](TESTNET_EVIDENCE.md). Neither requires using a trading account to review.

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
