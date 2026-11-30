import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type DutyEstimateRequest = components['schemas']['DutyEstimateRequest'];
type DutyEstimateResponse = components['schemas']['DutyEstimateResponse'];

const PERCENT_SCALE = 100;
const JPY_RATE_DISPLAY_UNIT = 100;
const INVALID_REQUEST_CODE = 'INVALID_REQUEST';
const EXCHANGE_RATE_UNAVAILABLE_CODE = 'EXCHANGE_RATE_UNAVAILABLE';

export type DutyEstimateFormModel = DutyEstimateRequest;

export type DutyEstimateModel = {
  isListClearance: boolean;
  isCombinedTaxationRisk: boolean;
  itemPriceUSD: number;
  listClearanceLimitUSD: number;
  limitUsagePercent: number;
  taxableAmountKRW: number;
  estimatedDutyKRW: number;
  estimatedVatKRW: number;
  estimatedTaxKRW: number;
  purchaseCostKRW: number;
  salesFeeKRW: number;
  estimatedMarginKRW: number;
  estimatedMarginRatePercent: number;
  krwPerHundredJPY: number;
  usdToKRWRate: number;
  isCustomsExchangeRate: boolean;
  exchangeRateFetchedAt: Date | null;
  sellingPriceKRW: number;
  internationalShippingFeeKRW: number;
  salesFeeRatePercent: number;
  isTaxPaidBySeller: boolean;
};

export type DutyEstimateErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function toDutyEstimateModel(
  response: DutyEstimateResponse | undefined,
  form: DutyEstimateFormModel,
): DutyEstimateModel {
  if (!response) {
    throw new Error('관부가세 계산 응답에 데이터가 없습니다.');
  }

  const itemPriceUSD = requireNumber(response.itemPriceUsd);
  const listClearanceLimitUSD = requireNumber(response.listClearanceLimitUsd);

  return {
    isListClearance: response.isListClearance === true,
    isCombinedTaxationRisk: response.isCombinedTaxationRisk === true,
    itemPriceUSD,
    listClearanceLimitUSD,
    limitUsagePercent: Math.min(
      (itemPriceUSD / listClearanceLimitUSD) * PERCENT_SCALE,
      PERCENT_SCALE,
    ),
    taxableAmountKRW: requireNumber(response.taxableAmountKrw),
    estimatedDutyKRW: requireNumber(response.estimatedDutyKrw),
    estimatedVatKRW: requireNumber(response.estimatedVatKrw),
    estimatedTaxKRW: requireNumber(response.estimatedTaxKrw),
    purchaseCostKRW: requireNumber(response.purchaseCostKrw),
    salesFeeKRW: requireNumber(response.salesFeeKrw),
    estimatedMarginKRW: requireNumber(response.estimatedMarginKrw),
    estimatedMarginRatePercent: requireNumber(response.estimatedMarginRatePercent),
    krwPerHundredJPY: requireNumber(response.jpyToKrwRate) * JPY_RATE_DISPLAY_UNIT,
    usdToKRWRate: requireNumber(response.usdToKrwRate),
    isCustomsExchangeRate: response.exchangeRateSource === 'CUSTOMS',
    exchangeRateFetchedAt: response.exchangeRateFetchedAt
      ? new Date(response.exchangeRateFetchedAt)
      : null,
    sellingPriceKRW: form.sellingPriceKrw,
    internationalShippingFeeKRW: form.internationalShippingFeeKrw,
    salesFeeRatePercent: form.salesFeeRatePercent,
    isTaxPaidBySeller: form.isTaxPaidBySeller,
  };
}

export function toDutyEstimateErrorModel(error: unknown): DutyEstimateErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 계산할 수 있어요.', isLoginRequired: true };
  }

  if (error instanceof ApiError && error.code === INVALID_REQUEST_CODE) {
    return { message: '입력한 금액과 비율을 다시 확인해 주세요.', isLoginRequired: false };
  }

  if (error instanceof ApiError && error.code === EXCHANGE_RATE_UNAVAILABLE_CODE) {
    return {
      message: '관세청 과세환율을 불러오지 못했어요. 환율을 직접 입력해서 계산해 주세요.',
      isLoginRequired: false,
    };
  }

  return {
    message: '예상 관부가세를 계산하지 못했어요. 잠시 후 다시 시도해 주세요.',
    isLoginRequired: false,
  };
}

function requireNumber(value: number | undefined) {
  if (value === undefined) {
    throw new Error('관부가세 계산 응답에 필요한 값이 없습니다.');
  }

  return value;
}
