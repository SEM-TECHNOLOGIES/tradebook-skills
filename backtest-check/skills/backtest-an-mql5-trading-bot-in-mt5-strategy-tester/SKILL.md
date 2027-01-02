---
name: backtest-an-mql5-trading-bot-in-mt5-strategy-tester
description: Explain how to backtest a trading bot, an Expert Advisor (EA) written in MQL5, in MetaTrader 5's Strategy Tester so that the result can be trusted, and what the figures in the report mean. Use when someone wants to backtest an EA or a bot in MT5, asks about real ticks, forward or optimization, or doesn't understand a tester report.
---

# Backtest a trading bot in MetaTrader 5

MetaTrader calls a trading bot an Expert Advisor, or EA. Ask first which EA it is, for which market, and whether it is their own or a bought one. Then lead them through it, a few steps at a time. You can't press the buttons for them.

## 1. Before the first test

- The test takes its prices, its spread and its contract from the account that MetaTrader is connected to. So use the broker and the type of account they will trade with. A demo account of that type will do.
- **Is it their own, written in MQL5, perhaps with your help?** The file goes into the folder MQL5, Experts, which MetaTrader opens under **File**, **Open Data Folder**. Open it there with MetaEditor and press **Compile**. Once it says 0 errors, the EA stands in the tester's list. Does it name errors? Then let them copy those lines here, correct what they name, and leave the rest of the code as it is.
- Open **View**, **Strategy Tester**, and choose a single test.
- **Not one trade in the whole test?** The **Journal** tab of the tester names errors and refused orders, such as too little money or a size that this broker doesn't take. If it names none, the EA's own conditions never came true.

## 2. What to choose

| Choice | Take | Because |
| --- | --- | --- |
| Symbol and timeframe | the ones the EA was written for, by this broker's own name, such as XAUUSDm | another name can be another contract |
| Date | five years or more if the broker has them, with calm and with wild ones | a single year shows a single kind of market |
| Forward | No, in the first test | it belongs to optimization, in step 4 |
| Delay | a random one | in real trading no order is filled at once |
| Ticks | "Every tick based on real ticks" | the other ways build prices from bars, and small targets look far too good on them |
| Deposit and leverage | what they will really have | with less money the smallest lot is a larger risk |
| Commission | what the broker takes for a lot. MetaTrader has a place for it in the advanced part of the tester | without it every trade looks better than it was |
| Optimization | off | first see what the EA does as it is |
| Visual mode | on, for one week | they see with their own eyes whether it trades the way it says |

The first test with real ticks can take long, because MetaTrader has to fetch them from the broker. Many brokers keep them for some years only. "History Quality" in the report says how much of the test had real ones.

## 3. Read the report

| Figure | What it says | What it doesn't |
| --- | --- | --- |
| Total Net Profit | what was left at the end | how deep the account stood on the way |
| Profit Factor | all wins ÷ all losses. Above 1 it earned | whether a few large wins carry it |
| Expected Payoff | what the average trade brought | whether that is still there after a worse price in real trading |
| Balance Drawdown | the deepest fall, counted when trades were closed | how far open trades stood in loss |
| Equity Drawdown | the same with open trades counted. This is what their money would have felt | whether it can get deeper. It can |
| Recovery Factor | the profit ÷ the deepest fall | that it grows by itself with a longer test |
| Total Trades | how much the other figures rest on | few trades can be luck, however good they look |

"Relative" gives a fall in percent of the highest point before it, and "Maximal" the largest one in money.

## 4. Optimization without fooling oneself

Whoever tries thousands of combinations always finds one that fits the past. So keep a part of the years out of it. With **Forward** at 1/3 or 1/4, MetaTrader tries the combinations on the first part and then shows how the best of them did on the last part, which they haven't seen.

- If the last part looks much worse than the first, the EA has learned the past by heart.
- Prefer a value whose neighbours did well too. A single peak is luck.
- The fewer values are tried, the less luck is in the winner.
- Look at the last part once. Whoever goes back and changes things until it looks good has used it up.

## 5. What comes next

1. Save the report: right-click the **Backtest** tab, **Report**, **HTML**. Attach it here, and the skill mt5-backtest-report-check looks for what it doesn't say by itself.
2. Let the EA trade on a demo account for some weeks, at the size they plan. Then test exactly these weeks. Both should look alike. If they don't, find out why before any money is in it.
3. Is it a bought EA? Ask the seller for the report itself, not for a picture of the curve, and repeat the test with the same choices.
4. An EA trades only while MetaTrader is open and connected. For day and night it needs a computer that stays on, a rented server, or a service that keeps it going without either, such as the EA VPS on TradeBook's website. That one takes the compiled file and doesn't need the source.

No test shows that an EA will earn money. Don't promise it, and don't tell them to buy or trade one.
