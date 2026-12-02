import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createOrder, updateOrder } from '../api/ordersApi';
import { toOrderModel } from '../model/ordersModel';
import type { OrderFormModel } from '../model/ordersModel';

export function useOrdersSave(orderID: number | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (form: OrderFormModel) =>
      toOrderModel(orderID === null ? await createOrder(form) : await updateOrder(orderID, form)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
  });
}
