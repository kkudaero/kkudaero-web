'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { useChecklistSteps } from '@/features/checklist/hooks/useChecklistSteps';
import { useManualDetail } from '@/features/manual/hooks/useManualDetail';
import { FEATURES } from '@/shared/lib/features';
import { formatDateTime } from '@/shared/lib/formatDateTime';
import { LOGIN_PATH, NOTIFICATIONS_PATH, ORDER_NEW_PATH, toOrderPath } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { HOME_ORDER_PAGE_SIZE } from '../api/homeApi';
import { useHomeNotificationRead } from '../hooks/useHomeNotificationRead';
import { useHomeNotifications } from '../hooks/useHomeNotifications';
import { useHomeOrderStats } from '../hooks/useHomeOrderStats';
import { toHomeErrorModel } from '../model/homeModel';
import type { HomeNotificationModel } from '../model/homeModel';

const MANUAL_SITUATION = 'CUSTOMS_HOLD';
const MANUAL_STEP_COUNT = 3;
const CHECK_ICON_SIZE = 16;
const ALERT_ICON_SIZE = 24;
const EMPTY_COUNT = '-';
const ORDERS_ERROR_MESSAGE = '주문 현황을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const CHECKLIST_ERROR_MESSAGE = '체크리스트를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const NOTIFICATIONS_ERROR_MESSAGE = '통관 알림을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const MANUAL_ERROR_MESSAGE = '매뉴얼을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';

const CARD_CLASS_NAME =
  'border-line bg-surface flex min-w-0 flex-col gap-3 rounded-[14px] border p-[18px] lg:gap-4 lg:rounded-2xl lg:p-6';
const ROW_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6';
const MAIN_COLUMN_CLASS_NAME = 'lg:flex-1';
const SIDE_COLUMN_CLASS_NAME = 'lg:w-[432px] lg:shrink-0';
const CARD_LINK_CLASS_NAME = 'text-brand shrink-0 text-sm font-medium';
const SECONDARY_BUTTON_CLASS_NAME =
  'border-line bg-surface self-start rounded-[10px] border px-5 py-3 text-[15px] font-bold';
const GUIDE_CLASS_NAME = 'text-content-secondary text-sm leading-normal';

export function HomeDashboard() {
  const orderStats = useHomeOrderStats();
  const heldCount = orderStats.data?.customsHeldCount ?? 0;

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <header className="flex flex-col gap-1.5 lg:gap-1">
          <h1 className="text-2xl leading-[1.3] font-bold lg:text-[26px] lg:leading-[1.4]">
            안녕하세요
          </h1>
          <p className="text-sm text-content-secondary lg:text-[15px]">
            {heldCount > 0
              ? `확인이 필요한 통관이 ${heldCount}건 있어요`
              : '주문과 통관 상황을 한눈에 확인해요'}
          </p>
        </header>
        <Link
          href={ORDER_NEW_PATH}
          className="self-start rounded-[10px] bg-brand px-5 py-3 text-[15px] font-bold text-on-brand lg:self-auto"
        >
          + 주문 추가
        </Link>
      </div>
      <section aria-label="주문 현황" className="flex flex-col gap-3">
        {orderStats.isError && (
          <HomeError error={orderStats.error} fallbackMessage={ORDERS_ERROR_MESSAGE} />
        )}
        <dl aria-busy={orderStats.isPending} className="grid grid-cols-3 gap-2 lg:gap-4">
          <HomeStat label="진행 중 주문" count={orderStats.data?.activeCount} />
          <HomeStat label="통관 진행" count={orderStats.data?.inCustomsCount} />
          <HomeStat label="통관 보류" count={orderStats.data?.customsHeldCount} isAlert />
        </dl>
        {orderStats.data?.hasMoreOrders && (
          <p className="text-[13px] text-content-secondary">
            최근에 등록한 주문 {HOME_ORDER_PAGE_SIZE}건 안에서 센 숫자예요.
          </p>
        )}
      </section>
      <div className={ROW_CLASS_NAME}>
        <HomeChecklistCard />
        <HomeNotificationCard />
      </div>
      <div className={ROW_CLASS_NAME}>
        <HomeCalculatorCard />
        <HomeManualCard />
      </div>
    </>
  );
}

type HomeStatProps = {
  label: string;
  count: number | undefined;
  isAlert?: boolean;
};

function HomeStat({ label, count, isAlert = false }: HomeStatProps) {
  const hasAlert = isAlert && count !== undefined && count > 0;

  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-[14px] border border-line bg-surface p-3.5 lg:gap-2 lg:rounded-2xl lg:p-6">
      <dt className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-content-secondary lg:text-sm">
        {label}
        {hasAlert && (
          <span className="rounded-full bg-danger-weak px-2.5 py-[3px] text-xs font-bold text-danger">
            확인 필요
          </span>
        )}
      </dt>
      <dd className="flex items-baseline gap-1">
        <span
          className={`text-2xl leading-[1.4] font-bold lg:text-[30px] ${hasAlert ? 'text-danger' : ''}`}
        >
          {count ?? EMPTY_COUNT}
        </span>
        <span className="text-sm font-medium text-content-secondary lg:text-[15px]">건</span>
      </dd>
    </div>
  );
}

function HomeChecklistCard() {
  const { data, isPending, isError, error } = useChecklistSteps();
  const nextStep = data?.steps.find((step) => !step.isCompleted);

  return (
    <section className={`${CARD_CLASS_NAME} ${MAIN_COLUMN_CLASS_NAME}`}>
      <HomeCardHeader title={FEATURES.checklist.title}>
        {data && (
          <span className="shrink-0 text-sm font-medium text-content-secondary">
            {data.completedCount} / {data.steps.length} 완료
          </span>
        )}
      </HomeCardHeader>
      {isPending && <HomeSkeleton />}
      {isError && <HomeError error={error} fallbackMessage={CHECKLIST_ERROR_MESSAGE} />}
      {data && (
        <>
          <div
            role="progressbar"
            aria-label="진행률"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={data.progressPercent}
            className="h-2 overflow-hidden rounded bg-subtle"
          >
            <div
              className="h-full rounded bg-brand"
              style={{ width: `${data.progressPercent}%` }}
            />
          </div>
          <ol className="flex flex-col gap-1">
            {data.steps.map((step) => {
              const isNext = step.step === nextStep?.step;

              return (
                <li
                  key={step.step}
                  className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] ${
                    isNext ? 'bg-brand-weak font-bold' : 'font-medium'
                  }`}
                >
                  {step.isCompleted ? (
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand">
                      <Image
                        src="/icons/check-on-brand.svg"
                        alt="완료"
                        width={CHECK_ICON_SIZE}
                        height={CHECK_ICON_SIZE}
                      />
                    </span>
                  ) : (
                    <span
                      className={`size-6 shrink-0 rounded-full border-2 bg-surface ${
                        isNext ? 'border-brand' : 'border-line'
                      }`}
                    />
                  )}
                  <span
                    className={`min-w-0 flex-1 wrap-break-word ${
                      step.isCompleted ? 'text-content-tertiary' : ''
                    }`}
                  >
                    {step.title}
                  </span>
                  {isNext && (
                    <span className="shrink-0 text-xs font-bold text-brand">지금 할 일</span>
                  )}
                </li>
              );
            })}
          </ol>
          <Link href={FEATURES.checklist.path} className={SECONDARY_BUTTON_CLASS_NAME}>
            체크리스트 열기
          </Link>
        </>
      )}
    </section>
  );
}

function HomeNotificationCard() {
  const { data, isPending, isError, error } = useHomeNotifications();
  const read = useHomeNotificationRead();

  return (
    <section className={`${CARD_CLASS_NAME} ${SIDE_COLUMN_CLASS_NAME}`}>
      <HomeCardHeader title="통관 알림">
        {data && data.unreadCount > 0 && (
          <span className="shrink-0 rounded-full bg-danger-weak px-2.5 py-[3px] text-xs font-bold text-danger">
            안 읽음 {data.unreadCount}
          </span>
        )}
        <Link href={NOTIFICATIONS_PATH} className={`ml-auto ${CARD_LINK_CLASS_NAME}`}>
          전체 보기
        </Link>
      </HomeCardHeader>
      {isPending && <HomeSkeleton />}
      {isError && <HomeError error={error} fallbackMessage={NOTIFICATIONS_ERROR_MESSAGE} />}
      {read.isError && (
        <ErrorMessage message="읽음으로 표시하지 못했어요. 잠시 뒤 다시 시도해 주세요." />
      )}
      {data && data.notifications.length === 0 && (
        <p className={GUIDE_CLASS_NAME}>
          아직 알림이 없어요. 주문의 통관 상태가 바뀌면 여기에 알려 드려요.
        </p>
      )}
      {data && data.notifications.length > 0 && (
        <ul className="flex flex-col">
          {data.notifications.map((notification) => (
            <HomeNotificationItem
              key={notification.id}
              notification={notification}
              isDisabled={read.isPending}
              onRead={() => read.mutate(notification.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

type HomeNotificationItemProps = {
  notification: HomeNotificationModel;
  isDisabled: boolean;
  onRead: () => void;
};

function HomeNotificationItem({ notification, isDisabled, onRead }: HomeNotificationItemProps) {
  return (
    <li className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
      <span
        aria-hidden
        className={`mt-1.5 size-2 shrink-0 rounded-full ${notification.isRead ? 'bg-line' : 'bg-danger'}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p
          className={`text-[15px] leading-normal wrap-break-word ${
            notification.isRead ? 'text-content-secondary' : 'font-medium'
          }`}
        >
          {notification.message}
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-content-tertiary">
          {notification.createdAt && <span>{formatDateTime(notification.createdAt)}</span>}
          {notification.orderID !== null && (
            <Link href={toOrderPath(notification.orderID)} className="font-medium text-brand">
              주문 보기
            </Link>
          )}
          {!notification.isRead && (
            <button
              type="button"
              disabled={isDisabled}
              onClick={onRead}
              className="font-medium text-content-secondary underline underline-offset-2 disabled:opacity-50"
            >
              읽음으로 표시
            </button>
          )}
        </p>
      </div>
    </li>
  );
}

function HomeCalculatorCard() {
  const calculator = FEATURES.calculator;

  return (
    <section className={`${CARD_CLASS_NAME} ${MAIN_COLUMN_CLASS_NAME}`}>
      <HomeCardHeader title={calculator.title} />
      <p className={GUIDE_CLASS_NAME}>{calculator.description}</p>
      <Link href={calculator.path} className={SECONDARY_BUTTON_CLASS_NAME}>
        계산하러 가기
      </Link>
    </section>
  );
}

function HomeManualCard() {
  const { data, isPending, isError, error } = useManualDetail(MANUAL_SITUATION);
  const manual = FEATURES.manual;

  return (
    <section className={`${CARD_CLASS_NAME} ${SIDE_COLUMN_CLASS_NAME}`}>
      <HomeCardHeader title={manual.title}>
        <Link href={manual.path} className={CARD_LINK_CLASS_NAME}>
          전체 보기
        </Link>
      </HomeCardHeader>
      {isPending && <HomeSkeleton />}
      {isError && <HomeError error={error} fallbackMessage={MANUAL_ERROR_MESSAGE} />}
      {data && (
        <>
          <p className="flex items-center gap-2.5 rounded-[10px] bg-warning-weak px-3.5 py-3 text-[15px] font-bold text-warning">
            <Image
              src="/icons/alert.svg"
              alt=""
              width={ALERT_ICON_SIZE}
              height={ALERT_ICON_SIZE}
              className="shrink-0"
            />
            {data.title}
            {!data.isReviewed && <span className="text-xs">검수 전 초안</span>}
          </p>
          <ol className="flex list-inside list-decimal flex-col gap-1.5 text-sm leading-normal">
            {data.steps.slice(0, MANUAL_STEP_COUNT).map((step, index) => (
              <li key={index} className="wrap-break-word">
                {step}
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

type HomeCardHeaderProps = {
  title: string;
  children?: ReactNode;
};

function HomeCardHeader({ title, children }: HomeCardHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="min-w-0 text-base font-bold lg:text-lg">{title}</h2>
      {children}
    </div>
  );
}

type HomeErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function HomeError({ error, fallbackMessage }: HomeErrorProps) {
  const { message, isLoginRequired } = toHomeErrorModel(error, fallbackMessage);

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

function HomeSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-3">
      <div className="h-6 w-1/3 animate-pulse rounded bg-subtle" />
      <div className="h-24 animate-pulse rounded-[10px] bg-subtle" />
    </div>
  );
}
