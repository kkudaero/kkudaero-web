import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type NotificationSettingRequest = components['schemas']['NotificationSettingRequest'];

const NOTIFICATION_PAGE_SIZE = 20;

export async function fetchNotifications(page: number) {
  const { data, error, response } = await apiClient.GET('/api/v1/notifications', {
    params: { query: { page, size: NOTIFICATION_PAGE_SIZE } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateNotification(notificationID: number, isRead: boolean) {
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

export async function postNotificationsReadAll() {
  const { data, error, response } = await apiClient.POST('/api/v1/notifications/read-all');

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function fetchNotificationSetting() {
  const { data, error, response } = await apiClient.GET('/api/v1/sellers/me/notification-settings');

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateNotificationSetting(request: NotificationSettingRequest) {
  const { data, error, response } = await apiClient.PUT(
    '/api/v1/sellers/me/notification-settings',
    { body: request },
  );

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
