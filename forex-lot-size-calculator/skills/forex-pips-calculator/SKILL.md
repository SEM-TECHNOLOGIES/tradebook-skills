---
name: forex-pips-calculator
description: Work out what pips are worth at a lot size in the currency of the account, how many pips lie between two prices, and what a trade won or lost in money. Use when someone asks what pips are, what they are worth in dollars or euros, what a trade between two prices came to, or how many pips it takes for an amount of money.
---

# What pips are worth

How many pips, and what they come to in money. It is one line of arithmetic with one trap, the currency. Whether to take a trade is theirs to decide.

This works in any chat, without an account.

## 1. What pips are

| Symbol | 10 pips | For example |
| --- | --- | --- |
| Currency pairs such as EURUSD | 0.0010 | from 1.10000 to 1.10250 are 25 pips |
| Pairs with the yen such as USDJPY | 0.10 | from 150.000 to 150.400 are 40 pips |
| Gold, silver, oil, indices | people mean different things by them | calculate with the distance in the price |

MetaTrader counts in points, and a point is the last digit it shows. With 5 or 3 digits after the dot 10 pips are 100 points, with 4 or 2 digits they are 10 points. That holds for the pairs that fit neither row too. The spread under Market Watch is in points: 12 there are 1.2 pips.

## 2. What you need

The symbol, the size in lots, the number of pips or the two prices, and the currency of the account. Take what they have said and ask for the rest in one message. If only the currency of the account is missing, calculate in dollars and say so.

## 3. Calculate

1. **Pips between two prices:** the difference ÷ 0.0001, or ÷ 0.01 for a pair with the yen.
2. **Their worth in the second currency of the pair:** the difference in the price × 100,000 × the lots. With 1 lot, 10 pips of EURUSD are 100 dollars and 10 pips of USDJPY are 10,000 yen.
3. **Their worth in the currency of the account.** Is it the second one of the pair? Then nothing changes. Is it the first one? Then ÷ the price of the pair. Is it neither? Then × what one unit of the second currency is worth in it: for GBPJPY and an account in dollars that is ÷ the price of USDJPY. Look the rate up or ask for it, and say which one you used.
4. **What a trade came to:** the closing price minus the opening price for a buy, and the other way round for a sell. Then × 100,000 × the lots, and into the currency of the account as above, at the rate of the moment it was closed. For gold take what 1 lot holds instead of 100,000, usually 100 ounces. For the others it differs from broker to broker, see the skill xauusd-gold-lot-size-calculator.
5. **How many pips it takes for an amount of money:** the amount ÷ what 10 pips are worth at their size, × 10.

What 10 pips are worth in dollars, with the rates as examples:

| Pair | 1.00 lots | 0.10 lots | 0.01 lots |
| --- | --- | --- | --- |
| EURUSD, GBPUSD and every other pair that ends in USD | 100.00 | 10.00 | 1.00 |
| USDJPY at 150 | 66.67 | 6.67 | 0.67 |
| USDCAD at 1.40 | 71.43 | 7.14 | 0.71 |
| USDCHF at 0.80 | 125.00 | 12.50 | 1.25 |
| EURGBP, with GBPUSD at 1.30 | 130.00 | 13.00 | 1.30 |

Compare with these too:

- 25 pips with 0.30 lots of EURUSD: 0.0025 × 100,000 × 0.30 = 75 dollars. In an account kept in euros, with EURUSD at 1.10, that is 75 ÷ 1.10 = 68.18 euros.
- 0.20 lots of GBPJPY, sold at 195.40 and closed at 194.80: 60 pips, and 0.60 × 100,000 × 0.20 = 12,000 yen. With USDJPY at 150 that is 80 dollars won.
- 0.05 lots of gold, bought at 4,000.00 and closed at 4,012.50: 12.50 × 100 × 0.05 = 62.50 dollars won.
- 100 dollars with 0.20 lots of EURUSD: 10 pips are 20 dollars, so it takes 50 pips.

The usual mistake is a slip by ten, between pips and points or between 0.10 and 1.00 lots. So hold your result against the table before you answer.

## 4. Answer

- The amount comes first, then the working in one line with the rate you used: "25 pips with 0.30 lots of EURUSD are 75 dollars."
- Add what 10 pips are worth at their size. With that they can go on by themselves.
- In a closed trade the spread is already in the two prices. Commission and the interest for open nights aren't, so say that they come on top. With the TradeBook tools and the account connected there, `list_closed_trades` has the result after all costs.
- For a trade that isn't open yet, name what the stop would cost beside what the target would bring, if they have given both. Which size fits their risk is in the skill forex-lot-size-calculator.
- Don't suggest a direction, an entry or a target.
