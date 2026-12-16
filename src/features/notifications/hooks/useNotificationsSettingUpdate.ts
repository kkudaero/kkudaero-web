import { useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchNotificationSetting, updateNotificationSetting } from '../api/notificationsApi';
import {
  toNotificationsSettingModel,
  toNotificationsSettingRequest,
} from '../model/notificationsModel';
import type { NotificationsSettingModel } from '../model/notificationsModel';
import { NOTIFICATIONS_SETTING_QUERY_KEY } from './useNotificationsSetting';

export function useNotificationsSettingUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (setting: NotificationsSettingModel) => {
      const request = toNotificationsSettingRequest(await fetchNotificationSetting(), setting);

      return toNotificationsSettingModel(await updateNotificationSetting(request));
    },
    onSuccess: (setting) => queryClient.setQueryData(NOTIFICATIONS_SETTING_QUERY_KEY, setting),
  });
}
