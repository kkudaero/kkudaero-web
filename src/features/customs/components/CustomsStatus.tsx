'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

import { FEATURES } from '@/shared/lib/features';
import { formatDateTime } from '@/shared/lib/formatDateTime';
import { LOGIN_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useCustomsOrders } from '../hooks/useCustomsOrders';
import { useCustomsStatus } from '../hooks/useCustomsStatus';
import { toCustomsErrorModel } from '../model/customsModel';
import type {
  CustomsEventModel,
  CustomsOrderListModel,
  CustomsOrderModel,
  CustomsStatusModel,
} from '../model/customsModel';

const ORDER_FIELD_NAME = 'orderID';
const EMPTY_VALUE = '-';
const DETAIL_SEPARATOR = ' · ';
const ORDERS_ERROR_MESSAGE = '주문 목록을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const STATUS_ERROR_MESSAGE = '통관 진행 정보를 불러오지 못했어요. 잠시 뒤 다시 조회해 주세요.';

const CARD_CLASS_NAME =
  'border-line bg-surface flex flex-col gap-3 rounded-[14px] border p-[18px] lg:gap-4 lg:rounded-2xl lg:p-6';
const CARD_TITLE_CLASS_NAME = 'text-base font-bold lg:text-lg';
const GUIDE_CLASS_NAME = 'text-content-secondary text-sm leading-normal';
const LINK_CLASS_NAME = 'text-brand text-sm font-bold';

type CustomsStatusProps = {
  header: ReactNode;
};

export function CustomsStatus({ header }: CustomsStatusProps) {
  const [selectedOrderID, setSelectedOrderID] = useState<number | null>(null);
  const orders = useCustomsOrders();
  const status = useCustomsStatus(selectedOrderID);
  const selectedOrder = orders.data?.orders.find((order) => order.id === selectedOrderID);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = new FormData(event.currentTarget).get(ORDER_FIELD_NAME);

    if (typeof value !== 'string' || value === '') {
      return;
    }

    const orderID = Number(value);

    if (orderID === selectedOrderID) {
      void status.refetch();
      return;
    }

    setSelectedOrderID(orderID);
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        {header}
        {orders.data && orders.data.orders.length > 0 && (
          <form onSubmit={handleSubmit} className="flex gap-2 lg:w-[334px] lg:shrink-0">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line bg-surface px-3.5 focus-within:border-brand">
              <span className="sr-only">조회할 주문</span>
              <span
                aria-hidden
                className="size-[18px] shrink-0 bg-content-secondary mask-contain mask-center mask-no-repeat lg:hidden"
                style={{ maskImage: `url(${FEATURES.customs.iconPath})` }}
              />
              <select
                name={ORDER_FIELD_NAME}
                required
                defaultValue=""
                className="min-w-0 flex-1 truncate bg-transparent py-3 text-[15px] font-medium outline-none"
              >
                <option value="" disabled>
                  주문을 선택해 주세요
                </option>
                {orders.data.orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    {order.internationalTrackingNumber}
                    {DETAIL_SEPARATOR}
                    {order.productName}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              disabled={status.isFetching}
              className="shrink-0 rounded-[10px] bg-brand px-4 py-3 text-[15px] font-bold text-on-brand disabled:opacity-50 lg:px-5"
            >
              조회
            </button>
          </form>
        )}
      </div>
      {orders.isPending && <CustomsSkeleton />}
      {orders.isError && (
        <CustomsError error={orders.error} fallbackMessage={ORDERS_ERROR_MESSAGE} />
      )}
      {orders.data && !selectedOrder && <CustomsGuide orderList={orders.data} />}
      {selectedOrder && (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
          <div className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-6">
            <CustomsOrderCard
              order={selectedOrder}
              statusLabel={status.data?.statusLabel ?? null}
            />
            {status.isFetching && <CustomsSkeleton />}
            {!status.isFetching && status.isError && (
              <CustomsError error={status.error} fallbackMessage={STATUS_ERROR_MESSAGE} />
            )}
            {!status.isFetching && status.data && <CustomsTimeline events={status.data.events} />}
          </div>
          {!status.isFetching && status.data && <CustomsSummary status={status.data} />}
        </div>
      )}
    </>
  );
}

type CustomsGuideProps = {
  orderList: CustomsOrderListModel;
};

function CustomsGuide({ orderList }: CustomsGuideProps) {
  const hasOrders = orderList.orders.length > 0;

  return (
    <section className={CARD_CLASS_NAME}>
      <p className={GUIDE_CLASS_NAME}>
        {hasOrders
          ? '주문을 선택하고 조회를 누르면 관세청의 통관 진행 상태를 보여 드려요.'
          : '국제 운송장번호가 있는 주문이 없어요. 주문에 국제 운송장번호를 입력하면 통관 진행 상태를 조회할 수 있어요.'}
      </p>
      {hasOrders && orderList.hasOrderWithoutTrackingNumber && (
        <p className={GUIDE_CLASS_NAME}>국제 운송장번호가 없는 주문은 목록에 나오지 않아요.</p>
      )}
      {orderList.hasMoreOrders && (
        <p className={GUIDE_CLASS_NAME}>최근에 등록한 주문 100건까지만 보여 드려요.</p>
      )}
      {!hasOrders && (
        <Link href={FEATURES.orders.path} className={LINK_CLASS_NAME}>
          {FEATURES.orders.title}으로 가기
        </Link>
      )}
    </section>
  );
}

type CustomsOrderCardProps = {
  order: CustomsOrderModel;
  statusLabel: string | null;
};

function CustomsOrderCard({ order, statusLabel }: CustomsOrderCardProps) {
  return (
    <section className={CARD_CLASS_NAME}>
      <div className="flex items-center justify-between gap-2.5 lg:justify-start">
        <h2 className="min-w-0 truncate text-[17px] font-bold lg:text-xl">{order.productName}</h2>
        {statusLabel && (
          <span className="shrink-0 rounded-full bg-brand-weak px-2 py-[3px] text-xs font-medium text-brand lg:px-2.5 lg:font-bold">
            {statusLabel}
          </span>
        )}
      </div>
      <dl className="flex flex-col gap-3 lg:flex-row">
        <OrderField label="운송장번호" value={order.internationalTrackingNumber} />
        <OrderField label="구매처" value={order.purchaseSource} />
        <OrderField label="수취인" value={order.recipientName} />
        <OrderField label="통관부호" value={order.maskedPersonalCustomsCode} />
      </dl>
    </section>
  );
}

type OrderFieldProps = {
  label: string;
  value: string | null;
};

function OrderField({ label, value }: OrderFieldProps) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 text-[13px] lg:flex-1 lg:flex-col lg:items-start lg:gap-1 lg:rounded-[10px] lg:bg-subtle lg:px-3.5 lg:py-3">
      <dt className="shrink-0 text-content-secondary lg:text-xs lg:font-medium">{label}</dt>
      <dd className="max-w-full min-w-0 truncate font-medium lg:text-sm lg:font-bold">
        {value || EMPTY_VALUE}
      </dd>
    </div>
  );
}

type CustomsTimelineProps = {
  events: CustomsEventModel[];
};

function CustomsTimeline({ events }: CustomsTimelineProps) {
  return (
    <section className={CARD_CLASS_NAME}>
      <h2 className={CARD_TITLE_CLASS_NAME}>진행 상황</h2>
      {events.length === 0 && <p className={GUIDE_CLASS_NAME}>아직 단계별 이력이 없어요.</p>}
      <ol className="flex flex-col">
        {events.map((event, index) => (
          <li key={index} className="flex gap-3 lg:gap-3.5">
            <div className="flex w-3.5 shrink-0 flex-col items-center pt-1 lg:w-5 lg:pt-0">
              <span className="size-3 shrink-0 rounded-full bg-brand lg:size-5" />
              {index < events.length - 1 && <span className="w-0.5 flex-1 bg-brand" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 pb-4 lg:pb-3">
              <p className="text-[15px] font-bold lg:font-medium">{event.type || EMPTY_VALUE}</p>
              <p className="text-[13px] wrap-break-word text-content-tertiary lg:text-content-secondary">
                {toEventDescription(event)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

type CustomsSummaryProps = {
  status: CustomsStatusModel;
};

function CustomsSummary({ status }: CustomsSummaryProps) {
  return (
    <section className={`${CARD_CLASS_NAME} lg:w-[432px] lg:shrink-0`}>
      <h2 className={CARD_TITLE_CLASS_NAME}>통관 상태</h2>
      <dl className="flex flex-col gap-3 text-sm">
        <SummaryRow label="통관 진행 상태" value={status.clearanceStatus} />
        <SummaryRow label="화물 진행 상태" value={status.progressStatus} />
        <SummaryRow label="화물관리번호" value={status.cargoManagementNumber} />
        <SummaryRow
          label="마지막 처리"
          value={status.processedAt ? formatDateTime(status.processedAt) : ''}
        />
      </dl>
      <p className="rounded-[10px] bg-subtle p-3.5 text-[13px] leading-normal text-content-secondary lg:rounded-xl lg:p-4">
        상태 문구는 관세청이 알려 준 그대로예요.
        {status.fetchedAt && ` ${formatDateTime(status.fetchedAt)}에 조회한 결과예요.`} 통관 신고나
        세액 판단이 필요하면 배대지나 관세사에 문의하세요.
      </p>
    </section>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
};

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-content-secondary">{label}</dt>
      <dd className="min-w-0 text-right font-medium wrap-break-word">{value || EMPTY_VALUE}</dd>
    </div>
  );
}

type CustomsErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function CustomsError({ error, fallbackMessage }: CustomsErrorProps) {
  const { message, isLoginRequired } = toCustomsErrorModel(error, fallbackMessage);

  return (
    <section className={CARD_CLASS_NAME}>
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className={LINK_CLASS_NAME}>
          로그인하러 가기
        </Link>
      )}
    </section>
  );
}

function CustomsSkeleton() {
  return (
    <section aria-busy className={CARD_CLASS_NAME}>
      <div className="h-6 w-1/3 animate-pulse rounded bg-subtle" />
      <div className="h-24 animate-pulse rounded-[10px] bg-subtle" />
    </section>
  );
}

function toEventDescription(event: CustomsEventModel) {
  return [event.processedAt ? formatDateTime(event.processedAt) : '', event.location, event.detail]
    .filter(Boolean)
    .join(DETAIL_SEPARATOR);
}
