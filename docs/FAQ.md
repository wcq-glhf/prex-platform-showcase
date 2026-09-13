# PREX FAQ

## Is this the PREX source-code repository?

No. This repository is only a product showcase. It contains screenshots, product descriptions, feature notes, and roadmap information.

## Where can I try PREX?

Open [https://prex.best](https://prex.best).

## What is PREX?

PREX is an AI strategy creation and execution platform for everyday traders, built as an AI trading agent product across global markets. It helps users discover opportunities, turn ideas into testable strategies, evaluate results, publish or follow strategies, and manage user-controlled execution.

## What is the PREX AI Assistant?

The PREX AI Assistant is a persistent conversational workspace for ordinary questions, market-analysis requests, strategy ideas, and public-strategy discovery. It understands the request first, responds in place, and presents an explicit next step into the relevant PREX tool. It does not silently run a backtest, place a trade, or transfer funds.

## What markets does PREX currently support?

PREX currently includes prediction-market workflows, crypto contract and US stock contract trading surfaces, A-share and Hong Kong equity intelligence, exchange-traded strategy research and execution workflows, and on-chain token research through the Meme Scanner.

## Does PREX support US stock trading?

PREX supports US stock perpetual contracts where they are available on connected exchanges. These are derivative contracts, not spot stock ownership.

## Does PREX support A-share and Hong Kong stock analysis?

Yes. PREX provides a decision-support workspace for supported A-shares and Hong Kong stocks, including a scored core conclusion, trend and confidence, market and stock sentiment, technical indicators, conditional reference levels, risks, catalysts, filings, research context, and interactive 15min, 1h, and 1d candlesticks. It is an analysis surface rather than direct A-share or Hong Kong brokerage execution.

## What can users do in the contract trading workspace?

Users can view supported crypto and stock contract markets, inspect live prices and candlesticks, choose an exchange account, set leverage, place market or limit orders, close positions, view open orders, cancel active limit orders, review trade history, and optionally use PREX AI analysis to fill direction and risk parameters.

## Does PREX support backtesting?

Yes. PREX supports a conversation-first Strategy Studio, local chat and draft recovery, portfolio-engine compatibility checks, complete reference cases, natural-language strategy descriptions, AI-assisted drafting, factor-based backtesting, shareable read-only reports, and branded result posters. The showcase repository only describes the product surface and does not include the implementation.

## Can PREX send AI opportunities to Telegram?

Yes. An authenticated user can link `PREXSignalsBot` from Settings on desktop or mobile and receive qualified opportunities, selected institutional-flow alerts, and follow-up updates. PREX does not automatically place or close orders from these notifications, and users can send `/stop` to unsubscribe.

## Does PREX support live trading?

PREX supports user-configured Binance and OKX live strategy execution workflows. Users control their own exchange API credentials, and withdrawal permissions are not required.

## Can users copy or run public strategies?

Yes. The strategy library can show PREX strategies, external live strategies, stock-perp beta strategies, saved backtests, and public candidates. Users still configure their own exchange API credentials before enabling live execution or copy-trading.

## How are public strategies ranked?

PREX compares public strategies on a shared performance basis. The overall view considers return, drawdown, Sharpe, operating history, and execution samples rather than sorting only by headline return. Users can also inspect return, low-drawdown, and emerging views and filter by market or period. A strategy needs enough execution samples before it enters the formal ranking.

## Can users follow strategy authors?

Yes. Published strategies link to public author profiles that show the author's identity, followers, published strategies, and current strategy metrics. Signed-in users can follow or unfollow an author and review followed authors from Settings.

## What is the PREX Strategy MCP?

It is a public, non-trading research MCP for AI agents. Version 1.1.0 exposes nine bounded tools for guided intent, single-symbol crypto analysis, cross-market ranking, A-share/Hong Kong equity analysis, public-strategy and factor discovery, asynchronous backtests, result retrieval, and risk-checked Binance trade-plan preparation. Only `prex_create_backtest` creates temporary research state; no tool can place orders, transfer funds, withdraw assets, or replace PREX's existing exchange-API live execution.

## What is the Meme Scanner?

The Meme Scanner is a token discovery and risk-screening interface. It ranks small-cap tokens using trading activity, liquidity, turnover, momentum, social heat, holder structure, and risk-concentration signals.

## Does PREX work on mobile browsers?

Yes. PREX supports mobile web browsing, with responsive layout fixes for dense pages so content is less likely to be clipped or shown incompletely on phones.

## Does PREX custody user funds?

PREX is designed around user-controlled wallets and user-controlled exchange accounts. Product details may evolve, but the goal is to reduce trading friction without forcing users into a fully custodial flow.

## Is the liquidity map exact exchange liquidation data?

No. It is a trading research view for BTC and ETH that estimates price-level pressure across available market inputs. True-scale bars and cumulative upper/lower curves help compare zones, but the result is not guaranteed account-level liquidation data and should remain decision support.

## What does the analytics board track?

The owner-only analytics board tracks product traffic, DAU, page views, visitors, IP-hash counts, feature traffic for backtest/live strategy pages, and trading-volume statistics.

## Does this repository include trading strategies?

No implementation code is included here. Strategy ideas may be described at a high level, but source code and private trading logic are not part of this showcase repository.
