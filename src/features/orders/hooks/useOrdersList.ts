import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { fetchOrders } from '../api/ordersApi';
import { toOrderListModel } from '../model/ordersModel';
import type { OrderStatusModel } from '../model/ordersModel';

export function useOrdersList(status: OrderStatusModel | null, page: number) {
  return useQuery({
    queryKey: ['orders', 'list', status, page],
    queryFn: async () => toOrderListModel(await fetchOrders(status, page)),
    placeholderData: keepPreviousData,
    retry: false,
  });
}
