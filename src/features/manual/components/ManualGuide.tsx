'use client';

import Link from 'next/link';
import { useState } from 'react';

import { LOGIN_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useManualCopy } from '../hooks/useManualCopy';
import { useManualDetail } from '../hooks/useManualDetail';
import { useManualList } from '../hooks/useManualList';
import { toManualErrorModel } from '../model/manualModel';
import type {
  ManualModel,
  ManualNoticeModel,
  ManualSituationType,
  ManualSummaryModel,
} from '../model/manualModel';

const LIST_ERROR_MESSAGE = '매뉴얼 목록을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const DETAIL_ERROR_MESSAGE = '매뉴얼을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const COPY_ERROR_MESSAGE = '복사하지 못했어요. 문구를 직접 선택해서 복사해 주세요.';
const SKELETON_ITEM_COUNT = 6;

const CARD_CLASS_NAME = 'border-line bg-surface rounded-[14px] border lg:rounded-2xl';
const LAYOUT_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6';
const LIST_CLASS_NAME = `${CARD_CLASS_NAME} flex flex-col gap-1 p-3 lg:w-[280px] lg:shrink-0 lg:p-4`;
const DETAIL_CLASS_NAME = `${CARD_CLASS_NAME} flex min-w-0 flex-col gap-5 p-[18px] lg:flex-1 lg:p-8`;
const SECTION_TITLE_CLASS_NAME = 'text-base font-bold lg:text-[17px]';
const DRAFT_BADGE_CLASS_NAME =
  'bg-warning-weak text-warning shrink-0 rounded-full px-2.5 py-[3px] text-xs font-bold';

export function ManualGuide() {
  const [selectedSituation, setSelectedSituation] = useState<ManualSituationType | null>(null);
  const list = useManualList();
  const situation = selectedSituation ?? list.data?.[0]?.situation ?? null;
  const detail = useManualDetail(situation);

  if (list.isPending) {
    return <ManualSkeleton />;
  }

  if (list.isError) {
    return (
      <section className={DETAIL_CLASS_NAME}>
        <ManualError error={list.error} fallbackMessage={LIST_ERROR_MESSAGE} />
      </section>
    );
  }

  if (list.data.length === 0) {
    return (
      <section className={DETAIL_CLASS_NAME}>
        <p className="text-sm text-content-secondary">아직 준비된 매뉴얼이 없어요.</p>
      </section>
    );
  }

  return (
    <div className={LAYOUT_CLASS_NAME}>
      <nav aria-label="상황" className={LIST_CLASS_NAME}>
        <h2 className="px-2 pt-1 pb-2 text-sm font-bold text-content-secondary">상황</h2>
        {list.data.map((manual) => (
          <ManualSituationButton
            key={manual.situation}
            manual={manual}
            isSelected={manual.situation === situation}
            onSelect={() => setSelectedSituation(manual.situation)}
          />
        ))}
      </nav>
      {detail.isPending && <ManualDetailSkeleton />}
      {detail.isError && (
        <section className={DETAIL_CLASS_NAME}>
          <ManualError error={detail.error} fallbackMessage={DETAIL_ERROR_MESSAGE} />
        </section>
      )}
      {detail.data && <ManualDetail key={detail.data.situation} manual={detail.data} />}
    </div>
  );
}

type ManualSituationButtonProps = {
  manual: ManualSummaryModel;
  isSelected: boolean;
  onSelect: () => void;
};

function ManualSituationButton({ manual, isSelected, onSelect }: ManualSituationButtonProps) {
  return (
    <button
      type="button"
      aria-current={isSelected ? 'true' : undefined}
      onClick={onSelect}
      className={`flex items-center justify-between gap-2 rounded-[10px] px-3 py-[11px] text-left text-[15px] ${
        isSelected ? 'bg-brand-weak font-bold text-brand' : 'font-medium'
      }`}
    >
      <span className="min-w-0 wrap-break-word">{manual.title}</span>
      {!manual.isReviewed && <span className={DRAFT_BADGE_CLASS_NAME}>초안</span>}
    </button>
  );
}

type ManualDetailProps = {
  manual: ManualModel;
};

function ManualDetail({ manual }: ManualDetailProps) {
  return (
    <article className={DETAIL_CLASS_NAME}>
      <header className="flex flex-col gap-2">
        <h2 className="text-[22px] leading-[1.4] font-bold lg:text-[26px]">{manual.title}</h2>
        <p className="text-sm text-content-secondary lg:text-[15px]">{manual.summary}</p>
        {!manual.isReviewed && (
          <p className="flex items-start gap-2 text-[13px]">
            <span className={DRAFT_BADGE_CLASS_NAME}>검수 전 초안</span>
            <span className="pt-0.5 text-content-secondary">
              아직 검수를 받지 않은 내용이에요. 참고용으로만 써 주세요.
            </span>
          </p>
        )}
      </header>
      {manual.steps.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <h3 className={SECTION_TITLE_CLASS_NAME}>이렇게 대응해요</h3>
          <ol className="flex flex-col rounded-xl border border-line text-sm">
            {manual.steps.map((step, index) => (
              <li
                key={index}
                className="flex gap-3 border-b border-line px-4 py-3.5 last:border-b-0"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-subtle text-xs font-bold text-content-secondary">
                  {index + 1}
                </span>
                <span className="min-w-0 pt-0.5 leading-normal wrap-break-word">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {manual.notices.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <h3 className={SECTION_TITLE_CLASS_NAME}>고객에게 이렇게 안내해요</h3>
          <p className="text-[13px] text-content-secondary">
            중괄호로 묶인 부분은 주문에 맞게 바꿔서 보내 주세요.
          </p>
          {manual.notices.map((notice, index) => (
            <ManualNoticeCard key={index} notice={notice} />
          ))}
        </section>
      )}
      {manual.sources.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <h3 className={SECTION_TITLE_CLASS_NAME}>참고한 자료</h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {manual.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand underline underline-offset-2"
                >
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

type ManualNoticeCardProps = {
  notice: ManualNoticeModel;
};

function ManualNoticeCard({ notice }: ManualNoticeCardProps) {
  const { isCopied, isFailed, copyText } = useManualCopy();

  return (
    <div className="flex flex-col items-start gap-3 rounded-xl bg-subtle p-4">
      {notice.title && (
        <p className="text-[13px] font-bold text-content-secondary">{notice.title}</p>
      )}
      <p className="text-[15px] leading-normal wrap-break-word whitespace-pre-line">
        {notice.body}
      </p>
      <button
        type="button"
        onClick={() => void copyText(notice.body)}
        className="rounded-[10px] border border-line bg-surface px-5 py-3 text-[15px] font-bold"
      >
        <span aria-live="polite">{isCopied ? '복사했어요' : '문구 복사'}</span>
      </button>
      {isFailed && <ErrorMessage message={COPY_ERROR_MESSAGE} />}
    </div>
  );
}

type ManualErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function ManualError({ error, fallbackMessage }: ManualErrorProps) {
  const { message, isLoginRequired } = toManualErrorModel(error, fallbackMessage);

  return (
    <>
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
          로그인하러 가기
        </Link>
      )}
    </>
  );
}

function ManualSkeleton() {
  return (
    <div aria-busy className={LAYOUT_CLASS_NAME}>
      <div className={LIST_CLASS_NAME}>
        {Array.from({ length: SKELETON_ITEM_COUNT }, (_, index) => (
          <div key={index} className="h-11 animate-pulse rounded-[10px] bg-subtle" />
        ))}
      </div>
      <ManualDetailSkeleton />
    </div>
  );
}

function ManualDetailSkeleton() {
  return (
    <section aria-busy className={DETAIL_CLASS_NAME}>
      <div className="h-8 w-1/3 animate-pulse rounded bg-subtle" />
      <div className="h-40 animate-pulse rounded-xl bg-subtle" />
      <div className="h-32 animate-pulse rounded-xl bg-subtle" />
    </section>
  );
}
