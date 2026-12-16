'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

import { FEATURES } from '@/shared/lib/features';
import { formatDate, formatDateTime } from '@/shared/lib/formatDateTime';
import { formatJPY } from '@/shared/lib/formatNumber';
import { LOGIN_PATH, ORDERS_PATH, toOrderEditPath } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useOrdersDelete } from '../hooks/useOrdersDelete';
import { useOrdersDetail } from '../hooks/useOrdersDetail';
import { useOrdersStatusUpdate } from '../hooks/useOrdersStatusUpdate';
import { ORDER_STATUS_LIST, toOrderErrorModel } from '../model/ordersModel';
import type { OrderModel } from '../model/ordersModel';
import { OrdersStatusBadge } from './OrdersStatusBadge';

const EMPTY_VALUE = '—';
const LOAD_ERROR_MESSAGE = '주문을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const STATUS_ERROR_MESSAGE = '진행 상태를 바꾸지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const DELETE_ERROR_MESSAGE = '주문을 삭제하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const DELETE_CONFIRM_MESSAGE =
  '주문과 함께 저장한 개인정보를 지워요. 되돌릴 수 없어요. 삭제할까요?';

const CARD_CLASS_NAME =
  'border-line bg-surface flex flex-col gap-3 rounded-[14px] border p-[18px] lg:rounded-2xl lg:p-6';
const CARD_TITLE_CLASS_NAME = 'text-base font-bold';
const BUTTON_CLASS_NAME = 'rounded-[10px] px-4 py-2.5 text-sm font-bold disabled:opacity-50';
const STATUS_BUTTON_CLASS_NAME =
  'rounded-full border px-3 py-2 text-[13px] font-bold disabled:opacity-50 lg:px-3.5 lg:text-sm';

type OrdersDetailProps = {
  orderID: number;
};

export function OrdersDetail({ orderID }: OrdersDetailProps) {
  const { data, error, isPending, isError } = useOrdersDetail(orderID);

  if (isPending) {
    return <div aria-busy className={`${CARD_CLASS_NAME} h-64 animate-pulse`} />;
  }

  if (isError) {
    return <OrderError error={error} fallbackMessage={LOAD_ERROR_MESSAGE} />;
  }

  return <OrderDetail order={data} />;
}

type OrderDetailProps = {
  order: OrderModel;
};

function OrderDetail({ order }: OrderDetailProps) {
  const router = useRouter();
  const statusUpdate = useOrdersStatusUpdate(order.id);
  const orderDelete = useOrdersDelete(order.id);

  function handleDelete() {
    if (window.confirm(DELETE_CONFIRM_MESSAGE)) {
      orderDelete.mutate(undefined, { onSuccess: () => router.push(ORDERS_PATH) });
    }
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Link href={ORDERS_PATH} className="text-[13px] font-medium text-content-tertiary">
            {FEATURES.orders.title} › 주문 상세
          </Link>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <h1 className="min-w-0 text-2xl leading-[1.3] font-bold wrap-break-word lg:text-[28px]">
              {order.productName}
            </h1>
            <OrdersStatusBadge status={order.status} />
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            disabled={orderDelete.isPending}
            onClick={handleDelete}
            className={`${BUTTON_CLASS_NAME} flex-1 border border-line bg-surface text-danger lg:flex-none`}
          >
            삭제
          </button>
          <Link
            href={toOrderEditPath(order.id)}
            className={`${BUTTON_CLASS_NAME} flex-1 bg-brand text-center text-on-brand lg:flex-none`}
          >
            주문 수정
          </Link>
        </div>
      </div>
      {orderDelete.isError && (
        <OrderError error={orderDelete.error} fallbackMessage={DELETE_ERROR_MESSAGE} />
      )}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-6">
          <section className={CARD_CLASS_NAME}>
            <h2 className={CARD_TITLE_CLASS_NAME}>진행 상태</h2>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUS_LIST.map((item) => (
                <button
                  key={item.status}
                  type="button"
                  aria-pressed={item.status === order.status}
                  disabled={statusUpdate.isPending}
                  onClick={() => statusUpdate.mutate(item.status)}
                  className={`${STATUS_BUTTON_CLASS_NAME} ${
                    item.status === order.status
                      ? 'border-content-primary bg-content-primary text-on-brand'
                      : 'border-line bg-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-content-tertiary">
              순서와 상관없이 지금 상태를 직접 골라요.
            </p>
            {statusUpdate.isError && (
              <OrderError error={statusUpdate.error} fallbackMessage={STATUS_ERROR_MESSAGE} />
            )}
          </section>
          <section className={CARD_CLASS_NAME}>
            <h2 className={CARD_TITLE_CLASS_NAME}>통관 진행</h2>
            <p className="text-sm">
              {order.customsStatus ?? '아직 자동으로 확인한 통관 상태가 없어요.'}
            </p>
            <p className="text-[13px] leading-normal text-content-tertiary">
              {order.customsCheckedAt &&
                `${formatDateTime(order.customsCheckedAt)}에 관세청에서 확인했어요. `}
              국제 운송장번호가 있는 주문은 통관 상태를 주기적으로 확인해요.
            </p>
            <Link href={FEATURES.customs.path} className="text-sm font-bold text-brand">
              {FEATURES.customs.title}에서 단계별로 보기
            </Link>
          </section>
          <section className={CARD_CLASS_NAME}>
            <h2 className={CARD_TITLE_CLASS_NAME}>메모</h2>
            <p className="rounded-[10px] bg-subtle p-3.5 text-sm wrap-break-word whitespace-pre-wrap text-content-secondary">
              {order.memo ?? '적어 둔 메모가 없어요.'}
            </p>
          </section>
        </div>
        <div className="flex flex-col gap-4 lg:w-[360px] lg:shrink-0 lg:gap-6">
          <InfoCard title="주문 정보">
            <InfoRow label="구매처" value={order.purchaseSource} />
            <InfoRow label="해외 판매자" value={order.overseasSellerName} />
            <InfoRow
              label="구매일"
              value={order.purchaseDate ? formatDate(order.purchaseDate) : null}
            />
            <InfoRow label="일본 내 송장번호" value={order.localTrackingNumber} />
            <InfoRow label="국제 운송장번호" value={order.internationalTrackingNumber} />
            <InfoRow
              label="등록"
              value={order.createdAt ? formatDateTime(order.createdAt) : null}
            />
            <InfoRow
              label="마지막 수정"
              value={order.updatedAt ? formatDateTime(order.updatedAt) : null}
            />
          </InfoCard>
          <InfoCard title="고객 정보" note="개인통관고유부호는 암호화해 저장하고 일부만 보여 줘요">
            <InfoRow label="수취인" value={order.recipientName} />
            <InfoRow label="통관부호" value={order.maskedPersonalCustomsCode} />
          </InfoCard>
          <InfoCard title="금액">
            <InfoRow label="물품 가격" value={formatJPY(order.itemPriceJPY)} />
            <InfoRow label="현지 배송비" value={formatJPY(order.localShippingFeeJPY)} />
          </InfoCard>
        </div>
      </div>
    </>
  );
}

type InfoCardProps = {
  title: string;
  note?: string;
  children: ReactNode;
};

function InfoCard({ title, note, children }: InfoCardProps) {
  return (
    <section className={CARD_CLASS_NAME}>
      <h2 className={CARD_TITLE_CLASS_NAME}>{title}</h2>
      <dl className="flex flex-col gap-3 text-sm">{children}</dl>
      {note && (
        <p className="rounded-lg bg-subtle px-2.5 py-2 text-xs text-content-tertiary">{note}</p>
      )}
    </section>
  );
}

type InfoRowProps = {
  label: string;
  value: string | null;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-content-secondary">{label}</dt>
      <dd className="min-w-0 text-right font-medium wrap-break-word">{value ?? EMPTY_VALUE}</dd>
    </div>
  );
}

type OrderErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function OrderError({ error, fallbackMessage }: OrderErrorProps) {
  const { message, isLoginRequired } = toOrderErrorModel(error, fallbackMessage);

  return (
    <div className="flex flex-col gap-2">
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
          로그인하러 가기
        </Link>
      )}
    </div>
  );
}
