const KOREA_LOCALE = 'ko-KR';
const KOREA_TIME_ZONE = 'Asia/Seoul';

const dateTimeFormatter = new Intl.DateTimeFormat(KOREA_LOCALE, {
  timeZone: KOREA_TIME_ZONE,
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormatter = new Intl.DateTimeFormat(KOREA_LOCALE, {
  timeZone: KOREA_TIME_ZONE,
  dateStyle: 'medium',
});

export function formatDate(date: Date) {
  return dateFormatter.format(date);
}

export function formatDateTime(date: Date) {
  return dateTimeFormatter.format(date);
}

const timeFormatter = new Intl.DateTimeFormat(KOREA_LOCALE, {
  timeZone: KOREA_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const monthDayFormatter = new Intl.DateTimeFormat(KOREA_LOCALE, {
  timeZone: KOREA_TIME_ZONE,
  month: 'numeric',
  day: 'numeric',
});

const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: KOREA_TIME_ZONE });

const DAY_MS = 86_400_000;

export function formatTime(date: Date) {
  return timeFormatter.format(date);
}

export function formatMonthDay(date: Date) {
  return monthDayFormatter
    .formatToParts(date)
    .flatMap((part) => (part.type === 'month' || part.type === 'day' ? [part.value] : []))
    .join('.');
}

export function countKoreaDaysBetween(from: Date, to: Date) {
  return Math.round(
    (Date.parse(dateKeyFormatter.format(to)) - Date.parse(dateKeyFormatter.format(from))) / DAY_MS,
  );
}
