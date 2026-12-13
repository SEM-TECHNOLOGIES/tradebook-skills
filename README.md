# trade-book.ai for AI assistants

[trade-book.ai](https://www.trade-book.ai) copies trades between MetaTrader 5 accounts from the cloud and runs MT5 Expert Advisors around the clock. This repository connects an AI assistant to it: the assistant can answer questions about the product, show the published signals with their EAs' backtests, and do the copy-trading sums.

It reads; it never acts. No key, no sign-in, and it never asks for a broker password.

## Ask it

- "Which signals are on trade-book.ai, and what are their EAs' backtests?"
- "Show the backtest of one of them at every risk level."
- "My leader trades 0.50 lots on a $20,000 account. What would a $3,000 follower trade in proportion?"
- "What lot size risks 1% of $10,000 with a 50 pip stop on EURUSD?"
- "What would 8 live accounts cost a month?"
- "Which server name do I type for my broker?"

## Install

**Claude.** Add a custom connector with the address `https://www.trade-book.ai/mcp`.

**Claude Code.**

```bash
claude mcp add --transport http tradebook https://www.trade-book.ai/mcp
npx skills add SEM-TECHNOLOGIES/tradebook-skills
```

**Cursor, Codex and other MCP clients.** Add the server to your MCP settings, or copy `.mcp.json` from this repository:

```json
{
  "mcpServers": {
    "tradebook": { "type": "http", "url": "https://www.trade-book.ai/mcp" }
  }
}
```

**ChatGPT.** With developer mode on, create an app for `https://www.trade-book.ai/mcp/chatgpt` with no authentication. That address leaves out the two tools that state prices.

## Tools

| Tool | What it returns |
| --- | --- |
| `search_docs` | Passages from the public pages that match a search, with their addresses |
| `list_brokers` | Broker server names, as they are typed when an account is connected |
| `get_pricing` | The current public price and trial terms |
| `calculate_subscription` | The total for a number of connected accounts |
| `simulate_copy` | What a follower account would trade for a leader's trade under a sizing rule |
| `calculate_lot_size` | The lot size at which a stop a given distance away loses a given share of a balance |
| `get_setup_url` | The page where a person starts: connect own accounts, follow a signal, or try practice accounts |
| `list_signals` | The published signals: each account's own results and, where its EA has one, the backtest at the signal's risk level |
| `get_signal_tests` | A signal's EA at every risk level: gain a year, drawdown, what the start balance became, stop-outs and losing years |

Every tool is read-only. The server speaks Streamable HTTP (JSON-RPC 2.0), so any MCP client can use it, including an agent of your own.

## For developers and EA authors

- **Run your EA.** Upload the `.ex5`, start it on your account, and its page says whether it is healthy. No Windows server to rent or watch.
- **Publish a signal.** Publish your account as a signal and set your own price. You keep 70% of every fee, paid out from $10.
- **Build on it.** Use the tools above in your own bot, agent or app.

Start at [trade-book.ai](https://www.trade-book.ai).

## What it does not do

- It has no tool that connects an account, starts or stops copying, places or closes a trade, or takes a payment.
- It never asks for or accepts a broker password. Accounts are connected only on trade-book.ai itself, after signing in.
- It returns no customer's data. Every answer is public information or a calculation on the numbers you pass.

## Risk

Copy trading can lose money. Backtests are simulations, not a forecast. Past performance does not guarantee future results. trade-book.ai is software: it is not a broker or an investment adviser, and nothing here is financial advice.

## Licence

MIT. © SEM Technologies LLC.
