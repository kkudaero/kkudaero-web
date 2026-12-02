import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type OrderListResponse = components['schemas']['OrderListResponse'];
type OrderStatus = NonNullable<components['schemas']['OrderSummaryResponse']['status']>;
type NotificationListResponse = components['schemas']['NotificationListResponse'];

const FINISHED_STATUSES: OrderStatus[] = ['DELIVERED', 'CANCELED'];
const IN_CUSTOMS_STATUS: OrderStatus = 'IN_CUSTOMS';
const CUSTOMS_HELD_STATUS: OrderStatus = 'CUSTOMS_HELD';

export type HomeOrderStatsModel = {
  activeCount: number;
  inCustomsCount: number;
  customsHeldCount: number;
  hasMoreOrders: boolean;
};

export type HomeNotificationModel = {
  id: number;
  orderID: number | null;
  message: string;
  isRead: boolean;
  createdAt: Date | null;
};

export type HomeNotificationListModel = {
  notifications: HomeNotificationModel[];
  unreadCount: number;
};

export type HomeErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function toHomeOrderStatsModel(
  response: OrderListResponse | undefined,
): HomeOrderStatsModel {
  const statuses = (response?.orders ?? []).flatMap((order) => order.status ?? []);

  return {
    activeCount: statuses.filter((status) => !FINISHED_STATUSES.includes(status)).length,
    inCustomsCount: statuses.filter((status) => status === IN_CUSTOMS_STATUS).length,
    customsHeldCount: statuses.filter((status) => status === CUSTOMS_HELD_STATUS).length,
    hasMoreOrders: response?.hasNext === true,
  };
}

export function toHomeNotificationListModel(
  response: NotificationListResponse | undefined,
): HomeNotificationListModel {
  return {
    notifications: (response?.notifications ?? []).flatMap((notification) =>
      notification.id === undefined
        ? []
        : [
            {
              id: notification.id,
              orderID: notification.orderId ?? null,
              message: notification.message ?? '',
              isRead: notification.isRead === true,
              createdAt: notification.createdAt ? new Date(notification.createdAt) : null,
            },
          ],
    ),
    unreadCount: response?.unreadCount ?? 0,
  };
}

export function toHomeErrorModel(error: unknown, fallbackMessage: string): HomeErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 볼 수 있어요.', isLoginRequired: true };
  }

  return { message: fallbackMessage, isLoginRequired: false };
}
