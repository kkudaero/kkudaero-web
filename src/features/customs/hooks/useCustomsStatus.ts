import { skipToken, useQuery } from '@tanstack/react-query';

import { fetchCustomsStatus } from '../api/customsApi';
import { toCustomsStatusModel } from '../model/customsModel';

export function useCustomsStatus(orderID: number | null) {
  return useQuery({
    queryKey: ['customs', 'status', orderID],
    queryFn:
      orderID === null
        ? skipToken
        : async () => toCustomsStatusModel(await fetchCustomsStatus(orderID)),
    retry: false,
  });
}
