import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type ChecklistStepResponse = components['schemas']['ChecklistStepResponse'];

const PERCENT = 100;

export type ChecklistStepType = NonNullable<ChecklistStepResponse['step']>;

export type ChecklistStepModel = {
  step: ChecklistStepType;
  order: number;
  title: string;
  isCompleted: boolean;
  completedAt: Date | null;
};

export type ChecklistModel = {
  steps: ChecklistStepModel[];
  completedCount: number;
  remainingCount: number;
  progressPercent: number;
};

export type ChecklistErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function toChecklistModel(responses: ChecklistStepResponse[] | undefined): ChecklistModel {
  return toChecklistProgressModel(
    (responses ?? []).flatMap(toChecklistStepModels).sort((a, b) => a.order - b.order),
  );
}

export function toChecklistStepModel(
  response: ChecklistStepResponse | undefined,
): ChecklistStepModel {
  const [step] = response ? toChecklistStepModels(response) : [];

  if (!step) {
    throw new Error('체크리스트 단계 응답에 데이터가 없습니다.');
  }

  return step;
}

export function toChecklistModelWithStep(
  checklist: ChecklistModel,
  updatedStep: ChecklistStepModel,
): ChecklistModel {
  return toChecklistProgressModel(
    checklist.steps.map((step) => (step.step === updatedStep.step ? updatedStep : step)),
  );
}

export function toChecklistErrorModel(
  error: unknown,
  fallbackMessage: string,
): ChecklistErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 이용할 수 있어요.', isLoginRequired: true };
  }

  return { message: fallbackMessage, isLoginRequired: false };
}

function toChecklistProgressModel(steps: ChecklistStepModel[]): ChecklistModel {
  const completedCount = steps.filter((step) => step.isCompleted).length;

  return {
    steps,
    completedCount,
    remainingCount: steps.length - completedCount,
    progressPercent: steps.length === 0 ? 0 : Math.round((completedCount / steps.length) * PERCENT),
  };
}

function toChecklistStepModels(response: ChecklistStepResponse): ChecklistStepModel[] {
  if (response.step === undefined || response.order === undefined) {
    return [];
  }

  return [
    {
      step: response.step,
      order: response.order,
      title: response.title ?? '',
      isCompleted: response.isCompleted === true,
      completedAt: response.completedAt ? new Date(response.completedAt) : null,
    },
  ];
}
