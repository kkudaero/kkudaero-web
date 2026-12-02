import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateHomeNotification } from '../api/homeApi';
import { HOME_NOTIFICATIONS_QUERY_KEY } from './useHomeNotifications';

export function useHomeNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationID: number) => updateHomeNotification(notificationID, true),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: HOME_NOTIFICATIONS_QUERY_KEY }),
  });
}
