import { useQuery } from '@tanstack/react-query';

import { fetchCustomsOrders } from '../api/customsApi';
import { toCustomsOrderListModel } from '../model/customsModel';

export function useCustomsOrders() {
  return useQuery({
    queryKey: ['customs', 'orders'],
    queryFn: async () => toCustomsOrderListModel(await fetchCustomsOrders()),
    retry: false,
  });
}
