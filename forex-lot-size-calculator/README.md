# Forex Lot Size Calculator for MT5 by TradeBook

How many lots? Tell Claude your balance, what you want to risk and where your stop is. You get the size, what the stop would cost you, and the working in one line. It works for currency pairs, gold, silver, oil and indices, and in any currency your account is kept in.

Three traders, each with a risk of 1%:

| Balance | Trade | Distance to the stop | Size | The stop costs |
| --- | --- | --- | --- | --- |
| 5,000 dollars | EURUSD | 30 pips | 0.16 lots | 48 dollars |
| 10,000 dollars | Gold | 8 dollars | 0.12 lots | 96 dollars |
| 2,000 dollars | US30 | 150 points | 0.1 lots | 15 dollars |

## Try it

No account needed:

- "What lot size risks 1% of 5,000 dollars with a stop of 30 pips on EURUSD?"
- "Gold, entry 4,012, stop 4,004, and I want to lose 100 dollars at most."
- "What are 20 pips worth with 0.30 lots of GBPJPY, in euros?"
- "How much margin does 1 lot of EURUSD need with 1:30?"
- "MetaTrader says there is not enough money. Why?"
- "What do ten losses in a row do to my account at 2%?"

With your trade-book.ai account connected:

- "Take the balance of my leading account and give me the lot size for 1% and a stop of 25 pips on GBPUSD."
- "What do I have open right now, and what does it come to if every stop is hit?"

## What is inside

| Skill | What it does | Account needed |
| --- | --- | --- |
| forex-lot-size-calculator | Finds the lot size at which your stop costs no more than you want to risk | No |
| xauusd-gold-lot-size-calculator | The same for gold, silver, oil and indices, where 1 lot and a point differ from broker to broker | No |
| forex-pips-calculator | Says what pips are worth at your size, and what a trade between two prices came to | No |
| forex-margin-calculator | Works out the margin a trade blocks, the free margin, and how far the price can go before the broker closes trades | No |
| risk-per-trade-and-losing-streaks | Shows what a row of losses does to your account, how often such a row comes, and what it takes to get back | No |

The size is always rounded down. Commission comes on top, and a stop can be filled at a worse price. Claude doesn't choose your risk, your market or your direction.

## With a TradeBook account

The plugin also brings the TradeBook connector: press **Connect** on the plugin's Connectors tab. TradeBook, at [trade-book.ai](https://www.trade-book.ai/?utm_source=claude&utm_campaign=lot-size), copies trades from one MetaTrader 5 account to your others, in the cloud and each in its own size. No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice&utm_source=claude&utm_campaign=lot-size): virtual money, no broker, no card.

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
