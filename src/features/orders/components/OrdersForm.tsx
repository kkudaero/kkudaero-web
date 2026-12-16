'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { FormEvent, ReactNode } from 'react';

import { FEATURES } from '@/shared/lib/features';
import { LOGIN_PATH, ORDERS_PATH, toOrderPath } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useOrdersDetail } from '../hooks/useOrdersDetail';
import { useOrdersSave } from '../hooks/useOrdersSave';
import {
  MEMO_MAX_LENGTH,
  OVERSEAS_SELLER_NAME_MAX_LENGTH,
  PERSONAL_CUSTOMS_CODE_PATTERN,
  PRICE_MAX,
  PRODUCT_NAME_MAX_LENGTH,
  PURCHASE_SOURCE_MAX_LENGTH,
  RECIPIENT_NAME_MAX_LENGTH,
  toOrderErrorModel,
  TRACKING_NUMBER_MAX_LENGTH,
} from '../model/ordersModel';
import type { OrderFormModel } from '../model/ordersModel';

const JPY_UNIT = '¥';
const LOAD_ERROR_MESSAGE = '주문을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.';
const SAVE_ERROR_MESSAGE = '주문을 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.';

const CARD_CLASS_NAME =
  'border-line bg-surface flex flex-col gap-4 rounded-[14px] border p-[18px] lg:gap-5 lg:rounded-2xl lg:p-6';
const SECTION_TITLE_CLASS_NAME = 'border-line border-b pb-2.5 text-base font-bold';
const ROW_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row';
const LABEL_CLASS_NAME =
  'text-content-secondary flex min-w-0 flex-1 flex-col gap-1.5 text-[13px] font-medium';
const CONTROL_CLASS_NAME =
  'border-line bg-surface text-content-primary placeholder:text-content-tertiary placeholder:font-normal rounded-[10px] border px-3.5 py-[11px] text-[15px] focus-within:border-brand focus:border-brand focus:outline-none';
const BUTTON_CLASS_NAME = 'rounded-[10px] px-4 py-[13px] text-center text-sm font-bold';

type OrdersFormProps = {
  orderID: number | null;
};

export function OrdersForm({ orderID }: OrdersFormProps) {
  if (orderID === null) {
    return <OrderForm orderID={null} form={null} />;
  }

  return <OrderEditForm orderID={orderID} />;
}

type OrderEditFormProps = {
  orderID: number;
};

function OrderEditForm({ orderID }: OrderEditFormProps) {
  const { data, error, isPending, isError } = useOrdersDetail(orderID);

  if (isPending) {
    return <div aria-busy className={`${CARD_CLASS_NAME} h-64 animate-pulse`} />;
  }

  if (isError) {
    return <OrderFormError error={error} fallbackMessage={LOAD_ERROR_MESSAGE} />;
  }

  return <OrderForm orderID={orderID} form={data.form} />;
}

type OrderFormProps = {
  orderID: number | null;
  form: OrderFormModel | null;
};

function OrderForm({ orderID, form }: OrderFormProps) {
  const router = useRouter();
  const { mutate, error, isPending, isError } = useOrdersSave(orderID);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate(readForm(new FormData(event.currentTarget)), {
      onSuccess: (order) => router.push(toOrderPath(order.id)),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6"
    >
      <div className={`${CARD_CLASS_NAME} min-w-0 lg:flex-1`}>
        <h2 className={SECTION_TITLE_CLASS_NAME}>구매 정보</h2>
        <div className={ROW_CLASS_NAME}>
          <TextField
            label="상품명"
            name="productName"
            defaultValue={form?.productName}
            maxLength={PRODUCT_NAME_MAX_LENGTH}
            isRequired
          />
          <TextField
            label="구매처"
            name="purchaseSource"
            defaultValue={form?.purchaseSource}
            maxLength={PURCHASE_SOURCE_MAX_LENGTH}
            placeholder="예: 라쿠텐"
            isRequired
          />
        </div>
        <div className={ROW_CLASS_NAME}>
          <Field label="구매일(결제일)" isRequired>
            <input
              type="date"
              name="purchaseDate"
              defaultValue={form?.purchaseDate}
              required
              className={CONTROL_CLASS_NAME}
            />
          </Field>
          <TextField
            label="해외 판매자"
            name="overseasSellerName"
            defaultValue={form?.overseasSellerName}
            maxLength={OVERSEAS_SELLER_NAME_MAX_LENGTH}
            placeholder="구매처 안의 판매자 이름이나 ID"
            hint="합산과세 주의 알림이 같은 판매자의 주문을 찾는 데 써요"
          />
        </div>
        <div className={ROW_CLASS_NAME}>
          <PriceField label="물품 가격" name="itemPriceJpy" defaultValue={form?.itemPriceJpy} />
          <PriceField
            label="현지 배송비"
            name="localShippingFeeJpy"
            defaultValue={form?.localShippingFeeJpy ?? 0}
          />
        </div>
        <h2 className={SECTION_TITLE_CLASS_NAME}>배송 · 통관</h2>
        <div className={ROW_CLASS_NAME}>
          <TextField
            label="일본 내 송장번호"
            name="localTrackingNumber"
            defaultValue={form?.localTrackingNumber}
            maxLength={TRACKING_NUMBER_MAX_LENGTH}
          />
          <TextField
            label="국제 운송장번호"
            name="internationalTrackingNumber"
            defaultValue={form?.internationalTrackingNumber}
            maxLength={TRACKING_NUMBER_MAX_LENGTH}
            placeholder="배대지 출고 후 입력"
            hint="입력하면 통관 진행 상태를 조회할 수 있어요"
          />
        </div>
        <div className={ROW_CLASS_NAME}>
          <TextField
            label="수취인 이름"
            name="recipientName"
            defaultValue={form?.recipientName}
            maxLength={RECIPIENT_NAME_MAX_LENGTH}
          />
          <TextField
            label="개인통관고유부호"
            name="personalCustomsCode"
            defaultValue={form?.personalCustomsCode}
            pattern={PERSONAL_CUSTOMS_CODE_PATTERN}
            placeholder="P와 숫자 12자리"
            hint="수취인 이름과 개인통관고유부호는 암호화해 저장해요"
          />
        </div>
        <h2 className={SECTION_TITLE_CLASS_NAME}>메모</h2>
        <textarea
          name="memo"
          aria-label="메모"
          defaultValue={form?.memo ?? ''}
          maxLength={MEMO_MAX_LENGTH}
          rows={3}
          className={`${CONTROL_CLASS_NAME} resize-y`}
        />
      </div>
      <div className="flex flex-col gap-2 lg:w-[360px] lg:shrink-0">
        {isError && <OrderFormError error={error} fallbackMessage={SAVE_ERROR_MESSAGE} />}
        <button
          type="submit"
          disabled={isPending}
          className={`${BUTTON_CLASS_NAME} bg-brand text-on-brand disabled:opacity-50`}
        >
          주문 저장
        </button>
        <Link
          href={orderID === null ? ORDERS_PATH : toOrderPath(orderID)}
          className={`${BUTTON_CLASS_NAME} border border-line bg-surface`}
        >
          취소
        </Link>
        <p className="pt-2 text-xs leading-normal text-content-tertiary">
          예상 관부가세와 마진은 {FEATURES.calculator.title}에서 확인할 수 있어요. 통관 신고는
          대신하지 않아요.
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  isRequired?: boolean;
  hint?: string;
  children: ReactNode;
};

function Field({ label, isRequired = false, hint, children }: FieldProps) {
  return (
    <label className={LABEL_CLASS_NAME}>
      <span className="flex gap-1">
        {label}
        {isRequired && (
          <span aria-hidden className="font-bold text-brand">
            *
          </span>
        )}
      </span>
      {children}
      {hint && <span className="text-xs font-normal text-content-tertiary">{hint}</span>}
    </label>
  );
}

type TextFieldProps = Omit<FieldProps, 'children'> & {
  name: keyof OrderFormModel;
  defaultValue?: string | null;
  maxLength?: number;
  pattern?: string;
  placeholder?: string;
};

function TextField({
  label,
  name,
  defaultValue,
  maxLength,
  pattern,
  placeholder,
  isRequired = false,
  hint,
}: TextFieldProps) {
  return (
    <Field label={label} isRequired={isRequired} hint={hint}>
      <input
        type="text"
        name={name}
        defaultValue={defaultValue ?? ''}
        maxLength={maxLength}
        pattern={pattern}
        placeholder={placeholder}
        required={isRequired}
        className={CONTROL_CLASS_NAME}
      />
    </Field>
  );
}

type PriceFieldProps = {
  label: string;
  name: keyof OrderFormModel;
  defaultValue?: number;
};

function PriceField({ label, name, defaultValue }: PriceFieldProps) {
  return (
    <Field label={label} isRequired>
      <span className={`${CONTROL_CLASS_NAME} flex items-center gap-1`}>
        <span>{JPY_UNIT}</span>
        <input
          type="number"
          name={name}
          defaultValue={defaultValue}
          min={0}
          max={PRICE_MAX}
          step={1}
          inputMode="numeric"
          required
          className="w-full min-w-0 [appearance:textfield] bg-transparent focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </span>
    </Field>
  );
}

type OrderFormErrorProps = {
  error: unknown;
  fallbackMessage: string;
};

function OrderFormError({ error, fallbackMessage }: OrderFormErrorProps) {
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

function readForm(formData: FormData): OrderFormModel {
  return {
    productName: readText(formData, 'productName') ?? '',
    purchaseSource: readText(formData, 'purchaseSource') ?? '',
    overseasSellerName: readText(formData, 'overseasSellerName'),
    purchaseDate: readText(formData, 'purchaseDate') ?? '',
    itemPriceJpy: Number(formData.get('itemPriceJpy')),
    localShippingFeeJpy: Number(formData.get('localShippingFeeJpy')),
    recipientName: readText(formData, 'recipientName'),
    personalCustomsCode: readText(formData, 'personalCustomsCode'),
    localTrackingNumber: readText(formData, 'localTrackingNumber'),
    internationalTrackingNumber: readText(formData, 'internationalTrackingNumber'),
    memo: readText(formData, 'memo'),
  };
}

function readText(formData: FormData, name: keyof OrderFormModel) {
  const value = formData.get(name);

  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
}
