# PREX

**AI strategy creation and execution for everyday traders.**

PREX is an AI trading agent platform for global markets. It helps users turn trading ideas into testable rules through natural language, professional forms, complete strategy specifications, or code; evaluate the result; publish and follow strategies; and execute through user-connected accounts.

Live product: [https://prex.best](https://prex.best)

## Hackathon submissions

- **BNB Bangkok:** Start at the [PREX homepage](https://prex.best/) → **Strategies → Backtest → Chat**, or [open the strategy chat directly](https://prex.best/strategies?view=backtest#backtest). Describe a strategy, inspect its rules, and run a historical backtest. [Example prompt and walkthrough](hackathons/bnb-bangkok/README.md) · [Living Brain strategy recall](hackathons/bnb-bangkok/LIVING_BRAIN.md) · [One-page CMC integration brief](hackathons/bnb-bangkok/INTEGRATION.md).
- [PREX AI Strategy Agent × Binance Agent OS](hackathons/binance-agent-os/README.md) — Binance Agent OS Mini Hackathon, Track A.

> This repository is a public product showcase. It contains feature descriptions, screenshots, roadmap notes, and small public integration examples. It does not contain PREX application source code, private infrastructure, credentials, or trading secrets.

## What PREX Does

PREX helps users discover markets, evaluate strategies, run live execution, and manage risk from one interface.

- Provides an AI-assisted trading workflow for global market opportunities across prediction markets, crypto contracts, US stock contracts, exchange-traded strategies, and on-chain research.
- Aggregates prediction-market data and trading flows.
- Adds crypto and US stock contract workspaces with live prices, interactive candlesticks, leverage controls, market and limit orders, position closing, open orders, and trade history.
- Adds A-share and Hong Kong equity intelligence with market breadth, stock-level sentiment, technical indicators, scored conclusions, reference levels, risk alerts, catalysts, filings, and research context.
- Adds PREX AI analysis for supported contract markets, combining trend, structure, momentum, volume, market flow, large orders, funding, news, and benchmark context.
- Provides a persistent PREX AI Assistant workspace that understands ordinary conversation, market-analysis requests, backtest ideas, and strategy-discovery intent before routing users into the appropriate product workflow.
- Supports a conversation-first Strategy Studio with local chat recovery, engine-compatibility checks, reference cases, natural-language backtesting, and separate cross-sectional portfolio and single-symbol CTA time-series engines.
- Lets users browse safety-reviewed time-series factors by category, combine multiple factors with user-defined windows, and insert the exact selection into an editable chat draft before sending it to PREX.
- Generates shareable read-only backtest links and branded result posters sized for X, Xiaohongshu, and Douyin, including the trader profile, return, drawdown, and equity curve.
- Lets users publish a saved backtest to the Strategy Marketplace without disclosing private factor definitions, then deploy the published strategy through a connected trading account.
- Presents historical backtests and post-publication tracking as one continuous performance record with a clear publication boundary, consistent return, drawdown, Sharpe, and rebalance metrics.
- Adds editable avatars and non-sequential public PREX UIDs, plus platform-aware publishing actions and platform-sized poster downloads.
- Connects users to the PREX Telegram Bot from desktop or mobile for qualified AI opportunities, selected institutional-flow alerts, and follow-up notifications.
- Supports Binance / OKX / Hyperliquid-oriented account flows where supported by the product surface.
- Tracks continuous strategy performance, risk-adjusted rankings, exchange-account equity snapshots, drawdowns, and copy-trading setup flows.
- Gives every published strategy a visible author, with author profiles, follow/unfollow actions, follower counts, and published-strategy history.
- Separates digital-asset strategies and stock-contract strategies in the strategy library.
- Shows connected exchange positions inside the portfolio experience.
- Includes a Meme Scanner for on-chain token discovery and risk screening.
- Includes liquidity and liquidation-pressure tools with true-scale pressure bars, cumulative pressure curves, and interactive price-range inspection.
- Includes referral, product-update, support, analytics, and mobile web workflows.

## Product Preview

### Home

![PREX Home](assets/screenshots/home.png)

### Persistent PREX AI Assistant

![PREX AI Assistant](assets/screenshots/ai-assistant.png)

The assistant remains available as a product workspace instead of disappearing after onboarding. It can answer ordinary questions, understand market-analysis or strategy intent, preserve the current conversation, and offer explicit next steps into analysis, backtesting, or public-strategy discovery without silently running a trade or backtest.

### Discover, Analyze, Validate, And Execute

![PREX Workflow Guide](assets/screenshots/workflow-guide.png)

PREX presents the core journey as a clear three-step workflow: discover opportunities, analyze and validate them, then execute only under the user's control.

### Telegram AI Opportunity Alerts

![PREX Telegram AI Alerts](assets/screenshots/telegram-alerts.png)

Users can connect `PREXSignalsBot` from Settings. PREX can deliver qualified opportunities and follow-up invalidation or reversal updates; it does not automatically place or close trades.

### US Stock Perpetuals

![PREX Stock Perps](assets/screenshots/stock-perps.png)

### China And Hong Kong Equity Intelligence

![PREX China And Hong Kong Equity Intelligence](assets/screenshots/cn-hk-equity-analysis.png)

PREX provides a decision-oriented workspace for A-shares and Hong Kong stocks. It brings the core view, score, confidence, trend, reference trade plan, market and stock sentiment, technical indicators, risk alerts, catalysts, filings, and research context into one page. The 15min, 1h, and 1d candlestick views support drag, wheel zoom, crosshairs, and point-level OHLC, change, range, volume, and turnover details.

### Strategy Library And Copy Trading

![PREX Strategies](assets/screenshots/strategies.png)

### Risk-Adjusted Strategy Rankings

![PREX Strategy Rankings](assets/screenshots/leaderboard.png)

Public strategies are ranked on a shared performance basis using return, drawdown, Sharpe, operating history, and execution samples. Users can switch between overall, return, low-drawdown, and emerging views and filter by market and observation period.

### Strategy Authors And Following

![PREX Strategy Author Profile](assets/screenshots/strategy-author.png)

Published strategies are attached to visible authors. Author pages collect profile information, follower count, published strategies, current performance, and direct follow or unfollow controls.

### Multi-LLM Strategy Generation

![PREX Multi-LLM Strategy Generation](assets/screenshots/llm-strategy-generation.png)

PREX can generate parseable strategies through OpenAI, Anthropic, DeepSeek, MiniMax, or Gemini before running the backtest workflow.

### Conversation-First Strategy Studio

![PREX Conversation-First Strategy Studio](assets/screenshots/strategy-studio.png)

The default workspace starts from a blank conversation. PREX checks whether the portfolio or single-symbol time-series engine supports the idea, extracts the market, universe, interval, exposure, costs, and factors, and asks only for missing inputs. Users can also choose safety-reviewed factors by category, set each calculation window, and generate an editable prompt without sending it automatically. Local chat history and drafts allow users to resume after a failed or interrupted run.

### Natural-Language Backtest Results

![PREX Backtest Results](assets/screenshots/backtest-results.png)

Illustrative historical market-neutral backtest from March 1 to July 21, 2026, including fees, slippage, data coverage, and rebalance records. Past performance does not guarantee future results.

### Professional Equity And Drawdown Analytics

![PREX Backtest Equity And Drawdown](assets/screenshots/backtest-equity-drawdown.png)

Backtest reports now separate account equity and peak drawdown into synchronized panels. The chart includes a left equity axis, right drawdown axis, time scale, grid lines, and point-level hover details for equity, cumulative return, and drawdown.

### Live Strategy Equity And Drawdown

![PREX Live Strategy Equity And Drawdown](assets/screenshots/live-strategy-equity-drawdown.png)

Leaderboard strategy detail pages can display exchange-account equity snapshots together with drawdown history, live period, current equity, period return, and maximum drawdown. The chart remains horizontally accessible on smaller screens.

### Prediction Markets

![PREX Markets](assets/screenshots/markets.png)

### Meme Scanner

![PREX Meme Scanner](assets/screenshots/meme-scanner.png)

### Liquidation Pressure Map

![PREX Liquidation Pressure Map](assets/screenshots/liquidation-map.png)

The futures research view combines price-level pressure bars with cumulative upper and lower liquidation-pressure curves. Users can switch BTC/ETH, adjust the visible range, zoom, drag, and inspect the strongest pressure zones without a separate wall of repeated cards.

### Developer API And Strategy MCP

![PREX Developer API And Strategy MCP](assets/screenshots/api-docs.png)

PREX exposes a developer surface for REST research workflows and a Streamable HTTP MCP for AI agents. The current MCP 1.1.0 catalog includes nine bounded tools for guided intent, crypto and equity analysis, cross-sectional ranking, public-strategy and factor discovery, asynchronous backtests, result retrieval, and pre-trade risk planning. It holds no user trading identity and exposes no order, transfer, or withdrawal tool.

## Core Modules

| Module | Description |
| --- | --- |
| PREX AI Assistant | Persistent conversational workspace for ordinary questions, market-analysis intent, strategy ideas, and explicit routing into the relevant PREX workflow. |
| Markets | Browse prediction markets, crypto contracts, and US stock contracts from one market surface. |
| Contract Trading | Trade supported crypto and US stock contracts with leverage, market/limit orders, close flows, open orders, and trade history. |
| PREX AI Analysis | Generate short-term market reads with direction, confidence, structure evidence, key levels, and quick-fill trade parameters. |
| China & Hong Kong Equities | Analyze A-shares and Hong Kong stocks with scored conclusions, sentiment, technicals, reference levels, risk alerts, catalysts, filings, research context, and interactive intraday/daily candlesticks. |
| Telegram AI Alerts | Bind the PREX Telegram Bot from desktop or mobile to receive qualified opportunities, selected institutional-flow alerts, and follow-up updates without automatic execution. |
| Trading UX | Connect wallet or exchange account, manage order flow, and reduce manual switching between tools. |
| Portfolio | Review prediction-market positions and connected exchange positions in one place. |
| Backtesting | Build a strategy through a recoverable conversation or professional form, run multi-asset cross-sectional portfolios or single-symbol CTA time-series factor combinations, review executable rules, and inspect synchronized equity/drawdown analytics. |
| Backtest Sharing | Create a read-only result link or a branded poster for X, Xiaohongshu, and Douyin with the trader avatar, strategy name, return, drawdown, and equity curve. |
| Account Identity | Edit the profile avatar and use a non-sequential public PREX UID on shared strategy results. |
| Live Strategies | Configure Binance / OKX API credentials and run user-controlled live strategy execution from saved backtests, external live strategies, or public candidates. |
| Strategy Library | Compare published backtests and live strategies in one marketplace, including continuous performance, annualized return, drawdown, Sharpe, rebalance activity, minimum capital, author identity, detail pages, and copy-trading setup. |
| Strategy Authors | Follow public authors and inspect their profile, followers, published strategies, and current strategy performance. |
| Strategy Rankings | Compare public strategies and users using risk-adjusted ranking modes, market filters, time windows, compact equity curves, and execution-history requirements. |
| Copy Trading | Let users follow supported strategies through their own connected exchange accounts, with allocation and risk controls. |
| Meme Scanner | Detect on-chain token opportunities using liquidity, turnover, market cap, social heat, holder concentration, and risk signals. |
| Liquidity Tools | Estimate futures liquidity and liquidation-pressure zones with true-scale bars, cumulative pressure curves, and interactive price-range controls. |
| Agent Integrations | Expose a nine-tool, non-trading PREX Strategy MCP for guided research, crypto and equity analysis, factor and strategy discovery, asynchronous backtests, and risk-checked trade planning. |
| Product Updates | Notification bell for recent product changes, releases, and strategy workflow updates. |
| Analytics Board | Owner-only traffic, DAU, feature usage, and trading-volume statistics. |
| Mobile Web | Responsive mobile browsing support for dense trading, strategy, and scanner views. |

## Why It Exists

Most users cannot monitor global markets all day, build executable strategies, evaluate signals transparently, and manage risk across wallets and exchanges at the same time.

PREX is designed to reduce that workflow into one product surface:

- discover the market,
- inspect live data,
- evaluate strategy performance,
- turn ideas into strategy workflows,
- execute or copy trades through connected accounts,
- review positions, orders, and results.

## 中文简介

PREX 是一个面向普通交易用户的 AI 策略创建与执行平台，也是覆盖全球市场的 AI Trading Agent 产品。用户可以通过自然语言、专业表单、完整策略或代码，把交易想法变成可测试规则，并完成验证、发布、持续跟踪、跟单和用户自主控制的执行。

当前产品重点：

- 聚合预测市场、加密货币合约和美股合约交易界面；
- 支持合约实时价格、K 线、杠杆、市价/限价、平仓、委托、历史交易和止盈止损；
- 支持 PREX AI 对合约市场进行短线方向、结构、资金流、大单、新闻和关键价位分析；
- 支持 A股与港股决策分析，集中展示核心结论、评分、趋势、置信度、参考买卖点、市场与个股情绪、技术指标、风险警报、催化因素、公告和研报；
- A股与港股 K 线支持 15min、1h、1d 周期、拖动、滚轮缩放、十字线以及开高低收、涨跌、振幅、成交量和成交额悬停明细；
- 提供持续存在的 PREX AI 助手工作台，先理解普通对话、行情分析、策略回测或策略发现意图，再由用户主动进入对应流程；
- 支持在桌面端与手机端绑定 PREX Telegram Bot，推送满足统一标准的机会、部分机构链上资金流以及后续更新；不会自动下单或平仓；
- 支持从空白对话开始构建策略、本地恢复历史会话与草稿，并分别使用多币横截面组合引擎或单币 CTA 时序引擎；
- 支持按类别选择通过安全检查的时序因子、自定义每个因子的计算周期、多因子等权组合，并自动生成可编辑但不会自动发送的对话草稿；
- 支持自然语言策略回测、AI 辅助策略生成，以及带左右坐标轴、时间轴和悬停明细的净值 / 回撤专业图表；
- 支持生成只读回测链接，以及适配 X、小红书、抖音的战绩海报，展示用户头像、策略名称、收益、最大回撤和资金曲线；
- 支持 Binance / OKX / Hyperliquid 相关账户和交易流程；
- 支持策略库、风险调整排行榜、实盘净值与回撤详情、跟单设置、数字资产 / 美股策略分类；
- 支持策略作者主页、关注/取消关注、关注人数和已发布策略展示；
- 支持投资组合中展示预测市场持仓和交易所持仓；
- 提供妖币检测、带真实比例柱状图和累计压力曲线的清算/流动性工具、产品更新、客服、数据看板和移动端适配；
- 提供包含 9 个工具的非交易型 PREX Strategy MCP，可完成意图引导、加密与股票分析、横截面排名、因子和策略检索、异步回测及交易前风险计划；不持有用户交易身份，也不提供下单、转账或提现工具。

## Documentation

- [Feature Overview](docs/FEATURES.md)
- [Product Updates](docs/CHANGELOG.md)
- [Roadmap](docs/ROADMAP.md)
- [Product FAQ](docs/FAQ.md)

## Contact

Interested in PREX, AI trading agents, strategy tooling, or market infrastructure?

- Website: [https://prex.best](https://prex.best)
- X: [https://x.com/No_tariff3](https://x.com/No_tariff3)
- Telegram: [@WARD999999](https://t.me/WARD999999)
- Email: hello@prex.best
