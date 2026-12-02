import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';

import type { ManualSituationType } from '../model/manualModel';

export async function fetchManuals() {
  const { data, error, response } = await apiClient.GET('/api/v1/manuals');

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function fetchManual(situation: ManualSituationType) {
  const { data, error, response } = await apiClient.GET('/api/v1/manuals/{situation}', {
    params: { path: { situation } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
