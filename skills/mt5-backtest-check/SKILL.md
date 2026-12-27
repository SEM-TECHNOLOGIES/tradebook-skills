---
name: mt5-backtest-check
description: Check an MT5 backtest for what the Strategy Tester doesn't say by itself, such as made-up prices, losses hidden in open trades, a handful of lucky trades, sizes no broker fills and missing costs. Use when someone has a Strategy Tester report (HTML), asks whether a backtest is real or overfitted, or compares two Expert Advisors.
---

# Check an MT5 backtest

`scripts/check.mjs` in this skill's folder reads the report MetaTrader 5 saves and prints what it comes to. It needs Node 18 or newer and nothing else. It runs where you run it, on the user's computer or in the chat's own workspace, and sends nothing anywhere.

## 1. Get the report

The user saves it in MetaTrader 5: Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**. An Excel file, a screenshot or the history of an account does not work, and the script says so. A report of an optimization holds no trades.

## 2. Run the check

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" REPORT.html          # to read
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" REPORT.html --json   # figures, checks and years as data
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" --example            # an example with made-up numbers
```

If your app doesn't know `CLAUDE_SKILL_DIR`, put the folder of this file in its place.

No Node there, or no way to run a script: send the user to https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=skill, where the same check runs in the browser. The file stays on their computer there too.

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
