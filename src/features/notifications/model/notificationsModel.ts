import type { components } from '@/shared/api/schema';
import { countKoreaDaysBetween, formatMonthDay, formatTime } from '@/shared/lib/formatDateTime';

type NotificationListResponse = components['schemas']['NotificationListResponse'];
type NotificationSettingRequest = components['schemas']['NotificationSettingRequest'];
type NotificationSettingResponse = components['schemas']['NotificationSettingResponse'];
type NotificationType = NonNullable<components['schemas']['NotificationResponse']['type']>;

const COMBINED_TAXATION_TYPE: NotificationType = 'COMBINED_TAXATION_WARNING';
const MINUTE_MS = 60_000;
const MINUTES_PER_HOUR = 60;
const YESTERDAY_DAY_COUNT = 1;
const WEEK_DAY_COUNT = 7;
const TODAY_LABEL = '오늘';
const YESTERDAY_LABEL = '어제';
const THIS_WEEK_LABEL = '이번 주';
const EARLIER_LABEL = '이전';
const EMPTY_SETTING_MESSAGE = '알림 설정 응답이 비어 있습니다.';

export type NotificationsItemModel = {
  id: number;
  orderID: number | null;
  message: string;
  isCombinedTaxation: boolean;
  isRead: boolean;
  groupLabel: string;
  timeLabel: string;
};

export type NotificationsPageModel = {
  notifications: NotificationsItemModel[];
  unreadCount: number;
  page: number;
  hasNext: boolean;
};

export type NotificationsGroupModel = {
  label: string;
  notifications: NotificationsItemModel[];
};

export type NotificationsListModel = {
  groups: NotificationsGroupModel[];
  unreadCount: number;
};

export type NotificationsSettingModel = Pick<
  NotificationSettingRequest,
  'isArrivalEnabled' | 'isCustomsReleasedEnabled' | 'isCombinedTaxationEnabled'
>;

export function toNotificationsPageModel(
  response: NotificationListResponse | undefined,
  now: Date,
): NotificationsPageModel {
  return {
    notifications: (response?.notifications ?? []).flatMap((notification) =>
      notification.id === undefined
        ? []
        : [
            {
              id: notification.id,
              orderID: notification.orderId ?? null,
              message: notification.message ?? '',
              isCombinedTaxation: notification.type === COMBINED_TAXATION_TYPE,
              isRead: notification.isRead === true,
              ...toTimeLabels(notification.createdAt, now),
            },
          ],
    ),
    unreadCount: response?.unreadCount ?? 0,
    page: response?.page ?? 0,
    hasNext: response?.hasNext === true,
  };
}

export function toNotificationsListModel(pages: NotificationsPageModel[]): NotificationsListModel {
  const groups: NotificationsGroupModel[] = [];
  const seenIDs = new Set<number>();

  pages
    .flatMap((page) => page.notifications)
    .forEach((notification) => {
      if (seenIDs.has(notification.id)) {
        return;
      }

      seenIDs.add(notification.id);

      const group = groups.find(({ label }) => label === notification.groupLabel);

      if (group) {
        group.notifications.push(notification);
      } else {
        groups.push({ label: notification.groupLabel, notifications: [notification] });
      }
    });

  return { groups, unreadCount: pages.at(-1)?.unreadCount ?? 0 };
}

export function toNotificationsSettingModel(
  response: NotificationSettingResponse | undefined,
): NotificationsSettingModel {
  if (!response) {
    throw new Error(EMPTY_SETTING_MESSAGE);
  }

  return {
    isArrivalEnabled: response.isArrivalEnabled === true,
    isCustomsReleasedEnabled: response.isCustomsReleasedEnabled === true,
    isCombinedTaxationEnabled: response.isCombinedTaxationEnabled === true,
  };
}

export function toNotificationsSettingRequest(
  response: NotificationSettingResponse | undefined,
  setting: NotificationsSettingModel,
): NotificationSettingRequest {
  if (!response) {
    throw new Error(EMPTY_SETTING_MESSAGE);
  }

  return {
    isKakaoEnabled: response.isKakaoEnabled === true,
    phoneNumber: response.phoneNumber ?? null,
    isEmailEnabled: response.isEmailEnabled === true,
    isCustomsHeldEnabled: true,
    isChecklistDeadlineEnabled: response.isChecklistDeadlineEnabled === true,
    isQuietHoursEnabled: response.isQuietHoursEnabled === true,
    quietHoursStart: response.quietHoursStart ?? '',
    quietHoursEnd: response.quietHoursEnd ?? '',
    ...setting,
  };
}

function toTimeLabels(createdAt: string | undefined, now: Date) {
  if (!createdAt) {
    return { groupLabel: EARLIER_LABEL, timeLabel: '' };
  }

  const date = new Date(createdAt);
  const dayCount = countKoreaDaysBetween(date, now);

  if (dayCount < YESTERDAY_DAY_COUNT) {
    return { groupLabel: TODAY_LABEL, timeLabel: toElapsedLabel(date, now) };
  }

  if (dayCount === YESTERDAY_DAY_COUNT) {
    return { groupLabel: YESTERDAY_LABEL, timeLabel: formatTime(date) };
  }

  return {
    groupLabel: dayCount < WEEK_DAY_COUNT ? THIS_WEEK_LABEL : EARLIER_LABEL,
    timeLabel: formatMonthDay(date),
  };
}

function toElapsedLabel(date: Date, now: Date) {
  const minutes = Math.floor((now.getTime() - date.getTime()) / MINUTE_MS);

  if (minutes < 1) {
    return '방금 전';
  }

  return minutes < MINUTES_PER_HOUR
    ? `${minutes}분 전`
    : `${Math.floor(minutes / MINUTES_PER_HOUR)}시간 전`;
}
