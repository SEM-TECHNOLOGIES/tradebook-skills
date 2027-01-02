---
name: xauusd-gold-lot-size-calculator
description: Work out the lot size for gold (XAUUSD), silver, oil, an index such as US30 or NAS100, or another CFD, where 1 lot holds something else at each broker and pips mean something else to each trader. Use when someone asks for a lot size on anything but a currency pair, or what a move in gold is worth at their size.
---

# Lot size for gold, silver, oil and indices

Currency pairs are alike at nearly every broker. Gold, silver, oil and indices aren't. Two things differ, and each can put the answer wrong by ten times: what 1 lot holds, and what people call pips or points. Settle both first. The rest is one line of arithmetic.

This works in any chat, without an account. Never choose the risk for them, and give no opinion on the trade.

## 1. What 1 lot holds

| Market | Often | A move of 1.00 in the price, with 1 lot |
| --- | --- | --- |
| Gold, XAUUSD | 100 ounces | 100 dollars |
| Silver, XAGUSD | 5,000 ounces | 5,000 dollars |
| Oil, such as USOIL or XTIUSD | 1,000 barrels, at some brokers 100 | 1,000 or 100 dollars |
| Indices, such as US30, NAS100 or GER40 | 1, at some brokers 10 or more | 1 or 10, in the currency of the index |
| Bitcoin, BTCUSD | 1 coin | 1 dollar |

"Often" isn't "always". In MetaTrader 5 on a computer it stands under Market Watch, right-click the symbol, Specification: the contract size, and with it the smallest volume and the volume step. Ask them to look, because for an index nobody can know it from outside. Until they have, calculate with the usual figure, say that you did, and say how the result changes: half the contract size, twice the lots.

Letters behind a symbol, such as XAUUSDm or XAUUSDc, belong to a special type of account, often a micro or a cent one. Ask for its specification before you calculate.

## 2. The stop, as a distance in the price

People say "50 pips on gold" and mean 5 dollars, 50 cents or 50 dollars. So ask for the entry and the stop as prices, or say how you understood it: "50 pips, so 5 dollars in the price, is that right?" For an index, ask whether one point is 1.0 of the price.

## 3. Calculate

1. The loss of 1 lot at the stop is the distance × the contract size × the rate. The rate turns the currency of the price into the one of the account: 1 for gold in an account in dollars. GER40 is priced in euros, so an account in dollars needs the price of EURUSD. Look it up or ask for it, and say which one you used.
2. The size is the balance × the risk in percent ÷ 100 ÷ the loss of 1 lot, rounded down to the broker's step. For an index the step is often 0.1 or 1 instead of 0.01.
3. The loss at the stop is the size × the loss of 1 lot. It may not be more than the risk.

If the TradeBook tools are there, call `calculate_lot_size` with `balance`, `risk_percent`, `stop_distance` and `contract_size`, and with `quote_to_account_rate`, `lot_step` and `min_lot` where they differ from 1, 0.01 and 0.01.

Compare with these:

- 10,000 dollars, 1%, gold, a stop 8 dollars away, 100 ounces a lot: 100 ÷ (8 × 100) = 0.125, so 0.12 lots. The stop costs 96 dollars.
- 2,000 dollars, 1%, US30, a stop 150 points away, 1 dollar a point, steps of 0.1: 20 ÷ 150 = 0.133, so 0.1 lots. The stop costs 15 dollars.
- 5,000 dollars, 1%, GER40, a stop 60 points away, 1 euro a point, EURUSD at 1.10: 50 ÷ (60 × 1.10) = 0.757, so 0.75 lots. The stop costs 49.50 dollars.
- 500 dollars, 1%, gold, a stop 10 dollars away: 5 ÷ 1,000 = 0.005, and that lot doesn't exist. The smallest, 0.01, would cost 10 dollars at the stop, 2% of the balance.

Gold at a glance, with 100 ounces a lot: a move of 1 dollar in the price is 1 dollar with 0.01 lots, 10 dollars with 0.10 and 100 dollars with 1.00.

## 4. Answer

- The size and what it costs come first, then the working in one line, with the contract size you used and where it came from.
- If even the smallest lot risks more than they asked for, say so with its percentage. Don't round up.
- Close with what is special here: gold and indices can open with a gap after the weekend or jump at the news, so a stop can be filled at a worse price. Spread, commission and the interest for open nights come on top.

What the trade blocks of the account is in the skill forex-margin-calculator.
