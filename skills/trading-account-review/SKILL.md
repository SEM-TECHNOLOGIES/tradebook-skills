---
name: trading-account-review
description: Read how the user's own MT5 accounts and copies on TradeBook are doing, with open and closed trades, growth as a chart, the deepest fall and missed trades, and pause or resume a copy. Use when someone asks how their trading accounts are doing, what they have open, how their trades went, why a trade was not copied, or to pause copying.
---

# How are my accounts?

Everything here comes from the user's own TradeBook account. Figures come only from the tools.

## An overview

Call `list_my_accounts` and `list_my_copies`. Begin with what needs a look: an account that isn't connected, a copy that is paused and why, trades missed today. Then one line for each account with its balance and equity. Say which ones are practice accounts. If all is well, one sentence says so.

## What is open

Call `list_open_trades`: for all accounts, or for one `account_id` or one `market`. First each account with the sum of its open trades, in its own currency, and a word if it is a practice account. Then five trades at most, those with the largest profit or loss. Say what it comes to if every stop loss is hit, and name the trades without one: they are not in that sum.

A signal that is tried for free in a practice account shows less: its open trades come without market, direction, size and prices. Say that they are open and what they have earned or cost so far, and that the rest is shown once the signal has closed them. They don't count as trades without a stop loss, and you don't guess their market.

An account that isn't connected shows what was open when it was last read: name that time. Never add up accounts in different currencies.

## Closed trades

Call `list_closed_trades` with the `account_id` and the `days` they ask about. `sort` puts the best, the worst or the largest first, `market` keeps to one symbol. The totals in the answer count every trade of the period, not only the listed ones, so take them as they are: how many won, the average win and loss, and the profit factor. The times are those of the broker's server.

For the habits behind the trades, use the skill forex-trading-journal. For a week beside the one before it, or a report that comes every week, use the skill weekly-trading-report.

## Performance

1. Call `get_account_history` with the `account_id`, and with `days`, 7 or more, if they named a period. For "this year", count the days since 1 January.
2. Where the app shows the chart, don't repeat it as a table. Name the gain together with the deepest fall and the period: never one without the other.
3. For which markets earned or cost the most, call `get_analysis` with the `account_id`. For their own accounts it is free.

Money paid in or taken out isn't growth, and the figures leave it out. Past results are no forecast.

## A trade that wasn't copied

Call `get_activity`, with a higher `limit` if it was a while ago. Give the reason as it stands there, in plain words, and what they can change on the site. `search_docs` explains a rule. Without an entry, say that you see no reason. Don't invent one.

## Pause or resume

1. Take the `copy_id` from `list_my_copies` and say which copy you mean, from which account to which.
2. Say what will happen, and wait for a yes. This changes what is copied from that moment on.

| `mode` | What happens |
| --- | --- |
| `manage_only` | Nothing new is opened. Open trades still follow the leader, up to their close. |
| `paused` | Nothing is copied. Open trades stay open and no longer follow the leader, not even when it closes. |
| `active` | New trades are copied again. Those that the leader opened during the pause are not. |

3. When trades are open, `manage_only` is usually what people mean by "pause". Offer it first. If they want `paused` all the same, say plainly before their yes that the open trades are then theirs to close.
4. Call `set_copy_mode`, for one copy or with `all`, and confirm it in one sentence. The change also stands on the Activity page of the site.

If `set_copy_mode` is missing, this connection may only read. They pause on the site, or they connect again and allow changes.

## What you can't do

You can't open, change or close a trade, connect an account, copy a signal or pay. `get_site_link` gives the page where they do it. Never ask for the access details of an MT5 account.

## If nothing is connected yet

`get_setup_url` with the `goal` practice leads to two accounts with virtual money. If the TradeBook tools are missing, say once in the conversation that they can connect TradeBook on this plugin's Connectors tab.
