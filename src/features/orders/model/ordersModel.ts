import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type OrderListResponse = components['schemas']['OrderListResponse'];
type OrderSummaryResponse = components['schemas']['OrderSummaryResponse'];
type OrderResponse = components['schemas']['OrderResponse'];
type OrderRequest = components['schemas']['OrderRequest'];

const INVALID_REQUEST_CODE = 'INVALID_REQUEST';
const ORDER_NOT_FOUND_CODE = 'ORDER_NOT_FOUND';
const DEFAULT_STATUS: OrderStatusModel = 'RECEIVED';
const CUSTOMS_CODE_VISIBLE_START = 5;
const CUSTOMS_CODE_VISIBLE_END = 3;
const CUSTOMS_CODE_MASK = '****';

export const PERSONAL_CUSTOMS_CODE_PATTERN = 'P[0-9]{12}';
export const PRODUCT_NAME_MAX_LENGTH = 200;
export const PURCHASE_SOURCE_MAX_LENGTH = 100;
export const OVERSEAS_SELLER_NAME_MAX_LENGTH = 100;
export const RECIPIENT_NAME_MAX_LENGTH = 50;
export const TRACKING_NUMBER_MAX_LENGTH = 100;
export const MEMO_MAX_LENGTH = 1000;
export const PRICE_MAX = 999_999_999_999;

export type OrderStatusModel = components['schemas']['OrderStatusRequest']['status'];
export type OrderStatusToneModel = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type OrderFormModel = Required<OrderRequest>;

export const ORDER_STATUSES: Record<
  OrderStatusModel,
  { label: string; tone: OrderStatusToneModel }
> = {
  RECEIVED: { label: '주문 접수', tone: 'warning' },
  PURCHASED: { label: '일본 구매 완료', tone: 'success' },
  WAREHOUSE_ARRIVED: { label: '배대지 입고', tone: 'success' },
  IN_INTERNATIONAL_TRANSIT: { label: '국제 배송 중', tone: 'info' },
  IN_CUSTOMS: { label: '통관 중', tone: 'info' },
  CUSTOMS_HELD: { label: '통관 보류', tone: 'danger' },
  IN_DOMESTIC_TRANSIT: { label: '국내 배송 중', tone: 'info' },
  DELIVERED: { label: '배송 완료', tone: 'success' },
  CANCELED: { label: '취소', tone: 'neutral' },
};

export const ORDER_STATUS_LIST = Object.entries(ORDER_STATUSES).flatMap(([status, value]) =>
  isOrderStatus(status) ? [{ status, ...value }] : [],
);

export type OrderSummaryModel = {
  id: number;
  productName: string;
  purchaseSource: string;
  purchaseDate: Date | null;
  itemPriceJPY: number;
  recipientName: string | null;
  internationalTrackingNumber: string | null;
  status: OrderStatusModel;
  customsStatus: string | null;
  updatedAt: Date | null;
};

export type OrderListModel = {
  orders: OrderSummaryModel[];
  page: number;
  hasNext: boolean;
};

export type OrderModel = OrderSummaryModel & {
  overseasSellerName: string | null;
  localShippingFeeJPY: number;
  maskedPersonalCustomsCode: string | null;
  localTrackingNumber: string | null;
  memo: string | null;
  customsCheckedAt: Date | null;
  createdAt: Date | null;
  form: OrderFormModel;
};

export type OrderErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function isOrderStatus(value: string): value is OrderStatusModel {
  return value in ORDER_STATUSES;
}

export function toOrderListModel(response: OrderListResponse | undefined): OrderListModel {
  return {
    orders: (response?.orders ?? []).flatMap(toOrderSummaryModels),
    page: response?.page ?? 0,
    hasNext: response?.hasNext === true,
  };
}

export function toOrderModel(response: OrderResponse | undefined): OrderModel {
  const [summary] = response ? toOrderSummaryModels(response) : [];

  if (!response || !summary) {
    throw new Error('주문 응답에 데이터가 없습니다.');
  }

  const localShippingFeeJPY = response.localShippingFeeJpy ?? 0;

  return {
    ...summary,
    overseasSellerName: response.overseasSellerName ?? null,
    localShippingFeeJPY,
    maskedPersonalCustomsCode: response.personalCustomsCode
      ? maskPersonalCustomsCode(response.personalCustomsCode)
      : null,
    localTrackingNumber: response.localTrackingNumber ?? null,
    memo: response.memo ?? null,
    customsCheckedAt: toDate(response.customsCheckedAt),
    createdAt: toDate(response.createdAt),
    form: {
      productName: summary.productName,
      purchaseSource: summary.purchaseSource,
      overseasSellerName: response.overseasSellerName ?? null,
      purchaseDate: response.purchaseDate ?? '',
      itemPriceJpy: summary.itemPriceJPY,
      localShippingFeeJpy: localShippingFeeJPY,
      recipientName: response.recipientName ?? null,
      personalCustomsCode: response.personalCustomsCode ?? null,
      localTrackingNumber: response.localTrackingNumber ?? null,
      internationalTrackingNumber: response.internationalTrackingNumber ?? null,
      memo: response.memo ?? null,
    },
  };
}

export function toOrderErrorModel(error: unknown, fallbackMessage: string): OrderErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 주문을 볼 수 있어요.', isLoginRequired: true };
  }

  if (error instanceof ApiError && error.code === ORDER_NOT_FOUND_CODE) {
    return {
      message: '주문을 찾지 못했어요. 이미 삭제한 주문일 수 있어요.',
      isLoginRequired: false,
    };
  }

  if (error instanceof ApiError && error.code === INVALID_REQUEST_CODE) {
    return { message: '입력한 내용을 다시 확인해 주세요.', isLoginRequired: false };
  }

  return { message: fallbackMessage, isLoginRequired: false };
}

function toOrderSummaryModels(response: OrderSummaryResponse | OrderResponse): OrderSummaryModel[] {
  if (response.id === undefined) {
    return [];
  }

  return [
    {
      id: response.id,
      productName: response.productName ?? '',
      purchaseSource: response.purchaseSource ?? '',
      purchaseDate: toDate(response.purchaseDate),
      itemPriceJPY: response.itemPriceJpy ?? 0,
      recipientName: response.recipientName ?? null,
      internationalTrackingNumber: response.internationalTrackingNumber ?? null,
      status: response.status ?? DEFAULT_STATUS,
      customsStatus: response.customsStatus ?? null,
      updatedAt: toDate(response.updatedAt),
    },
  ];
}

function maskPersonalCustomsCode(personalCustomsCode: string) {
  return `${personalCustomsCode.slice(0, CUSTOMS_CODE_VISIBLE_START)}${CUSTOMS_CODE_MASK}${personalCustomsCode.slice(-CUSTOMS_CODE_VISIBLE_END)}`;
}

function toDate(value: string | null | undefined) {
  return value ? new Date(value) : null;
}
