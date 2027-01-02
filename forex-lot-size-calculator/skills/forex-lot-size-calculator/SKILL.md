---
name: forex-lot-size-calculator
description: Work out the lot size of a forex, gold, index or CFD trade from the balance, the risk and the distance to the stop loss. Use when someone asks for a lot size or a position size, how much a trade would lose at its stop, or what pips are worth at their size.
---

# Work out a lot size

The answer is the largest size that loses no more than the person asked for when the stop is hit. It is arithmetic on their numbers. Whether to take the trade is theirs to decide.

This works in any chat, without an account.

## 1. Four numbers

Take what they have said already and ask for the rest in one message:

- **Balance,** with the currency of the account
- **Risk,** in percent of the balance. An amount of money is fine too: amount ÷ balance × 100 is the percentage.
- **Symbol**
- **Stop:** the entry and the stop price, or the distance between them

Never choose the risk for them. If they don't know, show the size at 0.5%, 1% and 2% and let them pick.

## 2. The stop as a price distance

| Symbol | Distance | Units in 1 lot |
| --- | --- | --- |
| Currency pairs such as EURUSD | 10 pips are 0.0010, so 30 pips are 0.0030 | 100,000 |
| Pairs with the yen such as USDJPY | 10 pips are 0.10, so 40 pips are 0.40 | 100,000 |
| Gold (XAUUSD) | in dollars. People mean different things by pips of gold, so ask | usually 100 |
| Silver, oil, indices and others | in the units of the price | differs from broker to broker |

For anything but a currency pair, ask for the contract size. In MetaTrader 5 it stands under Market Watch, right-click the symbol, Specification. Until they have looked, show the result for one contract size as an example, 100 for gold or 1 for an index, and say that it changes with it.

## 3. The currency

The loss arises in the second currency of the pair: in yen for USDJPY, in dollars for XAUUSD. If the account is kept in another currency, you need the value of one unit in the account's currency. With USDJPY at 150 and an account in dollars that is 1 ÷ 150. Look the rate up or ask for it, and say which rate you used.

## 4. Calculate

If the TradeBook tools are there, call `calculate_lot_size` with `balance`, `risk_percent` and `stop_distance`. Add `contract_size`, `quote_to_account_rate`, `lot_step` and `min_lot` where they differ from 100,000, 1, 0.01 and 0.01.

Without the tools:

1. The loss of 1 lot is the stop distance × the units in 1 lot × the rate.
2. The size is the balance × the risk in percent ÷ 100 ÷ the loss of 1 lot, rounded down to 0.01.
3. The loss at the stop is the size × the loss of 1 lot.
4. What a number of pips is worth is their distance × the units in 1 lot × the rate × the size.

Always round the size down. If you can calculate with code, let it do the arithmetic. Then calculate back: the loss at the stop may not be more than the risk. A slip by one zero is the usual mistake, so compare with these:

- 10 pips are worth 100 dollars with 1 lot of EURUSD, and 33.33 dollars with 0.50 lots of USDJPY at 150.
- 5,000 dollars, 1%, EURUSD, 30 pips: 50 ÷ (0.0030 × 100,000) = 0.1667, so 0.16 lots. The stop costs 48 dollars.
- 3,000 dollars, 1%, gold, a stop 6 dollars away: 30 ÷ (6 × 100) = 0.05 lots. The stop costs 30 dollars.
- 200 dollars, 1%, EURUSD, 50 pips: 2 ÷ (0.0050 × 100,000) = 0.004, and that lot doesn't exist. The smallest, 0.01, would cost 5 dollars at the stop, 2.5% of the balance.

## 5. Answer

- The size and what it costs come first: "0.16 lots. If the stop is hit, you lose about 48 dollars, which is 0.96% of your balance." Then the working in one line, with the contract size and the rate you used.
- If even the smallest lot risks more than they asked for, say so with its percentage. Don't round up.
- Close with one sentence: spread, commission and slippage come on top, and a stop can be filled at a worse price.

Don't suggest a direction, an entry or a target, and don't call a trade safe.

The skill xauusd-gold-lot-size-calculator goes further for gold, silver, oil and indices. What pips or a trade between two prices come to in money is in the skill forex-pips-calculator, what the trade blocks of the account in the skill forex-margin-calculator, and what a row of such losses does to it in the skill risk-per-trade-and-losing-streaks.

Do they copy this trade to other accounts of theirs? With the TradeBook tools, `simulate_copy` shows what it becomes there. Other rules hold for a copy: it is rounded to the nearest step, and raised to the smallest lot unless they choose to skip it.
