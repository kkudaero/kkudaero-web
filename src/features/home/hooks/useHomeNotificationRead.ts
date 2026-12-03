import { useMutation, useQueryClient } from '@tanstack/react-query';

import { NOTIFICATIONS_QUERY_KEY } from '@/features/notifications/hooks/useNotificationsList';

import { updateHomeNotification } from '../api/homeApi';
import { HOME_NOTIFICATIONS_QUERY_KEY } from './useHomeNotifications';

export function useHomeNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationID: number) => updateHomeNotification(notificationID, true),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: HOME_NOTIFICATIONS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY }),
      ]),
  });
}
