import { useInfiniteQuery } from '@tanstack/react-query';

import { fetchNotifications } from '../api/notificationsApi';
import { toNotificationsListModel, toNotificationsPageModel } from '../model/notificationsModel';

export const NOTIFICATIONS_QUERY_KEY = ['notifications'];

export function useNotificationsList() {
  return useInfiniteQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: async ({ pageParam }) =>
      toNotificationsPageModel(await fetchNotifications(pageParam), new Date()),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => (lastPage.hasNext ? lastPage.page + 1 : undefined),
    select: (data) => toNotificationsListModel(data.pages),
    retry: false,
  });
}
