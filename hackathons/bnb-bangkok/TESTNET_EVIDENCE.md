# PREX × Aster · Testnet acceptance

Verified on 2026-11-26, about 06:02 UTC. This was a dedicated Aster testnet wallet and a perpetual-trading-only Agent. The official test faucet credited test assets; no real funds or previous wallet were used.

## Data and signal

- Aster listed 19 eligible USDT crypto perpetuals and two stock perpetuals (SNDK and SKHYNIX). The CMC Pro Aster derivatives catalog uniquely identified 19/19 crypto markets, including BULLA and CASHCAT. All 19 had 51 continuous 1h USD candles ending at 06:00 UTC.
- The PREX two-long/two-short example used 119 1h CMC candles per candidate, ending at 06:00 UTC, then used the original PREX factor ranking and target-to-order planner. CMC is a reference feed, not the execution venue.
- The crypto basket used a 180 test-USDT budget at 1×. Aster preflight used live testnet depth, actual instrument lot/tick sizes, configured leverage and available margin before submitting any leg.
- SNDK used an explicit stock target and Aster depth. The test did not treat a CMC RWA token or crypto spot quote as a stock history.

## Accepted orders

Every order below was a price-bounded IOC and was re-read by client order ID. The quantity and price were verified against Aster's trade API and the resulting signed position. All exits were reduce-only.

| Market | Opening side | Quantity | Open order / fill ID | Close order / fill ID |
| --- | --- | ---: | --- | --- |
| BULLAUSDT | Long | 1,073 | 6632784 / 414360 | 6633272 / 414369 |
| CASHCATUSDT | Long | 924 | 1604360 / 472511 | 1604459 / 472525 |
| ETHUSDT | Short | 0.024 | 2668724842 / 39697001 | 2668724954 / 39697008 |
| AVAXUSDT | Short | 6 | 415193077 / 6349467 | 415193133 / 6349483 |
| SNDKUSDT | Long | 0.27 | 1692492 / 182999 | 1692535 / 183008 |

A separate signed account read after the last exit found zero positions and zero pending orders. These are Aster testnet order and trade IDs, not BSC Testnet transaction hashes. This is an execution test, not a performance claim. Production and existing services were not changed.

## Adjacent-signal rotation replay

On 2026-11-26, PREX recomputed the same four-market, two-long/two-short strategy from two adjacent CMC 1h history windows, closing at 15:00 and 16:00 UTC on 25 November. Each window stopped at its own signal time. Those historical signals were replayed against live testnet books with a 180 test-USDT allocation cap and 1× leverage. The 12 testnet orders filled and reconciled: 4 opening orders, 2 reduce-only closes before reversing CASHCAT and ETH, 2 opens with their new directions, and 4 reduce-only exits. BULLA and AVAX quantities were unchanged during rotation. A separate signed read and exit-fill audit confirmed zero positions and zero pending orders.

This is an isolated one-shot execution test. It does not enable a web scheduler, continuous strategy trading, a mainnet release or real-fund use.

## Bounded 20-second scheduler acceptance

The same previously captured closed-bar signals were fed through a 20-second test clock. The order timer opened 4 legs, rotated only the 2 changed symbols with 4 orders, and skipped a duplicate bar with no order. A same-origin authenticated staging pause left all 4 positions in place for the next tick; a separate staging exit request produced 4 reduce-only fills. The dedicated Aster testnet run completed in 65.996 seconds, with 12 matched orders and a separately verified zero-position, zero-pending account. The one-shot runner exited and did not install a recurring service or change the strategy's 1h interval.
