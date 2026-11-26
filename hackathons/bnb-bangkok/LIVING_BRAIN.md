# Living Brain: pick up a strategy in a new chat

[Live demo: PREX homepage](https://prex.best/) · [Open the backtest workspace](https://prex.best/strategies?view=backtest#backtest)

A trader wants to test weekly rebalancing without rebuilding yesterday’s strategy. Searchable research notes help them find **which version they meant**; PREX keeps the executable version so the trader does not have to trust a model to reconstruct the rules.

## Two sessions to try

1. **Save a baseline.** Sign in and open **Strategies → Backtest → Chat**. Build a crypto cross-sectional strategy with 1h candles and daily rebalancing. When the draft is ready, choose **Remember** (记住这版). Add a research note, for example: “Keep this daily version as the baseline. Next time, test weekly rebalancing to reduce turnover.” Review the summary and choose **Save and sync summary** (确认保存并同步摘要).
2. **Start a new chat with the same PREX account.** Send: **“Use my last strategy, change rebalance to weekly.”** In Chinese: **「沿用上次那套策略，把调仓改成每周。」** You can also choose **Recall** (找回版本) to browse your saved versions. Select the version with your baseline note.
3. **Inspect the change before applying it.** For the 1h example, PREX shows the change from 24 bars (daily) to 168 bars (seven days). Choose **Apply weekly rebalance** to change only that field, or **Use original** to restore the baseline. Neither option runs a backtest, starts a strategy, or submits an order.

## What counts as a Living Brain result?

| Account | What the judge will see |
| --- | --- |
| New PREX account | Can save and restore its own PREX versions across chats. Cloud memory is not enabled by default; this is **not** a Living Brain hit. |
| Demo account with Living Brain enabled | After confirmation, the service receives the summary and note. Once indexed, a matching version is marked **Living Brain ·** in the recall list. A message that the summary was accepted is not yet a search hit. |

PREX retains the full strategy and is the source of truth for its parameters and backtest results. For an authorized account, it sends Living Brain the confirmed summary and optional note when saving, and the search text when recalling. It does not send the full rules, chat transcript or performance history. PREX checks that the match belongs to the same account and links to a saved version before labeling it. If there is no verified match or the service is unavailable, the user can still choose their own PREX version by date.

**API integration:** PREX uses `POST /v1/brains/{brain}/captures` to save a note, `POST /v1/brains/{brain}/search` to find relevant pages, and `GET /v1/brains/{brain}/pages/{slug}` to verify the page’s source against the user’s saved version. These calls run on the server; judges do not need to supply a provider key.

**中文速览：** 官网 → 策略 → 回测 → 对话构建 → 记住这版 → 新对话找回版本。普通新账号可跨会话恢复自己的 PREX 版本；已绑定的演示账号才有云端检索。结果旁有 **Living Brain ·** 才代表云端匹配。找回版本不会触发回测或下单。
