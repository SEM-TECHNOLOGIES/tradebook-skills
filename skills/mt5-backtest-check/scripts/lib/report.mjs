// Part of the free backtest check of https://www.trade-book.ai/mt5-backtest-analyzer, the same file its page runs in a browser.
// MIT, SEM Technologies LLC.

const DAY = 864e5;
const no = (code) => { const e = new Error(code); e.code = code; return e; };
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const textOf = (h) => h.replace(/<[^>]*>/g, ' ').replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (all, e) => {
  if (e[0] !== '#') return ENT[e.toLowerCase()] ?? all;
  const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1));
  return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : '';
}).replace(/[\s\u00a0\u202f]+/g, ' ').trim();
/** "10 000.00", "-1 234.56", "41 473.00 (37.10%)" -> the first number, or null. */
const numberOf = (s) => { const m = /-?\d[\d ]*(?:[.,]\d+)?/.exec(String(s || '')); return m ? Number(m[0].replace(/ /g, '').replace(',', '.')) : null; };
const pctOf = (s) => { const m = /(\d+(?:[.,]\d+)?)\s*%/.exec(String(s || '')); return m ? Number(m[1].replace(',', '.')) : null; };
const timeOf = (s) => { const m = /^(\d{4})\.(\d{2})\.(\d{2})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(s || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) : null; };
const SPAN = /^(\S+)\s*\((\d{4}\.\d{2}\.\d{2})\s*[-–]\s*(\d{4}\.\d{2}\.\d{2})\)/;
const WHOLE = /^\d[\d ]*$/;

/** The file's bytes as text: MetaTrader writes UTF-16. */
export function decodeReport(bytes) {
  const u = new Uint8Array(bytes);
  return new TextDecoder(u[0] === 0xff && u[1] === 0xfe ? 'utf-16le' : u[0] === 0xfe && u[1] === 0xff ? 'utf-16be' : 'utf-8').decode(u);
}

export function readReport(html) {
  const doc = String(html || '');
  if (!/<table/i.test(doc)) throw no('report');
  // rows are cut at their start: the file closes neither every row nor every cell
  const rows = doc.split(/<tr[\s>]/i).slice(1).map((r) => (r.split(/<\/tr>/i)[0].match(/<t[dh][^>]*>[\s\S]*?(?=<t[dh][\s>]|$)/gi) || []).map(textOf));
  const at = rows.findIndex((c) => c.some((x) => SPAN.test(x)));
  if (at < 0) throw no(rows.some((c) => c.length >= 12 && timeOf(c[0]) !== null) ? 'history' : 'none');
  const span = SPAN.exec(rows[at].find((x) => SPAN.test(x)));
  const label = {};
  for (const c of rows) for (let i = 0; i + 1 < c.length; i += 1) if (/:$/.test(c[i]) && c[i].length <= 40 && !(c[i].slice(0, -1) in label)) label[c[i].slice(0, -1)] = c[i + 1];

  // every deal: a time, a number, ..., the balance after it
  const names = rows.find((c) => c.includes('Deal') && c.includes('Balance') && c.includes('Profit'));
  const col = (n, i) => { const k = names ? names.indexOf(n) : -1; return k >= 0 ? k : i; };
  const C = { sym: col('Symbol', 2), type: col('Type', 3), dir: col('Direction', 4), vol: col('Volume', 5), com: col('Commission', 8), swap: col('Swap', 9), profit: col('Profit', 10), bal: col('Balance', 11), note: col('Comment', 12) };
  const deals = [];
  for (const c of rows) {
    if (c.length < 12) continue;
    const t = timeOf(c[0]);
    if (t === null || !WHOLE.test(c[1])) continue;
    const bal = numberOf(c[C.bal]);
    if (bal === null) continue;
    deals.push({ t, sym: c[C.sym] || '', type: (c[C.type] || '').toLowerCase(), dir: (c[C.dir] || '').toLowerCase(), vol: numberOf(c[C.vol]) || 0, com: numberOf(c[C.com]) || 0, swap: numberOf(c[C.swap]) || 0, profit: numberOf(c[C.profit]) || 0, bal, note: c[C.note] || '' });
  }
  const first = deals.findIndex((d) => d.sym);
  if (first < 0) throw no(deals.length ? 'trades' : 'list');
  const before = deals.slice(0, first);
  const deposit = before.length ? before[before.length - 1].bal : numberOf(label['Initial Deposit']);
  if (!(deposit > 0)) throw no('deposit');

  // how the prices were made: "89% real ticks", in the terminal's own language, stands above the row of bars and ticks; a
  // test on made-up prices has the percentage alone there
  const six = rows.findIndex((c, i) => i > at && c.length === 6 && [1, 3, 5].every((k) => WHOLE.test(c[k])));
  const quality = (six > 0 ? rows.slice(Math.max(at + 1, six - 3), six).flat().reverse().find((x) => /^\d+(?:[.,]\d+)?\s*%/.test(x)) : '') || rows.flat().find((x) => /%\s*real ticks/i.test(x)) || '';
  const real = /%\s*\p{L}/u.test(quality) ? pctOf(quality) : null;
  const counts = six > 0 ? [numberOf(rows[six][1]), numberOf(rows[six][3])] : [numberOf(label.Bars), numberOf(label.Ticks)];
  // the falls: "37.10% (41 473.00)" twice in one row, of the balance and of the equity
  const falls = label['Equity Drawdown Relative'] !== undefined ? [label['Balance Drawdown Relative'], label['Equity Drawdown Relative']]
    : (rows.find((c, i) => i > at && c.length === 6 && /^\d+[.,]\d+%\s*\(/.test(c[3]) && /^\d+[.,]\d+%\s*\(/.test(c[5])) || []).filter((x, i) => i === 3 || i === 5);
  // the account's currency stands two rows above its leverage ("1:500"), the deposit between them, in every language
  const lev = rows.findIndex((c, i) => i > at && /^1:\d+$/.test(c[1] || ''));
  const money = [label.Currency, lev > at + 2 ? rows[lev - 2][1] : ''].find((x) => /^[A-Z]{3}$/.test(x || '')) || '';
  return {
    ea: (rows[at - 2] && rows[at - 2][1]) || label.Expert || '', chart: (rows[at - 1] && rows[at - 1][1]) || label.Symbol || '', tf: span[1],
    from: timeOf(span[2]), to: timeOf(span[3]), currency: money,
    deposit, real, bars: counts[0] || null, ticks: counts[1] || null, fallClosed: pctOf(falls[0]), fallOpen: pctOf(falls[1]),
    deals: deals.slice(first).filter((d) => d.sym),
  };
}

// ---------------------------------------------------------------- what it comes to
const MINUTES = { M1: 1, M2: 2, M3: 3, M4: 4, M5: 5, M6: 6, M10: 10, M12: 12, M15: 15, M20: 20, M30: 30, H1: 60, H2: 120, H3: 180, H4: 240, H6: 360, H8: 480, H12: 720, Daily: 1440, D1: 1440 };
// the same report gives the same answer every time: the shuffles begin at a number made of its own trades
const dice = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** An account taken through weeks of results: shares of the balance where its orders grow with it, else amounts. */
function walk(weeks, grows, size = 1) {
  let b = 1; let top = 1; let fall = 0;
  for (const w of weeks) {
    b = grows ? b * Math.max(0, 1 + size * w) : b + size * w;
    if (b <= 0.02) return { end: 0, fall: 100, lost: true };
    if (b > top) top = b;
    const f = (1 - b / top) * 100;
    if (f > fall) fall = f;
  }
  return { end: b, fall, lost: false };
}

export function checkReport(rep) {
  const { deals, deposit, currency } = rep;
  const t0 = deals[0].t; const last = deals[deals.length - 1];
  const stop = deals.find((d) => /^so[\s:]/i.test(d.note)) || null;
  const lost = !!stop || last.bal <= deposit * 0.05;
  const end = Math.max(0, last.bal);
  const until = lost ? last.t : Math.max(rep.to || 0, last.t);
  const days = Math.max(1, (until - t0) / DAY);
  const years = days / 365.25;
  const whole = (end / deposit - 1) * 100;
  const yearly = years >= 1 && end > 0 ? ((end / deposit) ** (1 / years) - 1) * 100 : null;

  // the balance after each day, its fall below the highest so far, and the longest time below a high
  const D = { d: [Math.floor(t0 / DAY) - 1], g: [1], f: [0] };
  let top = deposit; let topT = t0; let closed = 0; let water = { days: 0, from: t0, to: t0, over: true };
  const wet = (t, over) => { const n = (t - topT) / DAY; if (n > water.days) water = { days: n, from: topT, to: t, over }; };
  for (const x of deals) {
    const b = Math.max(0, x.bal);
    if (b > top) { wet(x.t, true); top = b; topT = x.t; }
    const f = (1 - b / top) * 100; if (f > closed) closed = f;
    const day = Math.floor(x.t / DAY); const k = D.d.length - 1;
    if (D.d[k] === day) { D.g[k] = b / deposit; D.f[k] = Math.max(D.f[k], f); } else { D.d.push(day); D.g.push(b / deposit); D.f.push(f); }
  }
  wet(until, false);
  if (!lost && until / DAY - D.d[D.d.length - 1] > 1) { D.d.push(Math.floor(until / DAY)); D.g.push(D.g[D.g.length - 1]); D.f.push(D.f[D.f.length - 1]); }
  const fall = Math.min(100, lost ? 100 : Math.max(rep.fallOpen || 0, closed));

  // closes: what was shut in the same second on one market is one decision
  const closes = []; let prev = deposit;
  for (const x of deals) {
    const net = x.profit + x.swap + x.com;
    if (x.dir && x.dir !== 'in') { const c = closes[closes.length - 1]; if (c && c.t === x.t && c.sym === x.sym) { c.net += net; } else closes.push({ t: x.t, sym: x.sym, net, base: Math.max(1e-9, prev) }); }
    prev = x.bal;
  }
  const trades = deals.filter((d) => d.dir && d.dir !== 'in').length;
  const won = closes.filter((c) => c.net > 0).length;

  // whether its orders grow with the balance: the shares of the balance then stay alike, else the amounts do. An account
  // that grows evenly has orders rise ** (2/3) as large in its last third as in its first, far less than a share of `rise`
  // itself once it is three hundred times as large: from there on every such EA was told that its account was lost
  const ins = deals.filter((d) => d.dir === 'in' || (d.vol && !d.dir));
  const third = Math.max(1, Math.floor(ins.length / 3));
  const mean = (a) => a.reduce((s, d) => s + d.vol, 0) / Math.max(1, a.length);
  const rise = end / deposit;
  const grows = rise < 1.5 || ins.length < 9 || mean(ins.slice(-third)) / Math.max(1e-9, mean(ins.slice(0, third))) > Math.min(1 + (rise - 1) * 0.15, Math.cbrt(rise));

  // by weeks: a basket of orders stays together, only the order of the weeks is up to luck
  const wk = new Map(); let bal = deposit;
  for (const x of deals) { const k = Math.floor((x.t / DAY + 3) / 7); const w = wk.get(k) || { from: bal, to: bal }; w.to = Math.max(0, x.bal); wk.set(k, w); bal = Math.max(0, x.bal); }
  const weeks = [...wk.values()].map((w) => (grows ? (w.from > 0 ? w.to / w.from - 1 : 0) : (w.to - w.from) / deposit));
  const own = walk(weeks, grows);
  const roll = dice(Math.round(end * 100) ^ (deals.length * 2654435761));
  const falls = []; let ruined = 0; const bag = weeks.slice();
  if (weeks.length >= 12 && !lost) for (let n = 0; n < 1000; n += 1) {
    for (let i = bag.length - 1; i > 0; i -= 1) { const j = Math.floor(roll() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
    const w = walk(bag, grows); falls.push(w.fall); if (w.lost || w.fall >= 90) ruined += 1;
  }
  falls.sort((a, b) => a - b);
  const luck = falls.length ? { own: own.fall, middle: falls[499], most: falls[949], worst: falls[999], ruined } : null;

  // the same trades at other sizes: a fall while trades are open grows with them
  const sizes = lost ? [] : [0.5, 1, 1.5, 2].map((k) => {
    const w = walk(weeks, grows, k); const f = Math.min(100, Math.max(w.fall, fall * k));
    const gone = w.lost || f >= 95; const y = !gone && years >= 1 && w.end > 0 ? (w.end ** (1 / years) - 1) * 100 : null;
    return k === 1 ? { size: 1, end, yearly, fall, lost: false } : { size: k, end: gone ? 0 : w.end * deposit, yearly: y, fall: gone ? 100 : f, lost: gone };
  });

  // year by year
  const byYear = [];
  { let b = deposit; for (const x of deals) { const y = new Date(x.t).getUTCFullYear(); let r = byYear[byYear.length - 1]; if (!r || r.year !== y) { r = { year: y, from: b, to: b, top: b, fall: 0, trades: 0 }; byYear.push(r); } r.to = Math.max(0, x.bal); r.top = Math.max(r.top, r.to); r.fall = Math.max(r.fall, r.top > 0 ? (1 - r.to / r.top) * 100 : 0); if (x.dir && x.dir !== 'in') r.trades += 1; b = r.to; } }
  const table = byYear.map((r) => ({ year: r.year, gain: r.from > 0 ? (r.to / r.from - 1) * 100 : 0, fall: r.fall, trades: r.trades }));
  const losing = table.filter((r) => r.gain < 0).map((r) => r.year);

  // ------------------------------------------------------------ the checks: numbers here, their words in each language's file
  const checks = []; const say = (id, level, v) => checks.push({ id, level, v });
  if (lost) say('stop', 'bad', { t: (stop || last).t, so: !!stop });
  const perMinute = rep.bars && rep.ticks && MINUTES[rep.tf] ? rep.ticks / (rep.bars * MINUTES[rep.tf]) : null;
  say('prices', rep.real !== null && rep.real >= 90 ? 'ok' : 'look', { real: rep.real, four: perMinute !== null && perMinute < 4.6 });
  // what the balance does not show: a loss counts there only when the trade is closed
  if (!lost && rep.fallOpen !== null) { const gap = rep.fallOpen - closed; say('open', gap >= 30 ? 'bad' : gap >= 12 ? 'look' : 'ok', { open: rep.fallOpen, closed }); }
  if (luck) {
    const more = luck.most - Math.max(luck.own, 0.1);
    say('luck', ruined >= 10 || luck.most >= 70 ? 'bad' : more >= 10 && luck.most >= luck.own * 1.35 ? 'look' : 'ok', { own: luck.own, most: luck.most, ruined });
  }
  const grew = closes.map((c) => Math.log(Math.max(1e-6, 1 + c.net / c.base)));
  const total = grew.reduce((x, y) => x + y, 0);
  if (closes.length < 30) say('fewer', 'look', { n: closes.length });
  else if (total > 0) { const best = [...grew].sort((x, y) => y - x).slice(0, 10).reduce((x, y) => x + y, 0) / total; say('few', best >= 0.6 ? 'bad' : best >= 0.3 ? 'look' : 'ok', { share: best, others: closes.length - 10 }); }
  const big = Math.max(...deals.map((d) => d.vol)); const over = deals.find((d) => d.vol > 100);
  say('size', over ? 'bad' : big > 50 ? 'look' : 'ok', { big, over: over ? over.t : null });
  const com = deals.reduce((x, d) => x + d.com, 0); const swap = deals.reduce((x, d) => x + d.swap, 0);
  const nights = deals.some((d, i) => i && Math.floor(d.t / DAY) !== Math.floor(deals[i - 1].t / DAY));
  const noCom = Math.abs(com) < 0.005; const noSwap = Math.abs(swap) < 0.005 && nights;
  say('costs', noCom || noSwap ? 'look' : 'ok', { com, swap, lots: ins.reduce((x, d) => x + d.vol, 0), noCom, noSwap });
  if (!lost) say('water', water.days >= 1095 ? 'bad' : water.days >= 365 ? 'look' : 'ok', { days: water.days, from: water.from, to: water.to, over: water.over });
  const left = deals.filter((d) => /^end of test$/i.test(d.note)); const leftSum = left.reduce((x, d) => x + d.profit + d.swap + d.com, 0);
  if (left.length && !lost && leftSum < -0.02 * Math.max(1, end)) say('left', leftSum < -0.15 * end ? 'bad' : 'look', { n: left.length, sum: leftSum });
  if (rep.from && (t0 - rep.from) / DAY > 180) say('wait', 'look', { days: (t0 - rep.from) / DAY });

  const rank = { bad: 0, look: 1, ok: 2 };
  checks.sort((a, b) => rank[a.level] - rank[b.level]);
  return {
    ea: rep.ea, chart: rep.chart, tf: rep.tf, currency, deposit, end, whole, yearly, years, lost, fall, closed, fallOpen: rep.fallOpen, trades, closes: closes.length, won, sample: !!rep.sample, markets: new Set(deals.map((d) => d.sym)).size,
    first: t0, until, curve: D, table, losing, sizes, luck, checks, count: { bad: checks.filter((c) => c.level === 'bad').length, look: checks.filter((c) => c.level === 'look').length, ok: checks.filter((c) => c.level === 'ok').length },
  };
}

/** The curve in `n` points at most: of each stretch of days its last balance and its deepest fall. */
export function thinCurve(c, n = 500) {
  if (c.d.length <= n) return c;
  const out = { d: [c.d[0]], g: [c.g[0]], f: [c.f[0]] }; const step = (c.d.length - 1) / (n - 1);
  for (let k = 1, i = 0; k < n; k += 1) { const to = Math.round(k * step); let f = 0; for (let j = i + 1; j <= to; j += 1) f = Math.max(f, c.f[j]); out.d.push(c.d[to]); out.g.push(c.g[to]); out.f.push(f); i = to; }
  return out;
}

/** Made-up numbers: an EA on one market from 2015 to 2025, with one bad spring and falls that its balance does not show. */
export function sampleReport() {
  const roll = dice(41); const deals = []; let bal = 1000; let t = Date.UTC(2015, 0, 6, 9); const to = Date.UTC(2025, 11, 31);
  const put = (at, dir, vol, profit, note = '') => { const com = -Math.round(vol * 350) / 100; const swap = dir === 'out' ? -Math.round(vol * 180 * roll()) / 100 : 0; bal = Math.round((bal + com + swap + profit) * 100) / 100; deals.push({ t: at, sym: 'EURUSD', type: dir === 'in' ? 'buy' : 'sell', dir, vol, com, swap, profit, bal, note }); };
  while (t < to) {
    const vol = Math.max(0.01, Math.round((bal / 1000) * 1.5) / 100); const rough = t > Date.UTC(2020, 1, 20) && t < Date.UTC(2020, 3, 25);
    put(t, 'in', vol, 0); const held = (0.2 + roll() * 3) * DAY; const good = roll() < (rough ? 0.34 : 0.7);
    put(t + held, 'out', vol, Math.round(vol * 100 * (good ? 6 + roll() * 12 : -(9 + roll() * (rough ? 26 : 17))) * 100) / 100, good ? 'tp' : 'sl');
    t += held + (0.3 + roll() * 4.5) * DAY;
  }
  return { ea: 'Example EA', chart: 'EURUSD', tf: 'H1', from: Date.UTC(2015, 0, 1), to, currency: 'USD', deposit: 1000, real: 100, bars: null, ticks: null, fallClosed: null, fallOpen: 46.8, deals, sample: true };
}
