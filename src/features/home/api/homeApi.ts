import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';

export const HOME_ORDER_PAGE_SIZE = 100;
const NOTIFICATION_PAGE_SIZE = 5;

export async function fetchHomeOrders() {
  const { data, error, response } = await apiClient.GET('/api/v1/orders', {
    params: { query: { size: HOME_ORDER_PAGE_SIZE } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function fetchHomeNotifications() {
  const { data, error, response } = await apiClient.GET('/api/v1/notifications', {
    params: { query: { size: NOTIFICATION_PAGE_SIZE } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateHomeNotification(notificationID: number, isRead: boolean) {
  const { data, error, response } = await apiClient.PATCH(
    '/api/v1/notifications/{notificationId}',
    {
      params: { path: { notificationId: notificationID } },
      body: { isRead },
    },
  );

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
