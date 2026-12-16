import { useMutation, useQueryClient } from '@tanstack/react-query';

import { HOME_NOTIFICATIONS_QUERY_KEY } from '@/features/home/hooks/useHomeNotifications';
import { NOTIFICATIONS_QUERY_KEY } from '@/features/notifications/hooks/useNotificationsList';

import { createOrder, updateOrder } from '../api/ordersApi';
import { toOrderModel } from '../model/ordersModel';
import type { OrderFormModel } from '../model/ordersModel';

export function useOrdersSave(orderID: number | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (form: OrderFormModel) =>
      toOrderModel(orderID === null ? await createOrder(form) : await updateOrder(orderID, form)),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['orders'] }),
        queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: HOME_NOTIFICATIONS_QUERY_KEY }),
      ]),
  });
}
