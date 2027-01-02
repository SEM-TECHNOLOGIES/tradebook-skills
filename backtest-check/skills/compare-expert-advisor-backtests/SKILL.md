---
name: compare-expert-advisor-backtests
description: Put the MT5 Strategy Tester reports of two or more Expert Advisors side by side, over the same years and at the same depth of fall, and see whether they lose in the same weeks. Use when someone asks which EA or which version held up better, whether two EAs go together, or how several EAs would have done on one account.
---

# Compare the backtests of several EAs

Two reports side by side mislead. They cover other years, another risk and another deposit. So bring them to the same period and the same fall first.

Calculate with code of your own, in your workspace, and never by estimating. If you can't do that here, say so and stop. The files stay in the chat: don't send them anywhere. This works without an account.

## 1. Check each one by itself

Take every report through the skill mt5-backtest-report-check first, for its figures and its verdicts. It also says how to read the file. The form of the answer is the one below. If one of them stands on made-up prices, leaves out its costs or rests on a handful of trades, say that before any comparison: its figures aren't worth as much as the others'. If one lost its account, it is out. Say so, and compare the others.

## 2. The same period

It begins with the later one of the first trades and ends with the earlier one of the days on which the tests ended. That day stands at the top of each report. Leave out everything else. With less than a year in common, say that it is too little for a comparison and show only what each one did by itself.

## 3. The weeks

A week goes from Monday to Sunday. Its result is the balance at its end ÷ the balance at its start, minus 1. A week without a trade counts as 0 here, because the other EA may have traded in it. One that spans two years counts to the later year, if the period reaches into it.

If the orders of an EA don't grow with its account, as the skill mt5-backtest-report-check defines it under Luck, take the amount of money of each week ÷ the deposit instead, and say so.

## 4. The same fall

Multiply all weeks of an EA by one number, so that its deepest fall within the period comes to 20%. Find the number by trying.

The weeks know closed trades only. So look at "Equity Drawdown Relative" in each report first. Is it deeper by 12 points or more than the deepest fall of the balance in the same report? Then this EA carries its losses in open trades, and its weeks look far too smooth. Its number is then 20 ÷ that figure of the report. Its weeks will fall by far less than 20%, and that is right: the rest stood in open trades. The figure is from the whole test, also if the period is shorter.

Do that for each EA, and compare then:

- the gain a year: what the weeks come to one after the other, spread over the years of the period
- the years that ended with a loss
- the longest time without a new high, also one that hadn't ended when the test did

That answers who earned more for the same pain. Show the number of each EA too. From 3 on, say that the test never had such a size, and that margin or the broker's largest order may not allow it.

## 5. Do they lose together?

- **The correlation of their weeks:** near 0 they go their own ways, near 1 they are the same trade twice.
- **The ten worst weeks** of the first one, added up, and what the second did in the same weeks. Then the other way round. That is easier to understand than a correlation.
- **Both on one account,** each at half of the size that step 4 gave it: add up the halves week by week, and give the gain a year and the deepest fall beside those of each one alone. With three EAs take a third of each. Here too only closed trades count, so with an EA that carries its losses in open trades this fall is too small. Say so.

An example to compare your code with: at the size from step 4, one EA had weeks of +2, −3, +1 and +4 percent, the other −1, +2, 0 and +1. With half of each, one account has weeks of +0.5, −0.5, +0.5 and +2.5: 3.0% in all, with a deepest fall of 0.5%. The first one alone gained 3.9% and fell by 3.0%.

## 6. Answer

- One table with a row for each EA: the closed trades of the period, its number, the gain a year at a fall of 20%, losing years, the longest time without a new high, and what its check called serious. Above it the period they have in common.
- Then one or two sentences on how they go together.
- The one with the better past isn't the better one tomorrow. If they tried many versions of one EA, the best of them is also the luckiest. Ask how many there were, and say that a period which none of them has seen decides.
- Say "backtest", never "return" or "profit made", and don't tell them to trade one of them.
