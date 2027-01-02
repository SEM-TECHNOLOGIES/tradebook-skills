---
name: forex-margin-calculator
description: Work out the margin that a forex, gold or index trade blocks on an account, the free margin and margin level after it, and how far the price can go before the broker closes trades by itself. Use when someone asks about margin, leverage, a margin call or a stop out, or why MetaTrader says there is not enough money.
---

# Margin and leverage

Margin is the part of the account that the broker holds back while a trade is open. It isn't a cost, and it isn't the risk. Leverage only changes how much is held back. What a trade can lose depends on its size.

This works in any chat, without an account.

## 1. What you need

Take what they have said and ask for the rest in one message: the symbol and its price, the lots, the leverage, the balance with its currency, and the trades that are open already. For the last figure below also the broker's stop out level, such as 50%. If only the open trades or this level are missing, don't wait for them: calculate as if nothing else were open and with 50%, and say so.

MetaTrader 5 shows balance, equity, margin, free margin and margin level in one line on the **Trade** tab. With the TradeBook tools and the account connected there, `list_my_accounts` has the balance and the equity, and `list_open_trades` the open trades.

## 2. Calculate

| Market | Margin | In which currency |
| --- | --- | --- |
| Currency pairs | lots × 100,000 ÷ leverage | the first one of the pair |
| Gold, indices, oil, shares | lots × contract size × price ÷ leverage | the one of the price |

Turn it into the currency of the account. Then:

- **Free margin** is the equity minus the margin of all open trades.
- **Margin level** is the equity ÷ the margin × 100%.
- **Room until the stop out** is the equity minus the margin × the stop out level. So much can the open trades lose together before the broker begins to close them, usually the largest loss first.
- **The same as a distance in the price,** for a single trade: the room ÷ (lots × contract size × the rate into the account's currency).

Brokers often ask for more than the leverage of the account suggests. For gold, indices and shares many take a fixed share of the value, whatever the leverage, and some raise it before the news and the weekend. It stands under Market Watch, right-click the symbol, Specification. If MetaTrader's own figure differs from yours, MetaTrader's counts, and the reason stands there.

A buy and a sell in the same symbol block less at most brokers than the two would alone. How much less differs, so look at MetaTrader's figure instead of adding them up.

Compare with these:

- 1 lot of EURUSD at 1.10 with 1:100: 100,000 ÷ 100 = 1,000 euros, which is 1,100 dollars.
- 0.50 lots of USDJPY with 1:30: 50,000 ÷ 30 = 1,666.67 dollars.
- 0.10 lots of gold at 4,000 dollars with 1:20: 0.10 × 100 × 4,000 ÷ 20 = 2,000 dollars.
- Equity 5,000 dollars, margin 1,100, stop out at 50%: 3,900 dollars of free margin, a margin level of 454.5%, and 4,450 dollars of room. With 1 lot of EURUSD that is 0.0445 in the price, or 445 pips.

## 3. "Not enough money"

MetaTrader says this, or "No money", when a new trade needs more margin than is free. The largest size that fits is the free margin ÷ the margin of 1 lot, rounded down. Say that this is the most the broker takes, and no size to aim for: the size comes from the risk, with the skill forex-lot-size-calculator.

## 4. Answer

- First the figure they asked for, then the working in one line, with the leverage and the price you used.
- Give the room until the stop out in the price too, so that they see how near it is.
- Say what leverage does and doesn't: with 1:500 the same trade blocks less than with 1:30, and loses exactly the same.
- Never suggest a larger size because there is margin left.
