#!/usr/bin/env node
// What a MetaTrader 5 backtest does not say by itself: made-up prices, losses that hide in open trades, the luck of a kind
// order, a handful of trades that carry everything, orders no broker fills, costs that were not counted.
//
//   node check.mjs REPORT.html [--json]     a report saved in the Strategy Tester (Backtest tab, right-click, Report, HTML)
//   node check.mjs --example                an example with made-up numbers
//
// It runs on this computer and sends nothing anywhere. Node 18 or newer, no packages.
// The same check with a chart, in the browser: https://www.trade-book.ai/mt5-backtest-analyzer
import { readFileSync } from 'node:fs';
import { decodeReport, readReport, checkReport, sampleReport } from './lib/report.mjs';
import { EN as W } from './lib/words.mjs';

const PAGE = 'https://www.trade-book.ai/mt5-backtest-analyzer?utm_source=github&utm_medium=skill&utm_campaign=backtest-check';
const args = process.argv.slice(2);
const json = args.includes('--json');
const file = args.find((a) => !a.startsWith('--'));
const stop = (words) => { console.error(words); process.exit(1); };
if (!file && !args.includes('--example')) stop('node check.mjs REPORT.html [--json]\nSave the report in the Strategy Tester: right-click the Backtest tab, choose Report, then HTML.');

let r;
try {
  r = checkReport(file ? readReport(decodeReport(readFileSync(file))) : sampleReport());
} catch (e) {
  stop(W.no[e.code] || (e.code === 'ENOENT' ? `There is no file ${file}.` : W.no.unread));
}

const { num, pct, pc } = W;
const cash = (x) => W.amount(x, r.currency);
const checks = r.checks.map((c) => { const [title, words] = W.tell(c, r.currency); return { level: c.level, title, words, numbers: c.v }; });
const count = ['bad', 'look', 'ok'].filter((k) => r.count[k]).map((k) => `${r.count[k]} ${W.levels[k](r.count[k])}`).join(', ');

if (json) {
  console.log(JSON.stringify({
    ea: r.ea, chart: r.chart, timeframe: r.tf, from: new Date(r.first).toISOString().slice(0, 10), to: new Date(r.until).toISOString().slice(0, 10), currency: r.currency || 'USD',
    start: r.deposit, end: r.end, gain_percent: r.whole, gain_a_year_percent: r.yearly, deepest_fall_percent: r.fall, deepest_fall_of_the_balance_percent: r.closed,
    account_lost: r.lost, trades: r.closes, losing_years: r.losing, count: r.count, checks,
    other_sizes: r.sizes.map((s) => ({ size: s.size, gain_a_year_percent: s.yearly, deepest_fall_percent: s.fall, account_lost: s.lost })),
    years: r.table, example: r.sample, page: PAGE,
    note: 'A backtest is simulated on past prices, with hindsight. It is not a forecast.',
  }, null, 2));
  process.exit(0);
}

const wrap = (t, pad) => {
  const out = []; let line = '';
  for (const w of t.split(' ')) { if (line && line.length + w.length + 1 > 96 - pad) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  return [...out, line].join(`\n${' '.repeat(pad)}`);
};
const MARK = { bad: 'SERIOUS', look: 'LOOK', ok: 'fine' };
const gain = r.yearly !== null ? `${pct(r.yearly, Math.abs(r.yearly) >= 100 ? 0 : 1)} a year` : `${pct(r.whole)} ${r.lost ? W.view.lost : W.view.within(Math.max(1, Math.round(r.years * 12)))}`;
const out = [
  `${r.sample ? 'EXAMPLE, made-up numbers: ' : ''}${r.ea || 'Your EA'}${r.chart ? `, ${r.chart}` : ''}${r.tf ? ` ${r.tf}` : ''}, ${W.month(r.first)} to ${W.month(r.until)}, ${W.view.trades(r.closes)}`,
  `${cash(r.deposit)} became ${cash(r.end)}, ${gain}. Deepest fall ${pc(r.fall)}. ${r.losing.length} of ${r.table.length} ${r.table.length === 1 ? 'year' : 'years'} with a loss.`,
  '', `What the tester does not tell you: ${count}`, '',
  ...checks.map((c) => `  ${MARK[c.level].padEnd(8)} ${wrap(c.title, 11)}\n${' '.repeat(11)}${wrap(c.words, 11)}`),
];
if (r.sizes.length) {
  out.push('', 'The same trades at another size (worked out from its weeks; the real test can differ)');
  for (const s of r.sizes) out.push(`  ${W.view.names[s.size].padEnd(19)} ${s.lost ? 'the account is lost' : `${s.yearly !== null ? `${pct(s.yearly, Math.abs(s.yearly) >= 100 ? 0 : 1)} a year` : pct((s.end / r.deposit - 1) * 100)}, deepest fall ${pc(s.fall)}`}`);
}
out.push('', 'Year by year');
for (const y of r.table) out.push(`  ${y.year}  ${pct(y.gain).padStart(9)}   fall ${pc(y.fall).padStart(6)}   ${num(y.trades).padStart(6)} trades`);
out.push('', wrap('A backtest is simulated on past prices, with hindsight: no money was traded, and real trading often does worse. This is not advice.', 0), '', `With a chart, and a page to share: ${PAGE}`);
console.log(out.join('\n'));
