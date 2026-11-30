import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type OrderListResponse = components['schemas']['OrderListResponse'];
type OrderSummaryResponse = components['schemas']['OrderSummaryResponse'];
type CustomsStatusResponse = components['schemas']['CustomsStatusResponse'];
type CustomsEventResponse = components['schemas']['CustomsEventResponse'];

const CUSTOMS_ERROR_MESSAGES: Record<string, string> = {
  ORDER_NOT_FOUND: '주문을 찾지 못했어요. 주문 목록을 다시 확인해 주세요.',
  TRACKING_NUMBER_MISSING: '이 주문에는 국제 운송장번호가 없어요. 운송장번호를 먼저 입력해 주세요.',
  CUSTOMS_STATUS_NOT_FOUND:
    '관세청에 아직 통관 진행 정보가 없어요. 화물이 입항한 뒤에 다시 조회해 주세요.',
  CUSTOMS_STATUS_UNAVAILABLE:
    '관세청에서 통관 진행 정보를 가져오지 못했어요. 잠시 뒤 다시 조회해 주세요.',
};

export type CustomsOrderModel = {
  id: number;
  productName: string;
  purchaseSource: string;
  recipientName: string | null;
  maskedPersonalCustomsCode: string | null;
  internationalTrackingNumber: string;
};

export type CustomsOrderListModel = {
  orders: CustomsOrderModel[];
  hasOrderWithoutTrackingNumber: boolean;
  hasMoreOrders: boolean;
};

export type CustomsEventModel = {
  type: string;
  processedAt: Date | null;
  location: string;
  detail: string;
};

export type CustomsStatusModel = {
  statusLabel: string;
  clearanceStatus: string;
  progressStatus: string;
  cargoManagementNumber: string;
  processedAt: Date | null;
  events: CustomsEventModel[];
  fetchedAt: Date | null;
};

export type CustomsErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function toCustomsOrderListModel(
  response: OrderListResponse | undefined,
): CustomsOrderListModel {
  const responses = response?.orders ?? [];
  const orders = responses.flatMap(toCustomsOrderModels);

  return {
    orders,
    hasOrderWithoutTrackingNumber: orders.length < responses.length,
    hasMoreOrders: response?.hasNext === true,
  };
}

export function toCustomsStatusModel(
  response: CustomsStatusResponse | undefined,
): CustomsStatusModel {
  if (!response) {
    throw new Error('통관 진행 조회 응답에 데이터가 없습니다.');
  }

  const clearanceStatus = response.clearanceStatus ?? '';
  const progressStatus = response.progressStatus ?? '';

  return {
    statusLabel: progressStatus || clearanceStatus,
    clearanceStatus,
    progressStatus,
    cargoManagementNumber: response.cargoManagementNumber ?? '',
    processedAt: toDate(response.processedAt),
    events: (response.events ?? []).map(toCustomsEventModel),
    fetchedAt: toDate(response.fetchedAt),
  };
}

export function toCustomsErrorModel(error: unknown, fallbackMessage: string): CustomsErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 조회할 수 있어요.', isLoginRequired: true };
  }

  const message =
    error instanceof ApiError && error.code ? CUSTOMS_ERROR_MESSAGES[error.code] : null;

  return { message: message ?? fallbackMessage, isLoginRequired: false };
}

function toCustomsOrderModels(response: OrderSummaryResponse): CustomsOrderModel[] {
  if (response.id === undefined || !response.internationalTrackingNumber) {
    return [];
  }

  return [
    {
      id: response.id,
      productName: response.productName ?? '',
      purchaseSource: response.purchaseSource ?? '',
      recipientName: response.recipientName ?? null,
      maskedPersonalCustomsCode: response.maskedPersonalCustomsCode ?? null,
      internationalTrackingNumber: response.internationalTrackingNumber,
    },
  ];
}

function toCustomsEventModel(response: CustomsEventResponse): CustomsEventModel {
  return {
    type: response.type ?? '',
    processedAt: toDate(response.processedAt),
    location: response.location ?? '',
    detail: response.detail ?? '',
  };
}

function toDate(value: string | null | undefined) {
  return value ? new Date(value) : null;
}
