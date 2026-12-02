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
