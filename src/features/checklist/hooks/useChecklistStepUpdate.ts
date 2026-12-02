import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateChecklistStep } from '../api/checklistApi';
import { toChecklistModelWithStep, toChecklistStepModel } from '../model/checklistModel';
import type { ChecklistModel, ChecklistStepType } from '../model/checklistModel';
import { CHECKLIST_QUERY_KEY } from './useChecklistSteps';

type ChecklistStepUpdateVariables = {
  step: ChecklistStepType;
  isCompleted: boolean;
};

export function useChecklistStepUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ step, isCompleted }: ChecklistStepUpdateVariables) =>
      toChecklistStepModel(await updateChecklistStep(step, isCompleted)),
    onSuccess: (updatedStep) => {
      queryClient.setQueryData<ChecklistModel>(CHECKLIST_QUERY_KEY, (checklist) =>
        checklist ? toChecklistModelWithStep(checklist, updatedStep) : checklist,
      );
    },
  });
}
