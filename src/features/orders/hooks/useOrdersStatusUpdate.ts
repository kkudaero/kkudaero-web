import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateOrderStatus } from '../api/ordersApi';
import { toOrderModel } from '../model/ordersModel';
import type { OrderStatusModel } from '../model/ordersModel';

export function useOrdersStatusUpdate(orderID: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (status: OrderStatusModel) =>
      toOrderModel(await updateOrderStatus(orderID, status)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
  });
}
