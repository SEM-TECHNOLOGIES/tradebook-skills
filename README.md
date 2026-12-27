# trade-book.ai: MT5 skills and MCP server for AI assistants

Copy trading for MetaTrader 5 (MT5), lot sizes, prop firm rules, backtest checks, trading signals and your own accounts as charts, in a chat with Claude, ChatGPT, Codex, Cursor and others.

It comes from [trade-book.ai](https://www.trade-book.ai/?utm_source=github&utm_medium=readme): one MetaTrader 5 account trades and your other accounts copy it, each in its own size and at any broker. The copying is done in the cloud, so no computer and no VPS has to stay on.

## Try it

Right away, without an account:

- "What lot size risks 1% of $5,000 with a 30-pip stop on EURUSD?"
- "Does FTMO allow copying trades between my own accounts?"
- "Check this backtest." Attach the report from MetaTrader's Strategy Tester.

With your trade-book.ai account:

- "Show how my leading account did this year, with its deepest fall."
- "Did my copies miss a trade today, and why?"
- "Pause the copy into my prop firm account."

An assistant can't open, change or close a trade, connect a broker account, follow a signal, pay, or see a password. After your yes it can pause and resume a copy. You can also connect it for reading only.

## Add it to your assistant

The server is in the cloud, so MetaTrader doesn't have to be open. It answers as your trade-book.ai account, after you sign in.

- **Claude:** the connector [in Claude's directory](https://claude.ai/directory/connectors/trade-book-ai). [Step by step](https://www.trade-book.ai/guides/connect-mt5-to-claude?utm_source=github&utm_medium=readme)
- **Claude Code:** `/plugin install tradebook --marketplace SEM-TECHNOLOGIES/tradebook-skills`
- **ChatGPT:** `https://www.trade-book.ai/mcp/chatgpt`, which only reads. [Step by step](https://www.trade-book.ai/guides/connect-mt5-to-chatgpt?utm_source=github&utm_medium=readme)
- **Cursor, Codex and any other MCP client:** `https://www.trade-book.ai/mcp`. [For developers](https://www.trade-book.ai/developers?utm_source=github&utm_medium=readme)

No account yet? [Start with two practice accounts](https://www.trade-book.ai/signup?start=practice&utm_source=github&utm_medium=readme): virtual money, no broker login, no card.

## What is in this repository

| Folder | What it holds |
| --- | --- |
| [plugins/tradebook](plugins/tradebook) | The plugin for Claude: six skills and the connector, texts and pictures only. Its page says what each skill does and what happens with your data. |
| [skills/mt5-backtest-check](skills/mt5-backtest-check) | The backtest check with a small program that works out the exact figures. It needs Node.js, runs on your own computer and sends nothing. |

The backtest check also runs [in your browser](https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=readme), with a chart. Is it your own EA? It can [run in the cloud](https://www.trade-book.ai/ea-vps?utm_source=github&utm_medium=readme) or [be published as a signal](https://www.trade-book.ai/providers?utm_source=github&utm_medium=readme).

## Help

[Write to us](https://www.trade-book.ai/contact) or to info@trade-book.ai. Never send anybody your broker password. [Privacy](https://www.trade-book.ai/privacy) and [terms](https://www.trade-book.ai/terms) of trade-book.ai.

## Risk

Copy trading can lose money. A backtest is simulated on past prices, with hindsight, and is not a forecast. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Licence

MIT. © SEM Technologies LLC, which runs trade-book.ai. MetaTrader is a trademark of MetaQuotes Ltd.; this project is not connected with it, nor with any prop firm.
