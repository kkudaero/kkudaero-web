import type { components } from '@/shared/api/schema';

type SellerResponse = components['schemas']['SellerResponse'];
type OrderListResponse = components['schemas']['OrderListResponse'];
type OrderStatus = NonNullable<components['schemas']['OrderSummaryResponse']['status']>;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;
export const PASSWORD_PATTERN = '[\\x21-\\x7E]*';
export const CURRENT_PASSWORD_FIELD_NAME = 'currentPassword';
export const NEW_PASSWORD_FIELD_NAME = 'newPassword';
export const PASSWORD_HINT = `공백 없이 영문, 숫자, 특수문자 ${PASSWORD_MIN_LENGTH}~${PASSWORD_MAX_LENGTH}자`;

const IN_CUSTOMS_STATUS: OrderStatus = 'IN_CUSTOMS';
const CUSTOMS_HELD_STATUS: OrderStatus = 'CUSTOMS_HELD';
const DEFAULT_ERROR_MESSAGE = '요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.';
const ERROR_MESSAGES: Record<string, string> = {
  SELLER_EMAIL_DUPLICATED: '이미 가입한 이메일이에요.',
  SELLER_LOGIN_FAILED: '이메일 또는 비밀번호가 올바르지 않아요.',
  SELLER_PASSWORD_MISMATCH: '현재 비밀번호가 올바르지 않아요.',
  SELLER_PASSWORD_UNCHANGED: '새 비밀번호가 현재 비밀번호와 같아요.',
  SELLER_LOGIN_LOCKED: '로그인에 여러 번 실패했어요. 잠시 뒤 다시 시도해 주세요.',
  INVALID_REQUEST: '입력한 내용을 다시 확인해 주세요.',
};

export type SellerModel = {
  email: string;
};

export type SellerFormStateModel = {
  email: string;
  errorMessage: string | null;
};

export const INITIAL_SELLER_FORM_STATE: SellerFormStateModel = {
  email: '',
  errorMessage: null,
};

export type SellerPasswordFormStateModel = {
  isChanged: boolean;
  errorMessage: string | null;
};

export const INITIAL_SELLER_PASSWORD_FORM_STATE: SellerPasswordFormStateModel = {
  isChanged: false,
  errorMessage: null,
};

export type SellerWithdrawalFormStateModel = {
  errorMessage: string | null;
};

export const INITIAL_SELLER_WITHDRAWAL_FORM_STATE: SellerWithdrawalFormStateModel = {
  errorMessage: null,
};

export type SellerWithdrawalNoticeModel = {
  inCustomsCount: number;
  customsHeldCount: number;
  hasMoreOrders: boolean;
};

export function toSellerModel(response: SellerResponse | undefined): SellerModel {
  if (!response?.email) {
    throw new Error('셀러 응답에 이메일이 없습니다.');
  }

  return { email: response.email };
}

export function toSellerFormStateModel(
  email: string,
  errorCode: string | null,
): SellerFormStateModel {
  return { email, errorMessage: toErrorMessage(errorCode) };
}

export function toSellerPasswordFormStateModel(
  errorCode: string | null,
): SellerPasswordFormStateModel {
  return { isChanged: false, errorMessage: toErrorMessage(errorCode) };
}

export function toChangedSellerPasswordFormStateModel(): SellerPasswordFormStateModel {
  return { isChanged: true, errorMessage: null };
}

export function toSellerWithdrawalFormStateModel(
  errorCode: string | null,
): SellerWithdrawalFormStateModel {
  return { errorMessage: toErrorMessage(errorCode) };
}

export function toSellerWithdrawalNoticeModel(
  response: OrderListResponse | undefined,
): SellerWithdrawalNoticeModel {
  const statuses = (response?.orders ?? []).flatMap((order) => order.status ?? []);

  return {
    inCustomsCount: statuses.filter((status) => status === IN_CUSTOMS_STATUS).length,
    customsHeldCount: statuses.filter((status) => status === CUSTOMS_HELD_STATUS).length,
    hasMoreOrders: response?.hasNext === true,
  };
}

function toErrorMessage(errorCode: string | null) {
  return (errorCode && ERROR_MESSAGES[errorCode]) || DEFAULT_ERROR_MESSAGE;
}
