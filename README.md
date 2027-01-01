# TradeBook - Copy Trading for MT5

One MetaTrader 5 account trades and your other MT5 accounts copy it, each in its own size and at any broker. TradeBook, at [trade-book.ai](https://www.trade-book.ai/?utm_source=claude), does the copying in the cloud, so no computer and no VPS has to stay on. With this plugin you plan your copies, check them and keep an eye on your accounts in a chat with Claude.

An example, sized by balance:

| Account | Balance | Trades |
| --- | --- | --- |
| Your leader | 20,000 dollars | 0.50 lots |
| Follower | 10,000 dollars | 0.25 lots |
| Follower at another broker | 3,000 dollars | 0.08 lots |
| Larger follower | 50,000 dollars | 1.25 lots |

## Try it

Right away, without an account:

- "What lot size risks 1% of 5,000 dollars with a stop of 30 pips on EURUSD?"
- "Does FTMO allow copying trades between my own accounts?"
- "My leader trades 0.50 lots on 20,000 dollars. What would my account with 3,000 dollars trade?"
- "Here are my trades. Start a journal and show me what costs me money." Attach the report from MetaTrader's History tab.
- "Check this backtest." Attach the report from MetaTrader's Strategy Tester.

With your trade-book.ai account:

- "What do I have open right now, and what does it come to if every stop is hit?"
- "Start a journal from my trades of the last 30 days."
- "Show me how my accounts did in the last 7 days, and do that every Monday at 9 am."
- "Show how my leading account did this year, with its deepest fall."
- "Did my copies miss a trade today, and why?"
- "Pause the copy into my prop firm account."
- "Which signals had the calmest backtests? Show me their losing years too."

## What is inside

| Skill | What it does | Account needed |
| --- | --- | --- |
| forex-lot-size-calculator | Finds the lot size at which your stop costs no more than you want to risk | No |
| forex-trading-journal | Turns your trades into a journal and shows which habits earn or cost you money, from a connected account or from MetaTrader's report | No |
| prop-firm-copy-trading-rules | Looks up what your prop firm's own rules say about copying and about copiers from outside, with the source. [All firms in one list](https://www.trade-book.ai/prop-firms?utm_source=claude) | No |
| mt5-backtest-report-check | Reads a Strategy Tester report and says what the tester doesn't | No |
| mt5-trade-copier | Plans who leads, who follows and what each account would trade | Only to start copying |
| compare-copy-trading-signals | Shows published signals with their own results and their backtests, losing years included | Yes, a free one |
| weekly-trading-report | Shows the last 7 days of each account beside the 7 days before, what was not copied and what needs you. On a paid Claude plan it can come every week by itself | Yes |
| trading-account-review | Shows your open and closed trades and your accounts as a chart, finds missed trades, pauses and resumes copies | Yes |

The plugin also brings the TradeBook connector: press **Connect** on the plugin's Connectors tab. No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice): virtual money, no broker account, no card. Most signals can be copied there for free.

## What Claude can and can't do

Once connected, Claude can read your trading accounts with their open and closed trades, your copies, activity and history, the published signals, and the help pages and prices of trade-book.ai. After your yes it can pause a copy, resume it, or let it manage its open trades only. You can also connect it for reading only.

Claude can't open, change or close a trade, connect a broker account, follow a signal or pay. You do that yourself on trade-book.ai, and Claude never sees the access details of your broker account. A copy that is on goes on copying its leader's trades, the way you chose.

## Keep a trading journal

With your account connected to trade-book.ai, ask Claude to start a journal from your trades, and no file is needed. Without one, save your trades in MetaTrader 5 (Toolbox, **History** tab, right-click, **Report**, then **Open XML** or **HTML**), and attach the file. You get:

- **One table of your trades,** with each result after costs and with room for why you took it
- **The figures that decide:** how often you win, what a win and a loss come to on average, and how often you need to win to break even
- **Your habits:** going straight back in after a loss, larger sizes after a loss, losses held longer than wins, too many trades in a day
- **A short review every week,** with one rule that you choose yourself

Keep the journal and bring it back a week later. Claude adds the new trades, from your connected account or from your next report, and leaves your notes as they are.

## Check a backtest

Save the report in MetaTrader 5 (Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**), attach it and ask Claude to check it. It looks at:

- **Prices:** real ticks, or prices MetaTrader made up from bars
- **Open trades:** how far the account stood down while the balance looked fine
- **Luck:** the same weeks in 1,000 other orders
- **A handful of trades:** how much of the growth the ten best made
- **Size:** orders larger than a broker takes at once
- **Costs:** commission and swap that were not counted
- **Patience:** the longest time without a new high
- **Another size:** the same trades at half, one and a half, and double the lots

[The same check in your browser](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=claude) draws a chart as well. The file stays on your computer there.

Is it your own EA? It can also [trade in the cloud](https://www.trade-book.ai/ea-vps?utm_source=claude) or [be published as a signal](https://www.trade-book.ai/providers?utm_source=claude).

## Your data

- The plugin is text, there is no program in it. For a journal or a check of a backtest, Claude does the arithmetic on your report in its own workspace. The report goes nowhere else.
- To look up a prop firm or a signal, Claude may open public pages of the firm or of trade-book.ai.
- Once connected, Claude sends trade-book.ai only what your question needs, such as which of your accounts it is about or the figures to calculate with, and gets the answer from your account. What Claude changed stands on your Activity page.
- You can disconnect at any time, in Claude or at trade-book.ai.

[Privacy](https://www.trade-book.ai/privacy) and [terms](https://www.trade-book.ai/terms) of trade-book.ai.

## Help

[Write to us](https://www.trade-book.ai/contact). Please never put the access details of a broker account into a message, not even into one to us.

## An MCP server for MT5 copy trading

The connector is an MCP server for MetaTrader 5 in the cloud, so MetaTrader doesn't have to be open. It answers as your own trade-book.ai account, and it works in other assistants too. [How it works there](https://www.trade-book.ai/developers?utm_source=github)

## Risk

Copy trading can lose money. A backtest is simulated on past prices, with hindsight, and is not a forecast. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Who makes it

SEM Technologies LLC, the company behind trade-book.ai. The texts are free to use under the MIT terms. MetaTrader is a trademark of MetaQuotes Ltd.; this project is not connected with it, nor with any prop firm.
