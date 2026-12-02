import { useQuery } from '@tanstack/react-query';

import { fetchManuals } from '../api/manualApi';
import { toManualSummaryModels } from '../model/manualModel';

export function useManualList() {
  return useQuery({
    queryKey: ['manual', 'list'],
    queryFn: async () => toManualSummaryModels(await fetchManuals()),
    retry: false,
  });
}
