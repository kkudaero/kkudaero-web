import type { components } from '@/shared/api/schema';

type SellerResponse = components['schemas']['SellerResponse'];
type LoginProvider = NonNullable<SellerResponse['loginProvider']>;
type OrderListResponse = components['schemas']['OrderListResponse'];
type OrderStatus = NonNullable<components['schemas']['OrderSummaryResponse']['status']>;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;
export const PASSWORD_PATTERN = '[\\x21-\\x7E]*';
export const CURRENT_PASSWORD_FIELD_NAME = 'currentPassword';
export const NEW_PASSWORD_FIELD_NAME = 'newPassword';
export const PASSWORD_HINT = `공백 없이 영문, 숫자, 특수문자 ${PASSWORD_MIN_LENGTH}~${PASSWORD_MAX_LENGTH}자`;

export const SELLER_NAME_MAX_LENGTH = 50;
export const BUSINESS_NAME_MAX_LENGTH = 100;
export const MAIL_ORDER_SALES_NUMBER_MAX_LENGTH = 50;
export const ECOMMERCE_BUSINESS_CODE_MAX_LENGTH = 50;
export const BUSINESS_REGISTRATION_NUMBER_PATTERN = '\\d{3}-?\\d{2}-?\\d{5}';
export const BUSINESS_REGISTRATION_NUMBER_HINT = '숫자 10자리 (하이픈은 있어도 돼요)';

const MASK = '****';
const EMAIL_VISIBLE_LENGTH = 4;
const BUSINESS_REGISTRATION_NUMBER_PARTS = /^(\d{3})(\d{2})(\d{5})$/;
const PASSWORD_LOGIN_PROVIDER: LoginProvider = 'EMAIL';
const LOGIN_PROVIDER_LABELS: Record<LoginProvider, string> = {
  EMAIL: '이메일',
  KAKAO: '카카오',
};
const NO_EMAIL_LABEL = '이메일 없음';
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
  accountLabel: string;
};

export type SellerProfileModel = {
  name: string;
  initial: string;
  maskedEmail: string;
  loginProviderLabel: string;
};

export type SellerBusinessFieldsModel = {
  businessName: string;
  businessRegistrationNumber: string;
  mailOrderSalesNumber: string;
  ecommerceBusinessCode: string;
};

export type SellerBusinessModel = {
  fields: SellerBusinessFieldsModel;
  maskedBusinessRegistrationNumber: string;
  maskedMailOrderSalesNumber: string;
};

export type SellerAccountModel = {
  profile: SellerProfileModel;
  business: SellerBusinessModel;
  hasPassword: boolean;
};

export type SellerEditResultModel = {
  errorMessage: string | null;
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
  if (!response?.loginProvider) {
    throw new Error('셀러 응답에 로그인 수단이 없습니다.');
  }

  return {
    accountLabel: response.email ?? `${LOGIN_PROVIDER_LABELS[response.loginProvider]} 계정`,
  };
}

export function toSellerAccountModel(response: SellerResponse | undefined): SellerAccountModel {
  if (!response?.loginProvider || !response.business) {
    throw new Error('셀러 응답에 로그인 수단이나 사업자 정보가 없습니다.');
  }

  const { email, loginProvider, business } = response;
  const name = response.name ?? '';
  const loginProviderLabel = LOGIN_PROVIDER_LABELS[loginProvider];
  const registrationNumber = business.businessRegistrationNumber ?? '';
  const mailOrderSalesNumber = business.mailOrderSalesNumber ?? '';

  return {
    profile: {
      name,
      initial: Array.from(name || email || loginProviderLabel)[0] ?? '',
      maskedEmail: email ? maskEmail(email) : NO_EMAIL_LABEL,
      loginProviderLabel,
    },
    business: {
      fields: {
        businessName: business.businessName ?? '',
        businessRegistrationNumber: registrationNumber.replace(
          BUSINESS_REGISTRATION_NUMBER_PARTS,
          '$1-$2-$3',
        ),
        mailOrderSalesNumber,
        ecommerceBusinessCode: business.ecommerceBusinessCode ?? '',
      },
      maskedBusinessRegistrationNumber: registrationNumber.replace(
        BUSINESS_REGISTRATION_NUMBER_PARTS,
        '$1-$2-*****',
      ),
      maskedMailOrderSalesNumber: mailOrderSalesNumber && maskEnd(mailOrderSalesNumber),
    },
    hasPassword: loginProvider === PASSWORD_LOGIN_PROVIDER,
  };
}

export function toFailedSellerEditResultModel(errorCode: string | null): SellerEditResultModel {
  return { errorMessage: toErrorMessage(errorCode) };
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

function maskEmail(email: string) {
  const domainIndex = email.lastIndexOf('@');
  const visibleLength = Math.min(EMAIL_VISIBLE_LENGTH, Math.floor(domainIndex / 2));

  return `${email.slice(0, visibleLength)}${MASK}${email.slice(domainIndex)}`;
}

function maskEnd(value: string) {
  return `${value.slice(0, -MASK.length)}${MASK}`;
}

function toErrorMessage(errorCode: string | null) {
  return (errorCode && ERROR_MESSAGES[errorCode]) || DEFAULT_ERROR_MESSAGE;
}
