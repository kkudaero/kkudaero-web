import { useQuery } from '@tanstack/react-query';

import { fetchChecklistSteps } from '../api/checklistApi';
import { toChecklistModel } from '../model/checklistModel';

export const CHECKLIST_QUERY_KEY = ['checklist', 'steps'];

export function useChecklistSteps() {
  return useQuery({
    queryKey: CHECKLIST_QUERY_KEY,
    queryFn: async () => toChecklistModel(await fetchChecklistSteps()),
    retry: false,
  });
}
