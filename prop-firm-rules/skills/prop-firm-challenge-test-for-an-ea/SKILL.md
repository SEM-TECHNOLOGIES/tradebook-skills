---
name: prop-firm-challenge-test-for-an-ea
description: Take the MT5 Strategy Tester report of an Expert Advisor and count how many prop firm challenges it would have passed and how many it would have broken, begun day after day through the test, at its own size and at others. Use when someone asks whether their EA could pass a prop firm challenge, or which size fits the firm's limits.
---

# Would this EA have passed the challenge?

One backtest holds hundreds of challenges, because one could have begun on nearly any of its days. Count them all, instead of looking at the best stretch.

Calculate with code of your own, in your workspace, and never by estimating. If you can't do that here, say so and stop. The file stays in the chat: don't send it anywhere. This works without an account.

## 1. What you need

- **The report.** In MetaTrader 5: Strategy Tester, right-click the **Backtest** tab, **Report**, **HTML**. The history of an account won't do, and neither does a screenshot.
- **The firm's rules,** from its own website: the profit target, the limit of the day and what it is counted from, the limit of the whole account and whether its line follows the highest balance, the fewest days with trades, and a time limit if there is one. All in percent of the starting size.
- **Whether the firm allows this EA at all.** Look that up first, unless they have done it already. If it doesn't, say so and stop, because the rest doesn't matter then.

## 2. Read the report

- MetaTrader writes UTF-16 with a byte order mark. It doesn't close every row and cell of its tables, so cut the text at each start of a row and of a cell. Numbers have a blank between the thousands, as in 41 473.00.
- The words are in the language MetaTrader was set to. The places are the same in every language.
- The table of deals is the last one. A row belongs to it if it starts with a time and a whole number and has at least 12 cells: time, deal, symbol, type, direction, volume, price, order, commission, swap, profit, balance, comment.
- The rows without a symbol before the first trade are the deposit, and the balance after them is the start.
- The change of a row is its balance ÷ the balance of the row before, minus 1. So the costs of opening are in it too.

Compare the last balance with the start plus "Total Net Profit". If they differ, you read the file wrong.

Did the size of the orders follow the account? Orders are the rows with the direction in. Compare the average lots of their last third with those of the first third. They didn't follow it if the account grew by 50% or more and they grew by less than 15% of this (account +200%, orders less than +30%), or if the account shrank by half or more and they didn't shrink by a quarter. Then the change of a row is its amount of money ÷ the deposit, and in step 2 below it is added, as points, instead of multiplied. Orders that are three times as large at the end always count as following it.

## 3. Count

1. **Where one begins:** on every day on which the test opened a trade while none was open at the start of that day. Add up the volume of the rows with the direction in, and take away the others. If fewer than 30 such days are found, begin on every day with a trade and say that the first results may come from older trades.
2. **The account** starts at 100. For each row from that day on, multiply it by (1 + the change × the size). The size is 1 for the test as it is.
3. **Before the first row of a new day** note where the account stands: the limit of the day counts from there. Days are those of the report's times.
4. **After each row,** in this order:
   - At or below the start of this day minus the limit of the day: broken by the day. If the firm takes the limit in percent of the day's start, take it that way here.
   - At or below the line of the whole account: broken by the account. A static line is 100 minus the limit. A trailing one is the highest balance so far minus the limit.
   - At or above 100 plus the target, and with at least the fewest days with trades: passed. Days with trades are those on which one was opened, unless the firm counts them in another way.
5. **With a time limit,** a challenge that has neither passed nor broken when its days are over ran out of time.
6. **If the test ends first,** the challenge is still open.

The result is four shares of all challenges begun, which add up to 100%: passed, broken by the day, broken by the account, and still open. With a time limit there is a fifth, out of time. Beside them goes the middle value of the calendar days from the day one began to the day it passed. Then the same shares and the same middle value for the sizes 0.5, 0.75, 1.5 and 2. At a smaller size more of them are still open, because each one takes longer. Say that, or it looks like a failure.

## 4. Compare with this

Try your code on a small case first. Target 8%, limit of the day 5% and limit of the account 10%, both of the starting size, a static line, no fewest days. Nine days with one trade each, opened and closed on that day: +3, +2, −1, +5, −6, +2, +4, +4 and +3 percent.

- Begun on day 1, it stands at 109.2 on day 4 and has passed.
- Begun on day 2, 3, 4 or 5, it is broken by the day on day 5.
- Begun on day 6, it stands at 110.3 on day 8 and has passed.
- Begun on day 7, it stands at 108.2 on day 8 and has passed.
- Begun on day 8 or 9, it is still open at the end.

So three of nine passed, four were broken by the day and two are still open: 33%, 44% and 22%. At half the size only the one begun on day 1 passes, on day 9 at 108.2, and the other eight are still open.

## 5. What the report doesn't show

- **How the test itself ended.** An EA can pass many challenges on its way to losing everything. A made-up one that doubled its size after each loss passed 56% of them, and its account was gone after fourteen months. So if the test lost most of the account, or the sizes grow after losses, say that before any share.
- **Open losses.** The report holds a result only when a trade is closed. The firm counts open trades too, so in truth more of them would have broken, never fewer. Compare "Equity Drawdown Relative" with the deepest fall of the balance. If it is deeper by 12 points or more, this EA carries its losses in open trades. Then say before any share that the shares are far too good, because the firm would have seen what the report hides.
- **The challenges overlap.** Three hundred of them aren't three hundred separate tries, and one good year can carry them. An EA that truly passes 60 of 100 showed anything from 39 to 81 when we tested it on thirty made-up stretches of six years each. So show, at the size of the test, the share that passed for each year in which they began, out of all that began then. Don't read much into ten points more or less.
- **The sizes.** Very large orders late in the test don't matter here, because every challenge begins again at the size of the firm's account.
- **The prices.** "History Quality" says how many were real. On made-up prices, or without commission, every share is too good.
- **It is a backtest,** worked out with hindsight. It says what would have been, not what the next challenge brings.

## 6. Answer

- One sentence first, such as: "Of 412 challenges begun in these six years, 36% would have passed at the size of the test, 39% would have broken the limit of the day, 20% the one of the account, and 5% were still open when the test ended."
- Then the table of the sizes, the share for each year, and those points of step 5 that apply.
- The size at which most of them pass isn't the one for the account that comes after it. There is no target there, only the limits. Say so if they ask for the best size.
- Never say that the EA will pass, and don't advise buying a challenge.

TradeBook has no connection with any prop firm, and none has approved it. Never say or suggest that one has.
