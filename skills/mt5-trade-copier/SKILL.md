---
name: mt5-trade-copier
description: Plan copy trading from one MetaTrader 5 (MT5) account to others, also at another broker, and work out which size each account would trade. Use when someone looks for a trade copier, wants several MT5 accounts to trade the same, or asks what a trade becomes on a smaller or larger account.
---

# Copy trades between MT5 accounts

One account leads and the others follow, each in its own size. TradeBook does the copying in the cloud: no computer and no VPS has to stay on, and nothing has to be added to MetaTrader. It copies between MetaTrader 5 accounts only. MetaTrader 4 isn't available yet.

## 1. Understand the plan

Ask in one message for what is missing: which account leads, which ones follow, at which brokers, and the balance of each. If one of them isn't on MetaTrader 5, say right away that TradeBook can't copy to or from it. If one of them belongs to a prop firm, use the skill prop-firm-copy-trading-rules first.

## 2. Show what each account would trade

| Way of sizing | The follower trades | Fits when |
| --- | --- | --- |
| `balance` | in proportion to the two balances | the accounts differ in size |
| `multiplier` | the leader's lots times a factor | the accounts are alike, or should differ on purpose |
| `fixed` | the same lot every time | the follower should never trade more than that |

Work it out for a usual trade of theirs and for their largest one. With the tools, call `simulate_copy` with `leader_lots` and `sizing`, and with `leader_balance` and `follower_balance` or a `value`. Without them: in proportion means the leader's lots × the follower's balance ÷ the leader's balance, rounded to the nearest 0.01.

An example: 0.50 lots on 20,000 dollars become 0.08 lots on 3,000 dollars.

Say it when one of these applies:

- **A small follower.** A copy below the smallest lot is raised to it, unless they choose to skip it. Raised, it risks more than its share: 0.02 lots on 20,000 dollars would be 0.003 on 3,000, and becomes 0.01.
- **Two brokers.** One lot of gold or of an index can be ten times as much at another broker. Compare the contract sizes and pass them as `leader_contract_size` and `follower_contract_size`.

## 3. Questions about how it works

Use `search_docs` before you answer from memory: delay, pending orders, partial closes, netting accounts, protection rules, supported platforms. Name the page you took it from.

Prices come only from `get_pricing` and `calculate_subscription`, never from memory.

## 4. Start

- **To try it:** `get_setup_url` with the `goal` practice. It opens two accounts with virtual money and copies trades from one to the other. No broker and no card. Most of the published signals can be copied there too, each free for 7 days from its first trade.
- **With their own accounts:** `get_setup_url` with the `goal` own. They connect an MT5 account, real or demo, and enter its access details on TradeBook's website and nowhere else. `list_brokers` finds the exact name of a broker's server.

Never ask for the access details of an MT5 account. If somebody pastes them, don't repeat them, and tell them to change them at the broker.

You can't connect an account or start a new copy yourself. Give them the page and say what they will see there.

## 5. Check it

Once the copy is on, call `list_my_accounts` and `list_my_copies`. Say who copies whom, in which size, and whether both accounts are connected. Trades that were open before the copy began are not copied by themselves.

## If the TradeBook tools are missing

Steps 1 and 2 work without them. For the rest, say once in the conversation that they can connect TradeBook on this plugin's Connectors tab. A free account is enough to begin, and it can start with two practice accounts and virtual money.

## Say once, at the end

Copying makes no trade safer. When the leader loses, the followers lose too, and results differ between accounts because prices do.
