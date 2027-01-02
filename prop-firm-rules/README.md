# Prop Firm Rules for Forex Trading by TradeBook

A prop firm account can end over a rule that nobody read, or over a limit that was counted in another way than the firm counts it. Ask Claude before the trade. It looks the rule up at the firm, says where it stands, and works out how much room you have left.

An account that started with 100,000 dollars, at a firm that takes its percentages of this size. It began the day at 98,000, and if the open trade hits its stop, 96,000 are left:

| The firm's rule | The line | Left for today |
| --- | --- | --- |
| 5% a day, counted from this morning's balance | 93,000 dollars | 3,000 dollars |
| 10% in all, and the line stands still | 90,000 dollars | 6,000 dollars |
| 10% in all, and the line follows the highest balance, 104,000 | 94,000 dollars | 2,000 dollars |

## Try it

No account needed:

- "Does FTMO allow copying trades between my own accounts?"
- "Which prop firms allow a trade copier?"
- "My firm allows 5% a day from the morning balance. I started at 98,000 and stand at 96,600. How much may I still lose today?"
- "What lot size fits a quarter of that, with a stop of 30 pips on EURUSD?"
- "Would my EA have passed a challenge with a target of 8%, 5% a day and 10% in all?" Attach the report from MetaTrader's Strategy Tester.

## What is inside

| Skill | What it does | Account needed |
| --- | --- | --- |
| prop-firm-copy-trading-rules | Looks up what your prop firm's own rules say about copying and about copiers from outside, with the source. [The better-known firms in one list](https://www.trade-book.ai/prop-firms?utm_source=claude&utm_campaign=prop-firm) | No |
| prop-firm-drawdown-calculator | Works out how much the account may still lose today and in all, open trades counted, and the lot size that still fits | No |
| prop-firm-challenge-test-for-an-ea | Begins a challenge day after day through your EA's backtest and counts how many would have passed, how many would have broken, and at which limit | No |

Claude never guesses a firm's rule. If the rules don't say, it writes the question that you can send to the firm. The firm's own page and its dashboard decide. No prop firm has approved this plugin or TradeBook.

## With a TradeBook account

The plugin also brings the TradeBook connector: press **Connect** on the plugin's Connectors tab. TradeBook, at [trade-book.ai](https://www.trade-book.ai/?utm_source=claude&utm_campaign=prop-firm), copies trades from one MetaTrader 5 account to your others, in the cloud and each in its own size. No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice&utm_source=claude&utm_campaign=prop-firm): virtual money, no broker, no card.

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
