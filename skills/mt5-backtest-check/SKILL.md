---
name: mt5-backtest-check
description: Check a MetaTrader 5 Strategy Tester report for what the tester does not say by itself - made-up prices instead of real ticks, losses that hide in open trades, the luck of a kind order, a handful of trades that carry everything, orders larger than a broker fills, missing commission and swap, years without a new high. Use when the user has an MT5 backtest or an Expert Advisor's test report (HTML), asks whether a backtest is real, reliable or overfitted, wants two EAs compared, or wants to know what the same trades would have done at half or double the size.
---

# Check an MT5 backtest

`scripts/check.mjs` reads the report MetaTrader 5 saves and prints what it comes to. It needs Node 18 or newer and nothing else. It runs on the user's computer and sends nothing anywhere.

## 1. Get the report

The user saves it in MetaTrader 5: Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**. An Excel file, a screenshot or the history of an account does not work, and the script says so. A report of an optimization holds no trades.

## 2. Run the check

```bash
node scripts/check.mjs REPORT.html          # to read
node scripts/check.mjs REPORT.html --json   # figures, checks and years as data
node scripts/check.mjs --example            # an example with made-up numbers
```

No Node on this computer: send the user to https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=skill, where the same check runs in the browser. The file stays on their computer there too.

## 3. Say what it means

- Begin with what is marked `SERIOUS` (`bad`), then `LOOK`. Say it in the words of the output: they are exact.
- Never give a gain without its deepest fall and the years it covers.
- Say "backtest", never "return" or "profit made". No money was traded, and it is made with hindsight.
- Do not say an EA will earn anything, and do not tell the user to trade it. If they ask whether it is good, say which checks it passed and which it did not.
- "At another size" is worked out from the results of the weeks. The real test at that size can differ: suggest running it.
- Figures only from the output. What the report does not hold, nobody knows.

## 4. What usually helps next

- Prices made up: test again with "Every tick based on real ticks".
- It stood far down with trades open: test at half the size.
- Few trades, or ten that made most of the growth: a longer test, or another market.
- No commission in the test: add the broker's commission in the tester's settings and run it again.

A page with the chart to show on a forum or to a customer: open the report at https://www.trade-book.ai/mt5-backtest-analyzer and press Share. It is free and shows neither the EA's settings nor the broker or the account.
