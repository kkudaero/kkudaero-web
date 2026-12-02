'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { formatDate } from '@/shared/lib/formatDateTime';
import { formatJPY } from '@/shared/lib/formatNumber';
import { LOGIN_PATH, ORDER_NEW_PATH, toOrderPath } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useOrdersList } from '../hooks/useOrdersList';
import { ORDER_STATUS_LIST, toOrderErrorModel } from '../model/ordersModel';
import type { OrderStatusModel, OrderSummaryModel } from '../model/ordersModel';
import { OrdersStatusBadge } from './OrdersStatusBadge';

const FIRST_PAGE = 0;
const EMPTY_VALUE = '—';
const DETAIL_SEPARATOR = ' · ';
const ERROR_MESSAGE = '주문 목록을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const COLUMNS = ['상품', '고객', '진행 상태', '통관', '국제 운송장', '업데이트'];

const CARD_CLASS_NAME = 'border-line bg-surface rounded-[14px] border lg:rounded-2xl';
const FILTER_CLASS_NAME =
  'shrink-0 rounded-full border px-3 py-2 text-[13px] font-bold whitespace-nowrap lg:px-3.5 lg:text-sm';
const PAGE_BUTTON_CLASS_NAME =
  'border-line bg-surface rounded-[10px] border px-3.5 py-2 text-sm font-bold disabled:opacity-40';
const CELL_CLASS_NAME = 'px-3 py-4 first:pl-6 last:pr-6';

type OrdersListProps = {
  header: ReactNode;
};

export function OrdersList({ header }: OrdersListProps) {
  const [status, setStatus] = useState<OrderStatusModel | null>(null);
  const [page, setPage] = useState(FIRST_PAGE);
  const { data, error, isPending, isError, isPlaceholderData } = useOrdersList(status, page);

  function handleStatusChange(nextStatus: OrderStatusModel | null) {
    setStatus(nextStatus);
    setPage(FIRST_PAGE);
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        {header}
        <Link
          href={ORDER_NEW_PATH}
          className="shrink-0 rounded-[10px] bg-brand px-3.5 py-2.5 text-sm font-bold text-on-brand lg:px-5 lg:py-3 lg:text-[15px]"
        >
          + 주문 추가
        </Link>
      </div>
      <div className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
        <FilterButton
          label="전체"
          isSelected={status === null}
          onSelect={() => handleStatusChange(null)}
        />
        {ORDER_STATUS_LIST.map((item) => (
          <FilterButton
            key={item.status}
            label={item.label}
            isSelected={status === item.status}
            onSelect={() => handleStatusChange(item.status)}
          />
        ))}
      </div>
      {isPending && <div aria-busy className={`${CARD_CLASS_NAME} h-40 animate-pulse`} />}
      {isError && <OrdersListError error={error} />}
      {data && data.orders.length === 0 && (
        <p className={`${CARD_CLASS_NAME} p-[18px] text-sm text-content-secondary lg:p-6`}>
          {status === null && data.page === FIRST_PAGE
            ? '아직 등록한 주문이 없어요. 주문 추가를 눌러 첫 주문을 적어 보세요.'
            : '여기에 해당하는 주문이 없어요.'}
        </p>
      )}
      {data && data.orders.length > 0 && (
        <div className={isPlaceholderData ? 'opacity-60' : undefined}>
          <ul className="flex flex-col gap-3 lg:hidden">
            {data.orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
          <div className={`${CARD_CLASS_NAME} hidden overflow-hidden lg:block`}>
            <table className="w-full table-fixed text-left text-sm">
              <thead className="border-b border-line bg-subtle text-[13px] text-content-secondary">
                <tr>
                  {COLUMNS.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-3 py-3 font-bold first:w-[26%] first:pl-6 last:pr-6"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.orders.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {data && (data.page > FIRST_PAGE || data.hasNext) && (
        <nav aria-label="주문 목록 페이지" className="flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={data.page === FIRST_PAGE}
            onClick={() => setPage(data.page - 1)}
            className={PAGE_BUTTON_CLASS_NAME}
          >
            이전
          </button>
          <span className="text-[13px] font-medium text-content-secondary">
            {data.page + 1} 페이지
          </span>
          <button
            type="button"
            disabled={!data.hasNext}
            onClick={() => setPage(data.page + 1)}
            className={PAGE_BUTTON_CLASS_NAME}
          >
            다음
          </button>
        </nav>
      )}
    </>
  );
}

type FilterButtonProps = {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
};

function FilterButton({ label, isSelected, onSelect }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`${FILTER_CLASS_NAME} ${
        isSelected
          ? 'border-content-primary bg-content-primary text-on-brand'
          : 'border-line bg-surface text-content-primary'
      }`}
    >
      {label}
    </button>
  );
}

type OrderItemProps = {
  order: OrderSummaryModel;
};

function OrderCard({ order }: OrderItemProps) {
  return (
    <li>
      <Link href={toOrderPath(order.id)} className={`${CARD_CLASS_NAME} flex flex-col gap-2 p-4`}>
        <span className="flex items-center justify-between gap-2.5">
          <span className="min-w-0 truncate text-[15px] font-bold">{order.productName}</span>
          <OrdersStatusBadge status={order.status} />
        </span>
        <span className="truncate text-xs text-content-tertiary">{toPurchaseSummary(order)}</span>
        <span className="flex items-center justify-between gap-2.5">
          <span className="min-w-0 truncate text-[13px] text-content-secondary">
            {order.internationalTrackingNumber ?? '운송장번호 없음'}
          </span>
          <span className="shrink-0 text-[15px] font-bold">{formatJPY(order.itemPriceJPY)}</span>
        </span>
      </Link>
    </li>
  );
}

function OrderRow({ order }: OrderItemProps) {
  return (
    <tr>
      <td className={CELL_CLASS_NAME}>
        <Link href={toOrderPath(order.id)} className="flex flex-col gap-0.5">
          <span className="truncate text-[15px] font-medium">{order.productName}</span>
          <span className="truncate text-xs text-content-tertiary">
            {order.purchaseSource}
            {DETAIL_SEPARATOR}
            {formatJPY(order.itemPriceJPY)}
          </span>
        </Link>
      </td>
      <TextCell value={order.recipientName} />
      <td className={CELL_CLASS_NAME}>
        <OrdersStatusBadge status={order.status} />
      </td>
      <TextCell value={order.customsStatus} />
      <TextCell value={order.internationalTrackingNumber} />
      <td className={`${CELL_CLASS_NAME} truncate text-content-secondary`}>
        {order.updatedAt ? formatDate(order.updatedAt) : EMPTY_VALUE}
      </td>
    </tr>
  );
}

type TextCellProps = {
  value: string | null;
};

function TextCell({ value }: TextCellProps) {
  return (
    <td className={`${CELL_CLASS_NAME} truncate ${value ? '' : 'text-content-tertiary'}`}>
      {value ?? EMPTY_VALUE}
    </td>
  );
}

type OrdersListErrorProps = {
  error: unknown;
};

function OrdersListError({ error }: OrdersListErrorProps) {
  const { message, isLoginRequired } = toOrderErrorModel(error, ERROR_MESSAGE);

  return (
    <section className={`${CARD_CLASS_NAME} flex flex-col gap-3 p-[18px] lg:p-6`}>
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
          로그인하러 가기
        </Link>
      )}
    </section>
  );
}

function toPurchaseSummary(order: OrderSummaryModel) {
  return [order.purchaseSource, order.purchaseDate ? formatDate(order.purchaseDate) : '']
    .filter(Boolean)
    .join(DETAIL_SEPARATOR);
}
