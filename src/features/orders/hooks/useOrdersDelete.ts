import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteOrder } from '../api/ordersApi';

export function useOrdersDelete(orderID: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteOrder(orderID),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['orders', 'detail', orderID] });
      return queryClient.invalidateQueries({ queryKey: ['orders', 'list'] });
    },
  });
}
