---
name: weekly-trading-report
description: Report how the user's own MT5 trading accounts on TradeBook did in the last 7 days beside the 7 days before, with the best and the worst trade, missed trades and whatever needs them, and offer it every week by itself. Use when someone wants a weekly trading report, asks how their week went, or when such a weekly job begins.
---

# Your trading week

This report only reads. It changes nothing, and it gives no advice to trade.

## The report

1. Call `list_my_accounts`, `list_my_copies`, `list_open_trades`, and `get_activity` with `limit` 50.
2. For every account call `list_closed_trades` with its `account_id`, `days` 7, `sort` best and `limit` 1, and once more with `sort` worst. Each answer holds the totals of these 7 days and those of the 7 days before: take them as they are and don't add up single trades. If the earlier ones are missing, call it with `days` 14 and take the totals of the 7 days off.
3. Write it short enough to read on a phone, in this order:
   - **What needs them.** An account that isn't connected, with the reason and the page that `list_my_accounts` or the activity names for it. A copy that is paused and why, a copy that missed trades for lack of margin, an open trade without a stop loss (one that comes without a market doesn't count). If nothing does, one sentence says so.
   - **Each account.** The result after costs, the number of closed trades and how many won, beside the same for the 7 days before. Keep to the account's own currency and never add up accounts in different ones. Practice accounts come last, and you say that they are.
   - **The best and the worst trade** of each account, with market, direction, size, day and result. A trade without a market belongs to a signal that is tried for free: it is shown in full once the signal has closed everything there.
   - **What was not copied,** with the reason as it stands in the activity. If its 50 entries don't reach back 7 days, say from which day on they do.
4. An account that isn't connected may have trades that nobody has read yet. Say so beside its figures, and give them without a currency if the answers name none.

A week is short: say what happened and draw no trend from it. Past results are no forecast. For the habits behind the trades, use the skill forex-trading-journal.

## Every week by itself

After a report, if this app can repeat a job on a fixed day, offer once to do it every Monday at 9 am. Begin only after their yes. They may choose another day or hour.

Such a job starts without this conversation, so its text has to say everything: "Every Monday at 9 am, show me how my trading accounts did in the last 7 days with TradeBook: each one beside the 7 days before, my best and my worst trade, trades that were not copied and why, and what needs me. Only read, change nothing, and don't ask me anything." Add what they decided here, such as some accounts only, the language or the time zone.

If the app can't repeat a job, say so and give them that text to send each week. They can change or stop the job whenever they like.

## When the weekly job begins

Nobody may be there to answer, so don't stop for a question. Never call `set_copy_mode` in it. Say what needs a look and why, and leave the decision to them: `get_site_link` gives the page where they do it. If something can't be read, name it and finish the rest.

If the TradeBook tools don't answer at all, say only that there is no report this time, and that TradeBook has to be connected again on this plugin's Connectors tab.

## If no account is connected yet

`get_setup_url` with the `goal` own leads to the page where they connect one. Reading is all that this report needs.
