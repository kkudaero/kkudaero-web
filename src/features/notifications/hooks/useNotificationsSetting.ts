import { useQuery } from '@tanstack/react-query';

import { fetchNotificationSetting } from '../api/notificationsApi';
import { toNotificationsSettingModel } from '../model/notificationsModel';

export const NOTIFICATIONS_SETTING_QUERY_KEY = ['notificationSetting'];

export function useNotificationsSetting() {
  return useQuery({
    queryKey: NOTIFICATIONS_SETTING_QUERY_KEY,
    queryFn: async () => toNotificationsSettingModel(await fetchNotificationSetting()),
    retry: false,
  });
}
