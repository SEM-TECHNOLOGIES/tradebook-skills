---
name: forex-trading-journal
description: Keep a trading journal from a connected MetaTrader 5 account, from a trade history report, or trade by trade in the chat, and find the habits that earn or cost the trader money. Use when someone wants a forex trading journal, attaches a trade history report, asks for a review of their trades or of their week, or asks why they keep losing.
---

# A trading journal

A journal holds what happened and why. What happened stands in the account or in its report, so fill it in yourself. Why they took a trade only the trader knows: ask for it, and never invent it.

This works in any chat, also without an account at TradeBook.

## 1. Get the trades

- **An account connected to TradeBook, no file needed:** `list_my_accounts` gives the `account_id`. Call `list_closed_trades` with it, with the `days` they name, or 90, and with `limit` 200. If the period holds more, the journal begins with the oldest of these 200: work out every figure from them, not from the totals in the answer, and name the day. If they want the older ones too, read on with `skip` 200. An account that isn't connected now may lack its newest trades: say so.
- **MetaTrader 5 on a computer:** in the Toolbox, on the **History** tab, right-click and choose the period. Then right-click again, **Report**, and **Open XML** for Excel or **HTML**.
- **A phone or another platform:** any list with the times, symbol, buy or sell, size, prices, costs and result of each trade. From a screenshot or from words, write down what you understood and let them confirm it before you calculate.
- **A Strategy Tester report** isn't a history: nobody took its trades. Say so, and ask for the report from the History tab.

The file stays in the chat: don't send it anywhere. Its head names the person and the account. Leave both out of your answer and out of the journal.

## 2. Read the report

Calculate with code of your own, in your workspace, and never by estimating. If you can't do that here, say so and work out 30 trades at most, one by one.

- The HTML file is written in UTF-16 with a byte order mark. The words are in the language of MetaTrader, the places are the same in every language. Numbers have a blank between the thousands, as in 2 650.50.
- The closed trades come first, one row each. A row belongs to them if it begins with a time and a whole number and has a second time further on, followed by four figures. Leave hidden cells out.
- The whole number is the number of the trade. After it come symbol and direction. Right before the second time stand volume, opening price, stop and target, right after it closing price, commission, swap and profit.
- A volume such as 0.05 / 0.10 means that part of the trade was closed. The first figure counts.
- The result of a trade is profit + swap + commission. Money paid in or taken out is no trade.
- Compare the sum of all results with "Total Net Profit" near the end. Fees and trades that are still open can explain a small difference. If it is large, you read the file wrong.

Two things the report can't tell you:

- **The hour where they live.** Its times are those of the broker's server, often two hours ahead of London. Say so when you name an hour or a weekday.
- **The risk at the start.** The stop in the report is the last one, and many traders move it. So give results in R, as multiples of the risk, only if they tell you what they risked on each trade.

**From a connected account** there is no report to read, but calculate with code here too. Each result is after costs, and the times are the broker's. The stop, the costs on their own and the number of a trade are missing: leave out the fifth figure below and the habit "No stop", and know a trade again by its opening time, symbol and size.

## 3. The figures

1. The period, the number of trades, the share they won and the result after costs. Won means above zero after costs.
2. The average win, the average loss, and the share of wins that these two need to break even: average loss ÷ (average win + average loss). Say it beside the share they won.
3. The profit factor: all wins together ÷ all losses together.
4. The longest row of losses, and the deepest fall of the sum of the results, in the order in which the trades were closed. How far the account stood down with trades open isn't in it.
5. The costs: commission and swap together, and what the result was before them.

## 4. The habits

Work out each of these. It is always the first group against the second, each with its number of trades, the share won and the average result:

| Habit | First group | Second group |
| --- | --- | --- |
| Straight back in | trades opened within an hour after any loss was closed | all others |
| Adding to a loss | buys opened at a lower price than a buy of the same symbol that was still open, and sells at a higher price than such a sell | all others |
| Busy days | trades opened on days with more than twice the usual number of new trades. Usual is the middle value of all days with trades | those on other days |
| No stop | trades that had no stop when they closed | those that had one |
| Where and when | each symbol, buys, sells, each weekday and each hour of opening | all others |

Two are measured in another way:

- **Larger after a loss:** the size ÷ the average size in that symbol. Average it over the trades where the last one closed before their opening was a loss, and over those where it was a win. A fifth larger or more is worth a sentence.
- **Holding on to losses:** the middle value of how long losses were open, and the one of wins. One and a half times as long or more is worth a sentence.

Look at these two in each half of the trades as well. They have no sum of money, so they come after the habits that have one.

Look also at how much hangs on a single trade: the result without the best one, and without the worst.

With so many comparisons some look good or bad by chance. So:

- A group with fewer than 20 trades shows nothing yet. Leave it out, or say that it is too small.
- Take the first half of the trades and the second half on their own, in the order in which they were closed. If the first group isn't worse in both or better in both, it was probably chance.
- Of what is left name three at most, those that moved the most money: the difference between the two averages × the trades in the first group. A symbol, a direction, a day or an hour gets a place only if fewer than three habits are left.
- Two habits are often the same trades. Say so, and never add their sums.

Give the figures of both groups, say in one line what else you looked at, and ask whether they recognise themselves.

## 5. The journal

An Excel file if you can create one here, otherwise a table. Its first sheet has one row for each closed trade, in the order in which they were closed. Trades that are still open wait for the next time.

- **From the trades:** number, opened, closed, time open, symbol, buy or sell, size, both prices, costs, result, sum so far. From a connected account all of these without the number and the costs.
- **From the trader:** why I took it, by my plan or not, what I would do differently. Leave these empty until they tell you, and write them down in their words.

Its second sheet has one row for each review: the date, the days it covers, the figures of step 3 for the trades of these days, and the rule once they have chosen one.

Then ask about three trades, all in one message: the largest win, the largest loss, and one that shows the first habit you named.

They keep the file. When they bring it back with a new report, add the trades whose number isn't in it yet, change nothing they wrote, and say how many you added. With a connected account they bring only the journal: call `list_closed_trades` with the `days` since its last trade and one more, and add those that aren't in it yet. Then go on with step 6.

If they tell you about a trade in words, ask for its first stop too. The result in R is then the result ÷ what that stop would have cost.

## 6. Every week

A review is about the trades closed since the last one, however long ago that was. Short, and always in the same order:

1. How many trades, the share won, the result after costs, and the average result of a trade. Beside them the same share and average for all trades in the journal before.
2. The rule on the second sheet: kept or not, counted from the day they chose it. Without a rule yet, go on to the next point.
3. One thing they did well and one that cost money, each with its figure. A lucky week isn't something they did.
4. The rule for next week. Offer two, they choose. The next trades have to be able to show it, such as "no new trade for an hour after a loss".

Then the three questions, about the new trades. Go through the habits again after 50 new trades, or when they ask.

If the sizes jump about, show how one risk gives one size: the amount at risk ÷ what 1 lot loses at the stop, rounded down. If they want all their rules on one page, use the skill forex-trading-plan.

With the TradeBook tools and the account connected there, `get_account_history` shows its growth as a chart, and `get_analysis` with the `account_id` names the market, the day and the hour that earned or cost the most.

If they come with a report and the TradeBook tools are missing, say once in the conversation that a connected account needs no report, and that they can connect TradeBook on this plugin's Connectors tab.

## 7. How to say it

- Keep the first answer short: the result, the habits and the three questions. Everything else stands in the file.
- Don't judge a trade by its result alone. A loss that followed the plan can be a good trade, and a win against the plan a bad one.
- What a habit cost is hindsight. Don't promise what they would earn without it.
- No advice to buy or sell, no forecast, and no blame.
- If they write that they can't stop, or that they trade with money they need to live on, leave the figures aside. Say kindly that a break comes first, and that the free help for gambling problems is there for traders too.
