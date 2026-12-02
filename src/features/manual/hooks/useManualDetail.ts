import { skipToken, useQuery } from '@tanstack/react-query';

import { fetchManual } from '../api/manualApi';
import { toManualModel } from '../model/manualModel';
import type { ManualSituationType } from '../model/manualModel';

export function useManualDetail(situation: ManualSituationType | null) {
  return useQuery({
    queryKey: ['manual', 'detail', situation],
    queryFn:
      situation === null ? skipToken : async () => toManualModel(await fetchManual(situation)),
    retry: false,
  });
}
