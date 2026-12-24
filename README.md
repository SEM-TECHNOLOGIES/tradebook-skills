# MetaTrader 5 tools for AI assistants

Two skills for Claude, Codex, Cursor and other assistants, from [trade-book.ai](https://www.trade-book.ai/?utm_source=github&utm_medium=readme):

| Skill | What it does | Needs |
| --- | --- | --- |
| [`mt5-backtest-check`](skills/mt5-backtest-check/SKILL.md) | Reads an MT5 Strategy Tester report and says what the tester does not: made-up prices, losses hidden in open trades, a lucky order, orders no broker fills, costs left out | Nothing. It runs on your computer and sends nothing |
| [`tradebook`](skills/tradebook/SKILL.md) | Copies trades between MT5 accounts, shows signals with their backtests, runs EAs around the clock | A trade-book.ai account |

## Check a backtest

Save the report in MetaTrader 5 (Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**) and ask your assistant "check this backtest". Or run it yourself:

```bash
node skills/mt5-backtest-check/scripts/check.mjs MyReport.html
```

```
EXAMPLE, made-up numbers: Example EA, EURUSD H1, Jan 2015 to Dec 2025, 958 trades
$1,000 became $22,185, +32.6% a year. Deepest fall 46.8%. 3 of 11 years with a loss.

What the tester does not tell you: 2 to look at, 5 fine

  LOOK     It stood 46.8% down with trades open
           The balance alone shows 27.4%, because a loss counts there only when the trade is
           closed. Your money feels the bigger one.
  LOOK     Once 17 months without a new high
           Aug 2024 to the end of the test, and still waiting. Would you have kept it running?
  fine     Tested on real ticks
  ...
```

What it looks at:

- **Prices:** real ticks, or prices MetaTrader made up from bars
- **Open trades:** how far the account stood down while the balance looked fine
- **Luck:** the same weeks in 1,000 other orders
- **A handful of trades:** how much of the growth the ten best made
- **Size:** orders larger than a broker takes at once
- **Costs:** commission and swap that were not counted
- **Patience:** the longest time without a new high
- **Another size:** the same trades at half, one and a half, and double the lots
- **Year by year**

The same check with a chart runs in the browser at [trade-book.ai/mt5-backtest-analyzer](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=readme). The file stays on your computer there too.

## Install

**Claude Code**

```
/plugin install tradebook --marketplace SEM-TECHNOLOGIES/tradebook-skills
```

**Codex, Cursor and other assistants that read skills**

```bash
npx skills add SEM-TECHNOLOGIES/tradebook-skills
```

**Claude on the web and in the app.** For your trade-book.ai account, add a custom connector with the address `https://www.trade-book.ai/mcp` and sign in when it asks.

**ChatGPT.** With developer mode on, create an app for `https://www.trade-book.ai/mcp/chatgpt` with OAuth.

**Any other MCP client.** Copy [`.mcp.json`](.mcp.json) or point it at `https://www.trade-book.ai/mcp`.

## With a trade-book.ai account

- "My leader trades 0.50 lots on a $20,000 account. What would my $3,000 account trade in proportion?"
- "Which signals are published, and how do their EAs look in a backtest at a lower risk level?"
- "How are my accounts, and what did my copies miss today?"
- "Pause the copy into my prop firm account."

The assistant answers as your account and sees nothing of anybody else's. It cannot connect a broker account, open or close a trade, follow a signal or pay: you do those on the site. It never asks for a broker password.

## For EA developers

- **Show a backtest honestly.** The [check](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=readme) makes a page with your figures and your chart, for a forum or a customer. Your settings, your broker and your account stay with you.
- **Run your EA** in the cloud, without a VPS to rent and watch. Its page says whether it is healthy. [How it works](https://www.trade-book.ai/ea-vps?utm_source=github&utm_medium=readme)
- **Publish a signal.** You set the price and keep 70% of every fee. [How it works](https://www.trade-book.ai/providers?utm_source=github&utm_medium=readme)
- **Recommend it.** 20% of the service fees of whoever signs up from your link goes to your balance. [How it works](https://www.trade-book.ai/partners?utm_source=github&utm_medium=readme)

## Risk

Copy trading can lose money. A backtest is simulated on past prices, with hindsight, and is not a forecast. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Licence

MIT. © SEM Technologies LLC. MetaTrader is a trademark of MetaQuotes Ltd.; this project is not connected with it.
