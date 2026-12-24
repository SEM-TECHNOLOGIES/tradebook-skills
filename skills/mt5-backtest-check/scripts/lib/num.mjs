// Part of the free backtest check of https://www.trade-book.ai/mt5-backtest-analyzer, the same file its page runs in a browser.
// MIT, SEM Technologies LLC.

/** The figures of a language: num(1234.5, 1), pct (with its sign), pc (a share without one), lots. */
export function numbersOf(locale) {
  const num = (x, d = 0) => Number(x).toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  return {
    num,
    pct: (x, d = 1) => `${x > 0 ? '+' : ''}${num(x, d)}%`,
    pc: (x) => (x >= 100 ? `${num(Math.round(x))}%` : `${num(Math.round(x * 10) / 10, 1)}%`),
    lots: (x) => (x >= 100 ? num(Math.round(x)) : Number(Math.round(x * 100) / 100).toLocaleString(locale, { maximumFractionDigits: 2 })),
  };
}
/** An amount in a few characters. `signs`: a currency's sign in front of it; `great`: [from, its size, its letters], the largest first. */
export function amountsOf(num, signs, great) {
  return (x, currency = '') => {
    const a = Math.abs(x); const sign = signs[currency] || (currency ? '' : signs.USD);
    const g = great.find(([from]) => a >= from);
    const n = g ? `${num(+(a / g[1]).toFixed(1), Number.isInteger(+(a / g[1]).toFixed(1)) ? 0 : 1)}${g[2]}` : num(Math.round(a));
    return `${x < 0 ? '−' : ''}${sign}${n}${!sign && currency ? ` ${currency}` : ''}`;
  };
}
