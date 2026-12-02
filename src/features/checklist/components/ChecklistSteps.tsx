'use client';

import Image from 'next/image';
import Link from 'next/link';

import { FEATURES } from '@/shared/lib/features';
import { formatDateTime } from '@/shared/lib/formatDateTime';
import { LOGIN_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useChecklistSteps } from '../hooks/useChecklistSteps';
import { useChecklistStepUpdate } from '../hooks/useChecklistStepUpdate';
import { toChecklistErrorModel } from '../model/checklistModel';
import type { ChecklistModel, ChecklistStepModel } from '../model/checklistModel';

const CHECK_ICON_SIZE = 16;
const ARROW_ICON_SIZE = 24;
const SKELETON_STEP_COUNT = 5;
const STEPS_ERROR_MESSAGE = '체크리스트를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const UPDATE_ERROR_MESSAGE = '단계를 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.';

const STEP_CARD_CLASS_NAME =
  'border-line bg-surface flex items-center gap-3 rounded-[14px] border p-4 lg:gap-3.5 lg:rounded-2xl lg:p-5';
const SIDE_CARD_CLASS_NAME =
  'border-line bg-surface flex flex-col rounded-[14px] border p-[18px] lg:rounded-2xl lg:p-6';

export function ChecklistSteps() {
  const { data, isPending, isError, error } = useChecklistSteps();
  const update = useChecklistStepUpdate();

  if (isPending) {
    return <ChecklistSkeleton />;
  }

  if (isError) {
    return <ChecklistError error={error} fallbackMessage={STEPS_ERROR_MESSAGE} />;
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
      <div className="flex min-w-0 flex-col gap-3 lg:flex-1">
        {update.isError && (
          <ChecklistError error={update.error} fallbackMessage={UPDATE_ERROR_MESSAGE} />
        )}
        <ol className="flex flex-col gap-3">
          {data.steps.map((step) => (
            <ChecklistStepCard
              key={step.step}
              step={step}
              isUpdating={update.isPending && update.variables.step === step.step}
              isDisabled={update.isPending}
              onToggle={() => update.mutate({ step: step.step, isCompleted: !step.isCompleted })}
            />
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-4 lg:w-[432px] lg:shrink-0 lg:gap-6">
        <ChecklistProgress checklist={data} />
        <ChecklistHelp />
      </div>
    </div>
  );
}

type ChecklistStepCardProps = {
  step: ChecklistStepModel;
  isUpdating: boolean;
  isDisabled: boolean;
  onToggle: () => void;
};

function ChecklistStepCard({ step, isUpdating, isDisabled, onToggle }: ChecklistStepCardProps) {
  return (
    <li className={STEP_CARD_CLASS_NAME}>
      <span
        className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
          step.isCompleted ? 'bg-brand' : 'bg-subtle text-content-tertiary'
        }`}
      >
        {step.isCompleted ? (
          <Image
            src="/icons/check-on-brand.svg"
            alt="완료"
            width={CHECK_ICON_SIZE}
            height={CHECK_ICON_SIZE}
          />
        ) : (
          step.order
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p
          className={`text-[15px] font-medium wrap-break-word lg:text-base ${
            step.isCompleted ? 'text-content-tertiary' : ''
          }`}
        >
          {step.title}
        </p>
        {step.completedAt && (
          <p className="text-[13px] text-content-secondary">
            {formatDateTime(step.completedAt)}에 완료했어요
          </p>
        )}
      </div>
      <button
        type="button"
        aria-busy={isUpdating}
        disabled={isDisabled}
        onClick={onToggle}
        className={`shrink-0 rounded-[10px] px-3.5 py-2 text-sm font-bold disabled:opacity-50 ${
          step.isCompleted ? 'border border-line text-content-secondary' : 'bg-brand text-on-brand'
        }`}
      >
        {step.isCompleted ? '되돌리기' : '완료했어요'}
      </button>
    </li>
  );
}

type ChecklistProgressProps = {
  checklist: ChecklistModel;
};

function ChecklistProgress({ checklist }: ChecklistProgressProps) {
  return (
    <section className={`${SIDE_CARD_CLASS_NAME} gap-3 lg:gap-4`}>
      <h2 className="text-sm font-medium text-content-secondary lg:text-[15px]">진행률</h2>
      <p className="flex items-baseline gap-2">
        <span className="text-[32px] leading-[1.4] font-bold text-brand lg:text-4xl">
          {checklist.progressPercent}%
        </span>
        <span className="text-sm font-medium text-content-secondary lg:text-[15px]">
          {checklist.completedCount} / {checklist.steps.length} 단계
        </span>
      </p>
      <div
        role="progressbar"
        aria-label="진행률"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={checklist.progressPercent}
        className="h-2.5 overflow-hidden rounded-[5px] bg-subtle"
      >
        <div
          className="h-full rounded-[5px] bg-brand transition-[width]"
          style={{ width: `${checklist.progressPercent}%` }}
        />
      </div>
      <p className="text-sm">
        {checklist.remainingCount > 0
          ? `${checklist.remainingCount}단계만 더 하면 준비가 끝나요`
          : '모든 단계를 마쳤어요'}
      </p>
    </section>
  );
}

function ChecklistHelp() {
  const manual = FEATURES.manual;

  return (
    <section className={`${SIDE_CARD_CLASS_NAME} gap-1`}>
      <h2 className="text-base font-bold lg:text-lg">도움이 필요하면</h2>
      <Link href={manual.path} className="flex items-center gap-3 py-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-weak">
          <span
            aria-hidden
            className="size-6 bg-brand mask-contain mask-center mask-no-repeat"
            style={{ maskImage: `url(${manual.iconPath})` }}
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-bold">{manual.title}</span>
          <span className="text-[13px] text-content-secondary">막히는 상황별 해결 방법</span>
        </span>
        <Image
          src="/icons/arrow-right.svg"
          alt=""
          width={ARROW_ICON_SIZE}
          height={ARROW_ICON_SIZE}
          className="shrink-0"
        />
      </Link>
    </section>
  );
}

type ChecklistErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function ChecklistError({ error, fallbackMessage }: ChecklistErrorProps) {
  const { message, isLoginRequired } = toChecklistErrorModel(error, fallbackMessage);

  return (
    <section className={`${SIDE_CARD_CLASS_NAME} gap-3`}>
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
          로그인하러 가기
        </Link>
      )}
    </section>
  );
}

function ChecklistSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
      <div className="flex min-w-0 flex-col gap-3 lg:flex-1">
        {Array.from({ length: SKELETON_STEP_COUNT }, (_, index) => (
          <div key={index} className={STEP_CARD_CLASS_NAME}>
            <div className="size-7 animate-pulse rounded-full bg-subtle" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-subtle" />
          </div>
        ))}
      </div>
      <div className={`${SIDE_CARD_CLASS_NAME} gap-3 lg:w-[432px] lg:shrink-0`}>
        <div className="h-6 w-1/3 animate-pulse rounded bg-subtle" />
        <div className="h-24 animate-pulse rounded-[10px] bg-subtle" />
      </div>
    </div>
  );
}
