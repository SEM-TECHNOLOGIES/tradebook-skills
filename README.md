# trade-book.ai - Copy Trading for MT5

One MetaTrader 5 account trades and your other accounts copy it, each in its own size and at any broker. [trade-book.ai](https://www.trade-book.ai/?utm_source=claude&utm_medium=plugin) does the copying in the cloud, so no computer and no VPS has to stay on. With this plugin you plan your copies, check them and keep an eye on your accounts in a chat with Claude.

![A practice account as a chart in Claude, with its gain and its deepest fall](account.png)

*An example: a practice account over three months. Ask about your own account and Claude shows it like this.*

## Try it

Right away, without an account:

- "What lot size risks 1% of $5,000 with a 30-pip stop on EURUSD?"
- "Does FTMO allow copying trades between my own accounts?"
- "My leader trades 0.50 lots on $20,000. What would my $3,000 account trade?"
- "Check this backtest." Attach the report from MetaTrader's Strategy Tester.

With your trade-book.ai account:

- "Show how my leading account did this year, with its deepest fall."
- "Did my copies miss a trade today, and why?"
- "Pause the copy into my prop firm account."
- "Which signals had the calmest backtests? Show me their losing years too."

## What is inside

| Skill | What it does | Account needed |
| --- | --- | --- |
| lot-size-calculator | Finds the size at which your stop costs no more than you want to risk | No |
| prop-firm-copy-trading-rules | Looks up what your prop firm's own rules say about copying, with the source | No |
| mt5-backtest-check | Reads a Strategy Tester report and says what the tester doesn't | No |
| copy-trades-between-mt5-accounts | Plans who leads, who follows and what each account would trade | Only to start copying |
| compare-trading-signals | Shows published signals with their own results and their backtests, losing years included | Only for the deeper analysis |
| trading-account-review | Shows your accounts as a chart, finds missed trades, pauses and resumes copies | Yes |

The plugin also brings the trade-book.ai connector. Press **Connect** on the plugin's Connectors tab and sign in at trade-book.ai. No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice&utm_source=claude&utm_medium=plugin): virtual money, no broker login, no card.

## What Claude can and can't do

Once connected, Claude can read your trading accounts, copies, activity and history, the published signals, and the help pages and prices of trade-book.ai. After your yes it can pause a copy, resume it, or let it manage its open trades only. You can also connect it for reading only.

Claude can't open, change or close a trade, connect a broker account, follow a signal, pay, or see a password. You do that yourself on trade-book.ai. A copy that is running goes on copying its leader's trades, the way you set it up.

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

[The same check in your browser](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=claude&utm_medium=plugin) draws a chart as well. The file stays on your computer there.

Is it your own EA? It can also [run in the cloud](https://www.trade-book.ai/ea-vps?utm_source=claude&utm_medium=plugin) or [be published as a signal](https://www.trade-book.ai/providers?utm_source=claude&utm_medium=plugin).

## Your data

- The plugin is text, there is no program in it. To check a backtest, Claude writes a few lines of code itself and runs them on your report in its own workspace. The report goes nowhere else.
- To look up a prop firm or a signal, Claude may open public pages of trade-book.ai or of the firm.
- Once connected, Claude sends trade-book.ai only what your question needs, such as which of your accounts it is about or the figures to calculate with, and gets the answer from your account. What Claude changed stands on your Activity page.
- You can disconnect at any time, in Claude or at trade-book.ai under Settings, API and AI.

[Privacy](https://www.trade-book.ai/privacy) and [terms](https://www.trade-book.ai/terms) of trade-book.ai.

## Help

[Write to us](https://www.trade-book.ai/contact) or to info@trade-book.ai. Never send anybody your broker password.

## An MT5 MCP server for other assistants

The server is in the cloud, so MetaTrader doesn't have to be open. It answers as your trade-book.ai account, after you sign in.

- **Claude:** this plugin, or only the connector, [in Claude's directory](https://claude.ai/directory/connectors/trade-book-ai). [Step by step](https://www.trade-book.ai/guides/connect-mt5-to-claude?utm_source=github&utm_medium=readme)
- **Claude Code:** `/plugin install tradebook --marketplace SEM-TECHNOLOGIES/tradebook-skills`
- **ChatGPT:** `https://www.trade-book.ai/mcp/chatgpt`, which only reads. [Step by step](https://www.trade-book.ai/guides/connect-mt5-to-chatgpt?utm_source=github&utm_medium=readme)
- **Cursor, Codex and any other MCP client:** `https://www.trade-book.ai/mcp`. [For developers](https://www.trade-book.ai/developers?utm_source=github&utm_medium=readme)

## Risk

Copy trading can lose money. A backtest is simulated on past prices, with hindsight, and is not a forecast. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Licence

MIT. © SEM Technologies LLC, which runs trade-book.ai. MetaTrader is a trademark of MetaQuotes Ltd.; this project is not connected with it, nor with any prop firm.
