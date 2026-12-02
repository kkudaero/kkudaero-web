import { useQuery } from '@tanstack/react-query';

import { fetchHomeOrders } from '../api/homeApi';
import { toHomeOrderStatsModel } from '../model/homeModel';

export function useHomeOrderStats() {
  return useQuery({
    queryKey: ['orders', 'home'],
    queryFn: async () => toHomeOrderStatsModel(await fetchHomeOrders()),
    retry: false,
  });
}
