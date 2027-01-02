# Expert Advisor Backtest Check for MetaTrader 5 by TradeBook

A curve that only goes up is easy to draw and hard to trade. Attach the report of MetaTrader's Strategy Tester, and Claude calculates with every trade in it and says what the report doesn't.

For example (a made-up report):

| Look at | What stood there | Verdict |
| --- | --- | --- |
| Prices | 63% real ticks, the others made up from bars | look at it |
| Open trades | the balance fell by 12%, the account with its open trades by 45% | serious |
| A handful of trades | the ten best made 22% of the growth | fine |
| Costs | no commission in the whole test | look at it |

## Try it

No account needed. In MetaTrader 5, in the Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**, and attach the file:

- "Check this backtest. Can I trust it?"
- "What would this EA have done at half the size?"
- "Here are two versions of my EA. Which one held up better, over the same years?"
- "Do these two EAs lose in the same weeks?"
- "I wrote a trading bot in MQL5. How do I backtest it with real ticks?"

## What is inside

| Skill | What it does | Account needed |
| --- | --- | --- |
| mt5-backtest-report-check | Reads a Strategy Tester report and says what the tester doesn't | No |
| compare-expert-advisor-backtests | Brings several reports to the same years and the same depth of fall, and shows whether the EAs lose together | No |
| backtest-an-mql5-trading-bot-in-mt5-strategy-tester | Leads you through a test, from your MQL5 file to a result you can trust, and says what the figures in the report mean | No |

[The same check in your browser](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=claude&utm_campaign=backtest) draws a chart as well. The file stays on your computer there.

Is it your own EA? It can also [trade in the cloud](https://www.trade-book.ai/ea-vps?utm_source=claude&utm_campaign=backtest) or [be published as a signal](https://www.trade-book.ai/providers?utm_source=claude&utm_campaign=backtest).

## With a TradeBook account

The plugin also brings the TradeBook connector: press **Connect** on the plugin's Connectors tab. TradeBook, at [trade-book.ai](https://www.trade-book.ai/?utm_source=claude&utm_campaign=backtest), copies trades from one MetaTrader 5 account to your others, in the cloud and each in its own size. No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice&utm_source=claude&utm_campaign=backtest): virtual money, no broker, no card.

For planning copies there is a larger plugin of ours: TradeBook - Copy Trading for MT5. The connector is the same one, so you connect it only once.

## What Claude can and can't do

Without the connector, Claude calculates and explains, and reads the files you attach. Once connected, it can read your trading accounts with their open and closed trades, your copies, activity and history, the published signals, and the help pages and prices of trade-book.ai. After your yes it can pause a copy, resume it, or let it manage its open trades only. You can also connect it for reading only.

Claude can't open, change or close a trade, connect an MT5 account, follow a signal or pay. You do that yourself on trade-book.ai, and Claude never sees the access details of your MT5 account.

## Your data

- The plugin is text, there is no program in it. What you attach stays in the chat.
- To look something up, Claude may open public web pages.
- Once connected, Claude sends trade-book.ai only what your question needs, and gets the answer from your account. What Claude changed stands on your Activity page.
- You can disconnect at any time, in Claude or at trade-book.ai.

[Privacy](https://www.trade-book.ai/privacy) and [terms](https://www.trade-book.ai/terms) of trade-book.ai.

## Help

[Write to us](https://www.trade-book.ai/contact). Please never put the access details of an MT5 account into a message, not even into one to us.

## Risk

Trading on margin can cost you your whole account, and with some brokers more. Copy trading can lose money too. A backtest is simulated on past prices, with hindsight, and is not a forecast. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Who makes it

SEM Technologies LLC, the company behind trade-book.ai. The texts are free to use under the MIT terms. MetaTrader and MT5 are trademarks of MetaQuotes Ltd.; this project is not connected with it, nor with any prop firm.
