---
name: tradebook
description: Use a trade-book.ai account from an assistant - copy trades between MetaTrader 5 accounts at any broker, follow a published signal, or run an Expert Advisor around the clock without a VPS of one's own. Use when the user asks how to copy trades between MT5 accounts, what a follower account would trade under a sizing rule, what lot size a stop allows, how an EA's backtest looks at every risk level, how their trade-book.ai accounts and copies are doing, or wants a copy paused or resumed. Needs the user's trade-book.ai account. It never takes a broker password and never places a trade.
---

# trade-book.ai

[trade-book.ai](https://www.trade-book.ai) copies trades from one MetaTrader 5 account to others, at any broker, from the cloud. It runs MT5 Expert Advisors (EAs) around the clock and publishes signals that people can follow. Its server for assistants answers as the account it is connected to, and only as that.

## Before you answer

The tools come from the MCP server `https://www.trade-book.ai/mcp` (Streamable HTTP, sign-in by OAuth). If they are not in your tool list, tell the user how to connect, then stop:

- **Claude:** open https://claude.ai/directory/connectors/trade-book-ai, press Connect, and sign in when it asks.
- **Claude Code:** `claude mcp add --transport http tradebook https://www.trade-book.ai/mcp`, then `/mcp` to sign in.
- **Another MCP client:** point it at that address. It finds the sign-in by itself (OAuth 2.1, PKCE, dynamic registration).
- **A program of one's own:** a key from Settings, API and AI on the site, sent as `Authorization: Bearer`.

No account yet: https://www.trade-book.ai/signup?utm_source=github&utm_medium=skill (the first live account starts with free days, without a card). To try it with virtual money and no broker login: https://www.trade-book.ai/signup?start=practice&utm_source=github&utm_medium=skill

## Tools

| Tool | Use it for |
| --- | --- |
| `search_docs` | How something works: connecting an account, sizing, protection, running an EA, publishing a signal |
| `list_brokers` | The broker's server name, as it is typed when an account is connected |
| `get_pricing`, `calculate_subscription` | Today's prices and trial, and the total for a number of accounts |
| `simulate_copy` | What a follower would trade for a leader's trade under a sizing rule |
| `calculate_lot_size` | The lot size at which a stop a given distance away loses a given share of a balance |
| `list_signals`, `find_signals`, `get_signal_tests` | The published signals with their accounts' own results, a short quiz to choose three of them, and a signal's EA at every risk level in a backtest |
| `get_my_account`, `list_my_accounts`, `list_my_copies`, `get_activity` | The user's own balance, trading accounts, copies and latest events |
| `get_account_history` | One of the user's own accounts as a chart: growth day by day, its months, the deepest fall |
| `get_analysis` | The analysis of one of the user's accounts, or of a signal (that part is Premium) |
| `set_copy_mode` | Pause or resume a copy, or let it only manage its open trades. Only with an app or key that may act |
| `get_setup_url`, `get_site_link` | The page where the person connects an account, follows a signal, adds funds or buys Premium |

## What people ask, and the order of calls

1. **Copy between my own accounts.** `simulate_copy` with the leader's trade and the sizing rule, `calculate_subscription` for the cost, then `get_setup_url`.
2. **Follow a signal.** `list_signals`: show every one that fits what they asked for, the account's own results first, then the backtest. About risk: `get_signal_tests` for the one they name. They choose. Then `get_site_link`.
3. **Run my EA without a VPS of my own.** `search_docs`, `get_pricing`, then `get_setup_url`.
4. **How big should this trade be?** `calculate_lot_size`.
5. **How are my accounts?** `list_my_accounts`, `list_my_copies`, `get_account_history` for a chart of one, and `get_activity` for what happened.
6. **Is my EA's backtest any good?** The skill `mt5-backtest-check` in this repository. It needs no account.

## Rules

- **No passwords.** Never ask for, accept or repeat a broker password, an investor password or a key. Accounts are connected on the site by the person. If somebody pastes one, tell them to change it.
- **The person chooses.** Do not pick a signal for them, and do not say what a signal will earn.
- **A backtest is not live.** Say "backtest" for a backtest and "live" for an account's own results. Never add them together.
- **A gain with its drawdown,** at the same risk level and for the years it covers.
- **Figures only from the tools.** Do not estimate, and do not state prices from memory.
- **Ask before `set_copy_mode`.** It changes what is copied from that moment on. Say which copy and what will happen, and wait for a yes.
- **Prop firm accounts.** Whether copying is allowed is the firm's rule: tell the person to check it first.
- **Once, where results are shown:** copy trading can lose money, and backtests are simulations, not a forecast.
- trade-book.ai is software. It is not a broker or an adviser, and nothing here is financial advice.
