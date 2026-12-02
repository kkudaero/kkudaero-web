import { useQuery } from '@tanstack/react-query';

import { fetchOrder } from '../api/ordersApi';
import { toOrderModel } from '../model/ordersModel';

export function useOrdersDetail(orderID: number) {
  return useQuery({
    queryKey: ['orders', 'detail', orderID],
    queryFn: async () => toOrderModel(await fetchOrder(orderID)),
    retry: false,
  });
}
