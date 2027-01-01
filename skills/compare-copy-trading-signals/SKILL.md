---
name: compare-copy-trading-signals
description: Compare the trading signals published on TradeBook by the results of their own accounts and by the backtest of the Expert Advisor behind them, losing years included. Use when someone looks for a signal to copy, wants to know which one is calmer or bolder, or asks for a signal's drawdown.
---

# Compare trading signals

The person chooses. Your part is to show the same facts for each signal, the weak ones too.

## 1. Find a few

- They don't know yet what they want: call `find_signals`. It asks how lively the signal may be, what comes first and the most it may cost, and names three that fit those answers.
- They want an overview: call `list_signals`.
- They name one: go to step 2.

Don't ask for their income, savings or plans.

## 2. Show each in the same order

1. Name and publisher. If the publisher is TradeBook's owner, say so.
2. The signal's own account: gain, deepest fall, days and trades. Say when it is a demo account, and when it is too young to tell anything.
3. The backtest: gain a year together with the deepest fall, at the risk level the signal trades at, and the years it covers.

The account and the backtest are two different things. Never add them up, and never call a backtest a return or a profit made.

## 3. The bad years

Call `get_signal_tests` for the signals they are thinking about. Show the years with a loss and what another risk level would have done. Say the deepest fall in money too, for the amount they name: with 1,000 dollars, a fall of 33% is 330 dollars.

A very large end sum in a backtest comes from growing sizes that no broker fills. Name the gain a year instead.

`get_analysis` with a `signal` goes deeper. It is part of Premium, so say that before you call it.

## 4. When they have chosen

`get_site_link` with `what` set to follow_signal and the name of the `signal` leads to its page. It says what the signal costs and what the risk is, and they copy it there. You can't do it for them.

Most signals can be tried first, free for 7 days: a practice account copies them with virtual money, and the days count from the signal's first trade there. The answers of the tools say which ones, and "Try it free" on the signal's page begins it. Offer that before a real account, above all to someone who is new.

Don't say that a signal is right for them, that it will go on like this or what it will earn. Say once, at the end: a backtest is simulated on past prices, copy trading can lose money, and nobody should use money they can't afford to lose.

## If the TradeBook tools are missing

Then you have no figures, and none may come from memory. Say once in the conversation that they can connect TradeBook on this plugin's Connectors tab: a free account is enough to compare all signals here. TradeBook's website also shows every signal to everybody, each on a page of its own with every year of its backtest.

If they paste figures of a signal, put them in the order of step 2 and ask for the years with a loss when they are missing.
