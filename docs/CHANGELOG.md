# PREX Product Updates

This changelog summarizes public product progress. It does not include source code, credentials, private infrastructure, or proprietary strategy logic.

## 2026-09-14

- Expanded PREX Strategy MCP from the original four-tool competition workflow to nine bounded research tools, adding guided intent, asynchronous backtest creation and result retrieval, equity analysis, and factor discovery.
- Published a redesigned developer API page with Codex setup, JSON-RPC examples, REST endpoints, the complete MCP catalog, and explicit research-versus-execution boundaries.
- Rebuilt Strategy Rankings as a compact comparison table with overall, return, low-drawdown, and emerging modes instead of oversized podium cards.
- Added market and period filters, compact equity curves, consistent execution counts, and a shared score that balances return, drawdown, Sharpe, operating history, and sample size.
- Redesigned the liquidation-pressure map around true-scale price-level bars and cumulative upper/lower pressure curves, with BTC/ETH, range, zoom, drag, and reset controls.
- Simplified the liquidation research layout by removing repeated pressure cards and keeping the most relevant summaries next to the chart.
- Improved Telegram account linking on mobile with same-session return handling, focus-based status refresh, and clearer connection feedback.

## 2026-09-12

- Added conversational responses to the PREX AI Assistant so greetings, identity questions, ordinary chat, and unclear input no longer jump directly into a strategy workflow.
- Added intent-aware next steps for market analysis, strategy backtesting, and public-strategy discovery while keeping execution and backtesting behind explicit user actions.
- Added concise visible processing states without exposing or fabricating private model reasoning.
- Extended selected institutional and BlackRock on-chain notifications to all currently linked Telegram recipients.

## 2026-09-11

- Replaced the one-time onboarding-only experience with a persistent PREX AI Assistant workspace.
- Added separate Market analysis, Strategy backtest, and Find a strategy tasks, plus a New task action and session-level conversation continuity.
- Kept account connection optional for analysis and research; live parameters still require user confirmation in the original execution workflow.

## 2026-09-09

- Added public strategy-author profiles with author identity, follower count, published-strategy history, current metrics, and follow/unfollow controls.
- Assigned PREX official public strategies to a dedicated system author without changing private strategy ownership or execution permissions.
- Added a read-only PREX Strategy MCP for single-symbol market context, cross-sectional ranking, public-strategy discovery, and risk-checked Binance trade-plan preparation.
- Connected PREX research tools with Binance Agent OS market data through a dual-MCP hackathon workflow while keeping existing API-based live strategy execution independent.
- Added public-result sanitization so MCP responses and public strategy surfaces do not expose private factor definitions or invalid numeric metrics.

## 2026-08-20

- Added an explicit publish action for saved backtests so users can make a strategy discoverable without exposing its private factor definitions.
- Added a dedicated My Backtests workspace with result review, publication, deletion, and live-deployment entry points.
- Unified published backtests and live strategies in the Strategy Marketplace instead of separating them into disconnected catalogs.
- Joined historical backtest equity and post-publication tracking into one continuous chart with a visible publication boundary and zoomable time range.
- Standardized strategy cards and detail pages around cumulative return, annualized return, maximum drawdown, Sharpe ratio, rebalance activity, and minimum viable capital.
- Simplified live-strategy creation and trading-account connection checks while preserving inherited strategy rules and exchange safeguards.
- Improved profile-avatar refresh behavior so the global navigation reads the latest saved account profile rather than a stale login token.

## 2026-08-17

- Added a single-symbol CTA time-series backtest mode alongside the existing multi-asset cross-sectional portfolio engine.
- Added a categorized time-series factor catalog spanning momentum, trend, breakout/channel, mean reversion, volatility, volume/flow, and composite signals.
- Added multi-factor time-series combinations with equal default weights and a user-defined calculation window for every selected factor.
- Added a factor picker to the conversation composer. It generates an editable prompt with exact factor IDs and parameters, but never sends the message automatically.
- Added Python-backed factor execution while keeping native and Python factors interoperable in the same strategy.
- Added look-ahead source screening and prefix-causality tests; factors that may reference future data remain cataloged but unavailable for backtests.
- Published 80 catalog entries in the current release: 66 executable factors and 14 safety-blocked entries.

## 2026-08-12

- Refined the Strategy Studio professional form with clearer factor categories, compact long/short tabs, equal default influence for newly selected indicators, and plain-language lookback controls.
- Preserved previously confirmed leverage and drawdown settings when users make follow-up changes such as a new rebalance cadence.
- Improved strategy-workspace navigation so direct Backtest and Library URLs take precedence over stale tab hashes.
- Added editable profile avatars and non-sequential public PREX UIDs for account identity and result sharing.
- Improved backtest poster branding and added platform-aware publishing actions: X composer support, official Xiaohongshu/Douyin creator entry points, caption copying, and platform-sized downloads.
- Normalized public case names such as Long/Short Strength Strategy and AI Semiconductor Trend Strategy.

## 2026-08-10

- Redesigned Strategy Studio around a blank, conversation-first workflow instead of a prefilled strategy.
- Added local conversation history and draft recovery so users can resume after an interrupted or failed strategy run.
- Added portfolio-engine compatibility checks, structured rule extraction, and focused follow-up questions for missing parameters.
- Added complete reference and popular cases, including an all-market-neutral strategy snapshot and a cross-sectional long/short strength rotation example.
- Added shareable read-only backtest links that keep private factors, parameters, and weights hidden.
- Added branded backtest result posters for X, Xiaohongshu, and Douyin with trader profile, return, maximum drawdown, and equity curve.
- Fixed strategy-navigation dropdown state so switching tabs closes the previous menu consistently.
- Added a new public Showcase screenshot for the conversation-first Strategy Studio.

## 2026-08-05

- Added a dedicated A-share and Hong Kong equity intelligence workspace.
- Added a prominent PREX AI core view with score, confidence, trend, a plain-language conclusion, and a conditional reference trade plan.
- Added separate A-share and Hong Kong selectors, searchable symbols, and progressive market-list loading without a full-page refresh.
- Added market breadth, active-stock sentiment, technical indicators, support/resistance, risk alerts, catalysts, execution checklist, announcements, filings, and public research context.
- Added interactive 15min, 1h, and 1d equity candlesticks with drag, wheel zoom, crosshairs, moving averages, volume, price/time axes, and point-level hover details for OHLC, change, range, volume, and turnover.
- Refined crypto and US stock contract terminals with denser full-width layouts, integrated symbol selection, improved account panels, and a broader chart-tool surface.
- Improved live-strategy minimum-allocation messaging so users see one practical recommendation based on the smaller viable capital reference.
- Continued Telegram signal iteration with V12 market scanning and institutional-flow context, while keeping execution under user control.
- Added a new public Showcase screenshot for the China and Hong Kong equity workspace and its candle-hover interaction.

## 2026-08-02

- Upgraded in-product backtest reports with synchronized account-equity and peak-drawdown panels.
- Added explicit left/right value axes, time labels, grid lines, responsive horizontal access, and hover details for timestamp, equity, cumulative return, and drawdown.
- Upgraded live leaderboard strategy detail pages with exchange-account equity snapshots, drawdown history, live period, current equity, period return, and maximum drawdown.
- Added bilingual hosted API report pages with interactive equity/drawdown charts, positions, and rebalance records.
- Added new public showcase screenshots for professional backtest analytics and live strategy performance.

## 2026-07-29

- Added a dedicated three-step product guide covering opportunity discovery, AI analysis and validation, and user-controlled execution.
- Added a first-login launcher that routes users into PREX AI analysis, natural-language backtesting, or the live strategy marketplace.
- Marked AI analysis and natural-language backtesting as the two recommended onboarding paths.
- Renamed the strategy exploration area to Strategy Marketplace and clarified the navigation labels for Backtest and Live Management.
- Updated the home-page View Markets action to open the US stock perpetual workspace.
- Added authenticated Telegram Bot binding through `PREXSignalsBot`.
- Added qualified AI opportunity notifications, test messages, status refresh, `/stop` unsubscribe, and follow-up updates for invalidated or reversed setups.
- Reduced the guest natural-language backtest allowance from five runs to two before login is required.
- Refreshed the public showcase screenshots for Home, Guided Onboarding, Product Workflow, Telegram AI Alerts, and Strategy Marketplace.

## 2026-07-21

- Updated the US stock perpetuals product screenshot to show the full candlestick, order-entry, and PREX AI workspace.
- Added the multi-LLM strategy-generation interface, showing OpenAI, Anthropic, DeepSeek, MiniMax, and Gemini provider selection.
- Refreshed the real backtest result screenshot with a higher-return, lower-drawdown market-neutral example, while retaining costs, the equity curve, data coverage, and rebalance records.

## 2026-07-12

- Reframed PREX as an AI trading agent platform for global markets, with crypto, prediction markets, US stock contracts, and strategy execution presented under one workflow.
- Added a cleaner strategy exploration surface with market signals, live strategy rows, strategy detail pages, performance charts, and copy-entry actions.
- Improved live strategy ranking so real external strategies can appear with capital, return, drawdown, order activity, and historical strategy records.
- Added crypto contract market support alongside US stock contracts, including Hyperliquid market routing where supported.
- Added PREX AI short-term analysis for crypto and US stock contracts, using trend, structure, momentum, volume, market flow, large orders, funding, news, and BTC beta where relevant.
- Added quick-fill trade parameters from PREX AI analysis, including direction, entry reference, take-profit, and stop-loss fields.
- Improved PREX AI wording so tight support/resistance is described as insufficient trading space instead of misleading exact key levels.
- Added optional take-profit and stop-loss controls to contract order entry.
- Improved Hyperliquid funding-account and trading-account flows, including deposit, transfer, withdrawal, and account state display.
- Added natural-language strategy translation improvements, including a PREX-side DeepSeek translator fallback for ambiguous user strategy text.
- Added AI-generated strategy drafting for backtests with user-configured model providers and saved provider settings.
- Added guest backtest usage limits before requiring login.
- Improved production market intelligence inputs by combining exchange-derived flow, large-order snapshots, funding rates, BlockBeats news, and benchmark data.
- Updated public product documentation and showcase feature descriptions.

## Earlier 2026 Updates

- Added US stock contract workspace with live quotes, candlestick charts, leverage controls, market and limit orders, position closing, active orders, and trade history.
- Added strategy library filters for digital assets and US stock contracts.
- Added saved backtest strategies and live-strategy setup flows.
- Added portfolio views for prediction-market positions and connected exchange positions.
- Added owner analytics boards for traffic, DAU, feature usage, and trading-volume views.
- Added mobile web layout fixes for markets, strategies, analytics, and scanner pages.
- Added Meme Scanner token discovery and risk-screening surfaces.
- Added liquidity and liquidation-pressure research tools.
