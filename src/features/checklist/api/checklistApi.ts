import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';

import type { ChecklistStepType } from '../model/checklistModel';

export async function fetchChecklistSteps() {
  const { data, error, response } = await apiClient.GET('/api/v1/checklist-steps');

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateChecklistStep(step: ChecklistStepType, isCompleted: boolean) {
  const { data, error, response } = await apiClient.PATCH('/api/v1/checklist-steps/{step}', {
    params: { path: { step } },
    body: { isCompleted },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
