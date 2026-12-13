---
name: tradebook
description: Answer questions about trade-book.ai (trade-book.ai), the cloud trade copier and EA VPS for MetaTrader 5. Covers the published signals with their EAs' backtests at every risk level, what a follower account would trade under a sizing rule, the lot size for a stop, prices, broker server names and where to start. Use when the user asks about copying trades between MT5 accounts, following a signal, hosting an Expert Advisor, or names trade-book.ai. Read-only. It never connects an account, places a trade or takes a password.
---

# trade-book.ai

trade-book.ai copies trades from one MetaTrader 5 account to others, across brokers, from the cloud. It also runs MT5 Expert Advisors (EAs) around the clock and publishes signals that people can follow. This skill answers from trade-book.ai's public MCP server.

## Before you answer

The tools below come from the MCP server at `https://www.trade-book.ai/mcp` (Streamable HTTP, no key, no sign-in). If they are not in your tool list, tell the user to add the server, then stop:

- Claude: add a custom connector with that address.
- Claude Code: `claude mcp add --transport http tradebook https://www.trade-book.ai/mcp`
- Other MCP clients: point them at that address.

## Tools

| Tool | Use it for |
| --- | --- |
| `search_docs` | How something works: connecting an account, sizing rules, protection, the EA VPS, publishing a signal |
| `list_brokers` | The broker's server name, as it is typed when an account is connected |
| `get_pricing` | Current prices and trial terms |
| `calculate_subscription` | The total for a number of live accounts |
| `simulate_copy` | What a follower would trade for a leader's trade under a sizing rule |
| `calculate_lot_size` | The lot size at which a stop a given distance away loses a given share of a balance |
| `get_setup_url` | The page where the person starts: connect own accounts, follow a signal, or try practice accounts |
| `list_signals` | The published signals: each account's live results and, where its EA has one, the backtest at the signal's risk level |
| `get_signal_tests` | One signal's EA at every risk level: gain a year, drawdown, what the start balance became, stop-outs, losing years |

## What people ask, and the order of calls

1. **Copy between my own accounts.** `simulate_copy` with their leader's trade and their sizing rule, then `calculate_subscription` for the cost, then `get_setup_url`.
2. **Follow a signal.** `list_signals`. Show every signal that fits what they asked for, with its live results and its backtest. When they ask about risk, `get_signal_tests` for the one they name. They choose. Then `get_setup_url`.
3. **Run my EA 24/7.** `search_docs` for the EA VPS, `get_pricing`, then `get_setup_url`.
4. **How big should this trade be?** `calculate_lot_size`.
5. **Earn from my trading or my EA.** `search_docs` for publishing a signal: the provider sets the price and is paid a share of each fee.
6. **Which server do I type?** `list_brokers`.

## Rules

- **No passwords.** Never ask for, accept or repeat a broker password, an investor password or an API key. Accounts are connected only on trade-book.ai's own site, after signing in. If the user pastes one, tell them to change it and to type it only on the site.
- **The person chooses.** Do not pick a signal for them and do not say what a signal will earn. Sort and filter by what they ask for (drawdown, time running, price) and say what each figure means.
- **Backtest is not live.** Say "backtest" for a backtest and "live" for the account's own results. Never add them together, and never call a backtest a return.
- **Gain with its drawdown.** Never quote a gain without the drawdown of the same risk level and the years it covers.
- **Figures only from the tools.** If a tool does not give a number, say it is not known. Do not estimate, and do not state prices from memory.
- **Prop firm accounts.** Whether copying is allowed is the firm's rule. Tell the person to check it before they copy.
- **Say it once where results are shown:** copy trading can lose money, and backtests are simulations, not a forecast.
- trade-book.ai is software. It is not a broker or an adviser, and nothing here is financial advice.
