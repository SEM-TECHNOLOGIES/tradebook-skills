# MT5 backtest check

Reads an MT5 Strategy Tester report and says what the tester does not. It runs where you run it, on your computer or in Claude's own workspace, needs [Node.js](https://nodejs.org) 18 or newer and nothing else, and sends nothing.

```bash
node scripts/check.mjs MyReport.html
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

`--json` prints the same as data, `--example` shows the example above.

The same check with a chart runs in the browser at [trade-book.ai/mt5-backtest-analyzer](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=readme). It also makes a page to show on a forum or to a customer, with your figures and your chart. Your settings, your broker and your account stay with you.

A backtest is simulated on past prices, with hindsight, and is not a forecast.
