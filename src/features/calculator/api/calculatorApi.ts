import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type DutyEstimateRequest = components['schemas']['DutyEstimateRequest'];

export async function postDutyEstimate(request: DutyEstimateRequest) {
  const { data, error, response } = await apiClient.POST('/api/v1/duty-estimates', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
