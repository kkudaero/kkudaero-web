import { useMutation } from '@tanstack/react-query';

import { postDutyEstimate } from '../api/calculatorApi';
import { toDutyEstimateModel } from '../model/calculatorModel';
import type { DutyEstimateFormModel } from '../model/calculatorModel';

export function useCalculatorDutyEstimate() {
  return useMutation({
    mutationFn: async (form: DutyEstimateFormModel) =>
      toDutyEstimateModel(await postDutyEstimate(form), form),
  });
}
