# PREX | CoinMarketCap × Atlas Challenge

**Team:** PREX · **Contact:** Ward, [hello@prex.best](mailto:hello@prex.best) · [Live demo: PREX homepage](https://prex.best/) · [Setup](README.md)

**Problem.** A backtest gives a trader target weights, but it does not tell them whether they could place those trades at the venue's current prices and minimum sizes. PREX already supported conversational strategy design, backtesting and copy trading. Our BNB Bangkok addition connects that existing workflow to verifiable market data and an Aster testnet order plan.

| Source | What the integration uses it for |
| --- | --- |
| CMC Pro: `/v5/exchange/derivatives/market-pairs/list/latest` | Match Aster crypto perpetuals to CMC asset IDs before retrieving history. An ambiguous symbol is not a match. |
| CMC Pro: `/v5/cryptocurrency/ohlcv/historical` | Retrieve closed USD candles. PREX applies the strategy to these candles to determine long/short targets, not to an indicative quote or an unfinished candle. |
| CMC Pro: `/v1/dex/token/price` | Show price, pool liquidity and quote time for [USDT on BNB Smart Chain mainnet (chain 56)](https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955). This is BNB Chain data, **not** Aster margin, executable liquidity or a PREX-deployed contract. |
| Aster Testnet | PREX sizes orders against Aster depth and contract rules. With explicit authorization, Aster accepts orders and reports fills. No real funds are used. |

**Product demo.** From the [PREX homepage](https://prex.best/), open **Strategies → Backtest → Chat**. [Try the example prompt](README.md#try-it-as-a-judge), check the rules and run a historical backtest. This demonstrates the strategy workflow, not an Aster fill.

**CMC integration evidence.** In a separate verified preview using candles closed at **20:00 UTC on 26 November 2026**, PREX read 119 hourly candles per market across four markets and generated two long and two short targets with a 180 test-USDT budget. It submitted **zero** orders. The [read-only verification script and setup](README.md#reproduce-the-integration-nodejs-24-no-dependencies) let reviewers check the data integration separately. [Recorded execution evidence](TESTNET_EVIDENCE.md) documents actual Aster testnet fills from an authorized account, not from the preview or backtest. Aster fill IDs are not BSC transaction hashes.

**Next.** Give additional testers isolated execution accounts so they can compare projected orders with their own fills. Today, any signed-in user can preview; only a bound, authorized demo account can trade or enable rebalancing.

**Related feature:** [Living Brain strategy memory](LIVING_BRAIN.md) helps users resume research across chats. It is separate from the CMC data and Aster execution path above.
