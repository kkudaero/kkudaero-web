import { useMutation, useQueryClient } from '@tanstack/react-query';

import { HOME_NOTIFICATIONS_QUERY_KEY } from '@/features/home/hooks/useHomeNotifications';

import { postNotificationsReadAll } from '../api/notificationsApi';
import { NOTIFICATIONS_QUERY_KEY } from './useNotificationsList';

export function useNotificationsReadAll() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postNotificationsReadAll,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: HOME_NOTIFICATIONS_QUERY_KEY }),
      ]),
  });
}
