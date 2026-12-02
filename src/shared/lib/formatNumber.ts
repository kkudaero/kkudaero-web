const KOREA_LOCALE = 'ko-KR';
const USD_MAX_FRACTION_DIGITS = 2;
const PERCENT_MAX_FRACTION_DIGITS = 1;

const integerFormatter = new Intl.NumberFormat(KOREA_LOCALE, { maximumFractionDigits: 0 });
const usdFormatter = new Intl.NumberFormat(KOREA_LOCALE, {
  maximumFractionDigits: USD_MAX_FRACTION_DIGITS,
});
const percentFormatter = new Intl.NumberFormat(KOREA_LOCALE, {
  maximumFractionDigits: PERCENT_MAX_FRACTION_DIGITS,
});

export function formatKRW(amount: number) {
  return `${integerFormatter.format(amount)}원`;
}

export function formatJPY(amount: number) {
  return `¥${integerFormatter.format(amount)}`;
}

export function formatUSD(amount: number) {
  return `$${usdFormatter.format(amount)}`;
}

export function formatPercent(rate: number) {
  return `${percentFormatter.format(rate)}%`;
}
