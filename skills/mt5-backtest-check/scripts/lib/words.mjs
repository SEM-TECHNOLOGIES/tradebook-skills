// Part of the free backtest check of https://www.trade-book.ai/mt5-backtest-analyzer, the same file its page runs in a browser.
// MIT, SEM Technologies LLC.
import { numbersOf, amountsOf } from './num.mjs';

const { num, pct, pc, lots } = numbersOf('en-US');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const month = (t) => { const d = new Date(t); return `${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const day = (t) => { const d = new Date(t); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const amount = amountsOf(num, { USD: '$', EUR: '€', GBP: '£', JPY: '¥' }, [[1e12, 1e12, 'T'], [1e9, 1e9, 'B'], [1e6, 1e6, 'M']]);
const span = (days) => (days >= 700 ? `${num(days / 365.25, 1)} years` : days >= 60 ? `${Math.round(days / 30.44)} months` : `${Math.round(days)} days`);
const SAVE = 'In the Strategy Tester, right-click the Backtest tab, choose Report, then HTML.';
const levels = { bad: () => 'serious', look: () => 'to look at', ok: () => 'fine' };

/** A check in words: [title, one or two sentences]. Its numbers alone travel with a shared page. */
function tell(c, currency = '') {
  const v = c.v || {}; const cash = (x) => amount(x, currency); const ok = c.level === 'ok';
  switch (c.id) {
    case 'stop': return [`The account was lost on ${day(v.t)}`, v.so ? 'The broker closed every trade because the money ran out (a stop out). The years before it do not count.' : 'Almost nothing of the start was left.'];
    case 'prices': {
      const why = 'Small targets are often hit on made-up prices and missed on real ones.';
      // the report's figure does not prove it (mql5.com/en/articles/24562): only the Journal counts the minutes left out
      if (v.real !== null && ok) return ['Tested on real ticks', `The report says ${v.real}%. The tester’s Journal tells the rest: “real ticks discarded” there means minutes with made-up prices.`];
      if (v.real !== null) return [`Only ${v.real}% of the prices are real`, `MetaTrader made up the rest from one-minute bars. ${why}`];
      return ['The prices are made up', `${v.four ? 'About four prices a minute, not the market’s own ticks.' : 'MetaTrader drew them from bars, not from the market’s own ticks.'} ${why} Test again with “Every tick based on real ticks”.`];
    }
    case 'open': return ok ? ['The balance tells the truth', `With open trades counted the deepest fall is ${pc(v.open)}, close to the ${pc(v.closed)} of the balance.`]
      : [`It stood ${pc(v.open)} down with trades open`, `The balance alone shows ${pc(v.closed)}, because a loss counts there only when the trade is closed. Your money feels the bigger one.`];
    case 'luck': return [ok ? 'It did not need a lucky order' : 'The order of its weeks was kind to it',
      `We put its weeks in 1,000 other orders. The balance fell ${pc(v.own)} in the real order and up to ${pc(v.most)} in 95 of 100 others.${v.ruined >= 10 ? ` In ${num(v.ruined)} of the 1,000 the account was as good as lost.` : ''}`];
    case 'fewer': return [`Only ${v.n} ${v.n === 1 ? 'trade' : 'trades'}`, 'Too few to tell skill from luck. A hundred or more says much more.'];
    case 'few': return ok ? ['No handful of trades carries it', `The ten best made ${Math.round(v.share * 100)}% of the growth, ${num(v.others)} others the rest.`]
      : [`Ten trades made ${v.share >= 1 ? 'all' : `${Math.round(v.share * 100)}%`} of the growth`, 'Without those ten there is little left. Such trades may not come again.'];
    case 'size': return v.over ? [`From ${month(v.over)} on it is growth on paper`, `Its largest order is ${lots(v.big)} lots. Many brokers take 100 at most in one order, and an order that size moves the price.`]
      : ok ? ['A broker can fill its orders', `The largest is ${lots(v.big)} lots.`] : [`Its largest order is ${lots(v.big)} lots`, 'Some brokers stop at 50 lots for one order.'];
    case 'costs': return v.noCom ? ['No commission in this test', `${currency === 'USD' || !currency ? `At $7 a lot it would have cost about ${amount(v.lots * 7)}` : 'Many brokers take about 7 USD a lot'}${v.noSwap ? ', and no interest for open nights was counted either' : ''}. Accounts without commission pay through a wider spread instead.`]
      : v.noSwap ? ['No interest for open nights', `Commission is in it (${cash(v.com)}), but every night a trade stays open costs or pays a swap.`] : ['Costs are counted', `Commission ${cash(v.com)}, interest for open nights ${cash(v.swap)}.`];
    case 'water': return [`${ok ? 'At most' : 'Once'} ${span(v.days)} without a new high`, `${month(v.from)} to ${v.over ? month(v.to) : 'the end of the test, and still waiting'}. Would you have kept it running?`];
    case 'left': return [`${v.n} ${v.n === 1 ? 'trade was' : 'trades were'} still open at the end`, `They were closed there at ${cash(v.sum)}. That loss is in the result; a longer test would show how it ends.`];
    case 'wait': return [`No trade in the first ${span(v.days)}`, 'MetaTrader had no prices for its markets then, or the EA was waiting. We count from its first trade, not from the date on the report.'];
    default: return ['', ''];
  }
}

export const EN = {
  lang: 'en', home: '/mt5-backtest-analyzer', vps: '/ea-vps',
  num, pct, pc, month, day, amount, tell, levels,
  marks: { bad: 'Serious', look: 'Look at it', ok: 'Fine' },
  // why a file was not read, by the code of the reader (backtest-report.js)
  no: {
    report: `This is not a report from MetaTrader. ${SAVE}`,
    history: `This looks like the history of an account. The check reads the report of a backtest: ${SAVE.replace('In', 'in')}`,
    none: `No backtest found in this file. ${SAVE} A report of an optimization has no trades to read.`,
    trades: 'This backtest made no trade, so there is nothing to check.',
    list: 'The report has no list of trades. Save it as HTML, with everything in it.',
    deposit: 'The report does not say how much the account began with.',
    unread: 'This file could not be read. Save the report again as HTML and try once more.',
    unopened: 'This file could not be opened.',
    kind: `That is another kind of file. ${SAVE}`,
    big: 'This report is over 80 MB. Test a shorter time, or one market at once, and save it again.',
  },
  view: {
    example: 'Example, made-up numbers', tag: 'Backtest', yours: 'Your EA', yearly: 'a year', lost: 'the account was lost', within: (n) => (n === 1 ? 'in a month' : `in ${n} months`),
    markets: (n) => `${n} markets`, trades: (n) => `${num(n)} ${n === 1 ? 'trade' : 'trades'}`, from: (x) => `from ${x}`, fall: 'deepest fall', losing: (a, b) => [`${a} of ${b}`, `${b === 1 ? 'year' : 'years'} with a loss`],
    checks: 'What the tester does not tell you', sizes: 'The same trades at another size', size: 'Size', gainYear: 'Gain a year', gain: 'Gain', deepest: 'Deepest fall', became: (x) => `${x} became`, gone: 'The account is lost',
    names: { 0.5: 'Half', 1: 'As tested', 1.5: 'Half as much again', 2: 'Double' }, sizesNote: 'Worked out from the results of its weeks. The real test at that size can differ.',
    years: 'Year by year', year: 'Year', down: 'Fall', count: 'Trades',
    note: 'A backtest is simulated on past prices: no money was traded, and it is made with hindsight. Real trading often does worse and can fall further.', noteShared: 'The figures come from the report its author opened. We have not checked them.', advice: 'Nothing here is advice.',
  },
  chart: null, // the chart's own words (growth-chart.js)
  curve: { falls: 'Fall of the balance from its highest point', label: (name) => `Balance of ${name} and its falls` },
  page: {
    share: 'Share this check', shareText: 'You get a page with these figures and this chart, for a forum, a chat or a customer. Your file, your EA’s settings, your broker and your account stay with you.',
    refer: (html, n) => html`<p>Whoever signs up from your page is your referral: <b>${n}%</b> of their service fees goes to your balance. <a href="/partners">How it works</a></p>`,
    name: 'Name of the EA', author: 'Your name', optional: '(optional)', listed: 'Show it in the public list, where Google finds it too', make: 'Get my page', signup: 'Sign up free and get my page', needName: 'Give your EA a name.',
    ready: 'Your page is ready.', copy: 'Copy the link', picture: 'Save the picture', forum: 'Copy for a forum', copied: 'Copied', waits: 'It appears in the public list once you have confirmed your email address. ', keeps: 'You can delete the page any time: open it while you are signed in.',
    nowYours: 'Now yours', nowYoursText: 'Drop in your own report. It takes a second and stays on your computer.', next: 'And now?', nextText: 'Try it on a longer time, on real ticks, at half the size. When it still holds, let it run where your computer may sleep.',
    own: 'Check my own backtest', another: 'Check another report', run: 'Run an EA 24/7', reading: (name) => `Reading ${name}…`,
  },
  shared: {
    title: (name) => `${name}: backtest checked`, about: (tally) => `What MetaTrader's Strategy Tester does not say about this backtest: ${tally}. See it, and check your own for free.`,
    by: (html, name, at) => html`Shared by <b>${name}</b>, ${at}`, on: (at) => `Shared on ${at}`, del: 'Delete this page',
    yours: 'And yours?', yoursText: 'Drop in your own MetaTrader 5 report. It takes a second, costs nothing, and the file stays on your computer.', wrong: (html) => html`Something wrong with this page? <a href="/contact">Tell us</a>.`,
    ask: { title: 'Delete this page?', body: 'Its link stops working for everybody. This cannot be undone.', confirm: 'Delete', cancel: 'Cancel' }, gone: 'The page is deleted.',
  },
  picture: { foot: 'Simulated on past prices. Check your own backtest for free.', nameless: 'An EA’s backtest' },
};
