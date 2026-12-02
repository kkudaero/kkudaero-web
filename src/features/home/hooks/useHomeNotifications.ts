import { useQuery } from '@tanstack/react-query';

import { fetchHomeNotifications } from '../api/homeApi';
import { toHomeNotificationListModel } from '../model/homeModel';

export const HOME_NOTIFICATIONS_QUERY_KEY = ['home', 'notifications'];

export function useHomeNotifications() {
  return useQuery({
    queryKey: HOME_NOTIFICATIONS_QUERY_KEY,
    queryFn: async () => toHomeNotificationListModel(await fetchHomeNotifications()),
    retry: false,
  });
}
