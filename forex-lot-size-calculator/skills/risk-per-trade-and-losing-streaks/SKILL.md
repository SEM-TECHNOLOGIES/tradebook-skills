---
name: risk-per-trade-and-losing-streaks
description: Show what a row of losing trades does to an account at 0.5%, 1%, 2% or any other risk per trade, how often such a row comes, and what it takes to get back. Use when someone asks how much to risk per trade, how many losses in a row their account can take, or about drawdown or the risk of ruin.
---

# What a row of losses does

Nobody can tell how the next trades end. What a row of losses costs and how often such rows come is arithmetic. Show it, and let them choose their risk. Never choose it for them.

This works in any chat, without an account.

## 1. What a row costs

Each loss takes its share of what is left. After a number of losses in a row, the account stands at (1 − the risk) to the power of that number:

| Risk per trade | 5 losses | 10 losses | 20 losses |
| --- | --- | --- | --- |
| 0.5% | 2.5% down | 4.9% down | 9.5% down |
| 1% | 4.9% down | 9.6% down | 18.2% down |
| 2% | 9.6% down | 18.3% down | 33.2% down |
| 5% | 22.6% down | 40.1% down | 64.2% down |

With the same amount of money on every trade, instead of the same share, the losses add up: 10 losses at 1% of the start are 10% down.

## 2. What it takes to get back

The gain it needs is 1 ÷ (1 − the fall) − 1. After 10% down that is 11.1%, after 20% it is 25%, after 30% it is 42.9%, and after 50% it is 100%.

## 3. How often such a row comes

That depends on the share of trades they win and on how many they take. Take both from their own history, not from a guess. Of 100 traders with the same share of wins, so many see such a row at least once:

| Share won | 7 losses in a row, in 100 trades | 7 in 500 trades | 10 in 100 trades | 10 in 500 trades |
| --- | --- | --- | --- | --- |
| 40% | 69 | 100 | 20 | 71 |
| 50% | 32 | 86 | 4 | 21 |
| 60% | 9 | 39 | 1 | 3 |

For other figures count with code. Keep the chance of standing at no loss in a row, at one, at two and so on, and go through the trades one by one: a win sends everybody back to none, a loss moves them up by one, and whoever reaches the length you look for stays there.

In real life such rows come more often than this, because one bad day hits several trades. Trades that are open at the same time in markets that move alike, such as EURUSD and GBPUSD, can lose together. Count them as one.

## 4. How many losses until a limit

That is the logarithm of (1 − the limit) ÷ the logarithm of (1 − the risk), rounded up. An account is 10% down after 22 losses at 0.5%, after 11 at 1%, after 6 at 2% and after 3 at 5%.

In the account of a prop firm the nearer one of two limits counts, the one of the day or the one of the whole account. Each firm counts them in its own way, so ask for both, and say how many losses fit into one day.

## 5. Answer

- One table with their own figures: the risk they named, a lower one and a higher one. Then one sentence, such as: "At 2% a row of 10 losses takes 18% of your account, and with 40% of trades won, 20 of 100 traders see such a row within 100 trades."
- Don't say which risk is right, safe or enough. What they can bear, in money and in nerves, only they know.
- A smaller risk lets a losing idea live longer. It doesn't turn it into a winning one.
- If they write that they can't stop, or that they trade with money they need to live on, leave the figures aside. Say kindly that a break comes first, and that the free help for gambling problems is there for traders too.

The size for the risk they chose comes from the skill forex-lot-size-calculator.
