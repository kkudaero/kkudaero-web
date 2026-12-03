import { useMutation, useQueryClient } from '@tanstack/react-query';

import { HOME_NOTIFICATIONS_QUERY_KEY } from '@/features/home/hooks/useHomeNotifications';

import { updateNotification } from '../api/notificationsApi';
import { NOTIFICATIONS_QUERY_KEY } from './useNotificationsList';

export function useNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationID: number) => updateNotification(notificationID, true),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: HOME_NOTIFICATIONS_QUERY_KEY }),
      ]),
  });
}
