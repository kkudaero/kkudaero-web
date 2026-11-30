'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

import { formatDateTime } from '@/shared/lib/formatDateTime';
import { formatKRW, formatPercent, formatUSD } from '@/shared/lib/formatNumber';
import { LOGIN_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useCalculatorDutyEstimate } from '../hooks/useCalculatorDutyEstimate';
import { toDutyEstimateErrorModel } from '../model/calculatorModel';
import type { DutyEstimateFormModel, DutyEstimateModel } from '../model/calculatorModel';

const FORM_ID = 'calculator-duty-estimate-form';
const JPY_UNIT = '¥';
const KRW_UNIT = '₩';
const PERCENT_UNIT = '%';
const PERCENT_STEP = '0.1';
const EXCHANGE_RATE_STEP = '0.01';
const YES = 'yes';
const NO = 'no';
const EMPTY_VALUE = '-';
const DISCLAIMER =
  '모든 금액은 예상치예요. 실제 세액은 통관 시점 환율과 품목 분류에 따라 달라질 수 있어요.';

const SECTION_CLASS_NAME =
  'border-line bg-surface flex flex-col gap-3.5 rounded-[14px] border p-[18px] lg:gap-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0';
const SECTION_TITLE_CLASS_NAME = 'text-base font-bold lg:text-lg';
const SUBMIT_BUTTON_CLASS_NAME =
  'bg-brand text-on-brand rounded-[10px] text-[15px] font-bold disabled:opacity-50';

export function CalculatorDutyEstimate() {
  const { mutate, data, error, isPending, isError } = useCalculatorDutyEstimate();
  const [hasSameDayOrder, setHasSameDayOrder] = useState(false);
  const [hasManualExchangeRate, setHasManualExchangeRate] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate(readForm(new FormData(event.currentTarget)));
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
        <form
          id={FORM_ID}
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-5 lg:rounded-2xl lg:border lg:border-line lg:bg-surface lg:p-6"
        >
          <section className={SECTION_CLASS_NAME}>
            <h2 className={SECTION_TITLE_CLASS_NAME}>주문 정보</h2>
            <SegmentField
              legend="출발 국가"
              name="departureCountry"
              options={[
                { value: 'JP', label: '일본', isDefault: true },
                { value: 'CN', label: '중국 (준비 중)', isDisabled: true },
              ]}
            />
            <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-3">
              <NumberField label="물품 가격" name="itemPriceJpy" prefix={JPY_UNIT} />
              <NumberField
                label="현지 배송비"
                name="localShippingFeeJpy"
                prefix={JPY_UNIT}
                hint="일본 내 배송비도 물품가격에 포함돼요"
              />
            </div>
            <NumberField
              label="관세율"
              name="dutyRatePercent"
              suffix={PERCENT_UNIT}
              step={PERCENT_STEP}
              hint="품목에 맞는 관세율을 확인해서 넣어 주세요"
            />
            <SegmentField
              legend="같은 날 같은 판매자에게 산 다른 주문이 있나요?"
              name="hasSameDayOrder"
              options={[
                { value: NO, label: '없어요', isDefault: true },
                { value: YES, label: '있어요' },
              ]}
              onChange={(value) => setHasSameDayOrder(value === YES)}
            />
            {hasSameDayOrder && (
              <NumberField
                label="다른 주문의 물품가격 합계"
                name="sameDayOtherItemPriceJpy"
                prefix={JPY_UNIT}
              />
            )}
            <SegmentField
              legend="어떤 환율로 계산할까요?"
              name="hasManualExchangeRate"
              options={[
                { value: NO, label: '관세청 과세환율', isDefault: true },
                { value: YES, label: '직접 입력' },
              ]}
              onChange={(value) => setHasManualExchangeRate(value === YES)}
            />
            {hasManualExchangeRate && (
              <div className="grid grid-cols-2 gap-2 lg:gap-3">
                <NumberField
                  label="1엔당 환율"
                  name="jpyToKrwRate"
                  prefix={KRW_UNIT}
                  step={EXCHANGE_RATE_STEP}
                />
                <NumberField
                  label="1달러당 환율"
                  name="usdToKrwRate"
                  prefix={KRW_UNIT}
                  step={EXCHANGE_RATE_STEP}
                />
              </div>
            )}
          </section>
          <section className={SECTION_CLASS_NAME}>
            <h2 className={`${SECTION_TITLE_CLASS_NAME} lg:hidden`}>판매 정보</h2>
            <div className="grid grid-cols-2 gap-2 lg:gap-3">
              <NumberField label="판매가" name="sellingPriceKrw" prefix={KRW_UNIT} />
              <NumberField
                label="국제배송비"
                name="internationalShippingFeeKrw"
                prefix={KRW_UNIT}
              />
            </div>
            <NumberField
              label="판매 수수료율"
              name="salesFeeRatePercent"
              suffix={PERCENT_UNIT}
              step={PERCENT_STEP}
            />
            <SegmentField
              legend="관부가세는 누가 내나요?"
              name="isTaxPaidBySeller"
              options={[
                { value: NO, label: '고객이 내요', isDefault: true },
                { value: YES, label: '제가 내요' },
              ]}
            />
          </section>
          <button
            type="submit"
            disabled={isPending}
            className={`${SUBMIT_BUTTON_CLASS_NAME} hidden px-5 py-3 lg:block`}
          >
            계산하기
          </button>
        </form>
        <div className="flex flex-col gap-4 lg:w-[432px] lg:shrink-0 lg:rounded-2xl lg:border lg:border-line lg:bg-surface lg:p-6">
          {isPending && <DutyEstimateSkeleton />}
          {!isPending && isError && <DutyEstimateError error={error} />}
          {!isPending && !isError && data && <DutyEstimateResult estimate={data} />}
          {!isPending && !isError && !data && (
            <section className={SECTION_CLASS_NAME}>
              <h2 className={SECTION_TITLE_CLASS_NAME}>계산 결과</h2>
              <p className="text-sm text-content-secondary">
                주문 정보를 넣고 계산하기를 누르면 예상 관부가세와 예상 마진을 보여 드려요.
              </p>
            </section>
          )}
        </div>
      </div>
      <div className="sticky bottom-0 -mx-5 mt-auto -mb-8 flex items-center gap-3 border-t border-line bg-surface px-5 pt-3 pb-7 lg:hidden">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-xs text-content-tertiary">예상 마진</span>
          <span className="text-lg font-bold text-brand">
            {data && !isPending ? formatKRW(data.estimatedMarginKRW) : EMPTY_VALUE}
          </span>
        </div>
        <button
          type="submit"
          form={FORM_ID}
          disabled={isPending}
          className={`${SUBMIT_BUTTON_CLASS_NAME} px-4 py-3`}
        >
          계산하기
        </button>
      </div>
    </>
  );
}

type NumberFieldProps = {
  label: string;
  name: string;
  prefix?: string;
  suffix?: string;
  step?: string;
  hint?: string;
};

function NumberField({ label, name, prefix, suffix, step, hint }: NumberFieldProps) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-medium text-content-secondary">
      {label}
      <span className="flex items-center gap-1 rounded-[10px] border border-line bg-surface px-3.5 py-3 text-[15px] text-content-primary focus-within:border-brand lg:py-[13px]">
        {prefix && <span>{prefix}</span>}
        <input
          type="number"
          name={name}
          min={0}
          step={step}
          inputMode="decimal"
          required
          className="w-full min-w-0 [appearance:textfield] bg-transparent focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        {suffix && <span>{suffix}</span>}
      </span>
      {hint && <span className="text-xs font-normal text-content-tertiary">{hint}</span>}
    </label>
  );
}

type SegmentOption = {
  value: string;
  label: string;
  isDefault?: boolean;
  isDisabled?: boolean;
};

type SegmentFieldProps = {
  legend: string;
  name: string;
  options: SegmentOption[];
  onChange?: (value: string) => void;
};

function SegmentField({ legend, name, options, onChange }: SegmentFieldProps) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-1.5">
      <legend className="mb-1.5 text-[13px] font-medium text-content-secondary">{legend}</legend>
      <div className="flex gap-2 lg:gap-1 lg:rounded-xl lg:bg-subtle lg:p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface px-3 py-[11px] text-sm font-medium text-content-tertiary has-checked:border-brand has-checked:bg-brand-weak has-checked:font-bold has-checked:text-brand has-focus-visible:outline-2 has-focus-visible:outline-brand has-disabled:cursor-not-allowed lg:rounded-[9px] lg:border-transparent lg:bg-transparent lg:py-[9px] lg:has-checked:border-transparent lg:has-checked:bg-surface lg:has-checked:text-content-primary lg:has-checked:shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.isDefault}
              disabled={option.isDisabled}
              onChange={() => onChange?.(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type DutyEstimateResultProps = {
  estimate: DutyEstimateModel;
};

function DutyEstimateResult({ estimate }: DutyEstimateResultProps) {
  const status = toStatus(estimate);
  const taxText = `예상 관부가세 ${formatKRW(estimate.estimatedTaxKRW)}`;
  const limitText = formatUSD(estimate.listClearanceLimitUSD);

  return (
    <>
      <section className={`${SECTION_CLASS_NAME} gap-3 lg:gap-4`}>
        <div className="flex items-center justify-between gap-2">
          <h2 className={SECTION_TITLE_CLASS_NAME}>계산 결과</h2>
          <Badge toneClassName={status.toneClassName} className="font-medium lg:hidden">
            {status.shortLabel}
          </Badge>
        </div>
        <p className="text-2xl leading-[1.3] font-bold lg:hidden">{taxText}</p>
        <div className={`${status.toneClassName} hidden items-center gap-3 rounded-xl p-4 lg:flex`}>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="font-bold">{status.label}</p>
            <p className="text-sm font-medium text-content-primary">{taxText}</p>
          </div>
          <Badge toneClassName={status.toneClassName} className="font-bold">
            {limitText} {estimate.isListClearance ? '이하' : '초과'}
          </Badge>
        </div>
        {status.description && (
          <p className="text-[13px] text-content-secondary">{status.description}</p>
        )}
        <div className="flex flex-col-reverse gap-3 lg:flex-col lg:gap-2">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-content-tertiary lg:font-medium lg:text-content-secondary">
              면세 한도 사용
            </span>
            <span className="font-medium text-content-secondary lg:font-bold lg:text-content-primary">
              {formatUSD(estimate.itemPriceUSD)} / {limitText}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-subtle lg:h-2 lg:rounded">
            <div
              className={`${status.barClassName} h-full rounded-full lg:rounded`}
              style={{ width: `${estimate.limitUsagePercent}%` }}
            />
          </div>
        </div>
        <hr className="hidden border-line lg:block" />
        <dl className="flex flex-col gap-2 rounded-[10px] bg-subtle p-3.5 text-[13px] lg:gap-4 lg:bg-transparent lg:p-0 lg:text-sm">
          <KeyValueRow
            label="적용 환율"
            value={`100엔 = ${formatKRW(estimate.krwPerHundredJPY)}`}
          />
          <KeyValueRow label="원화 환산" value={formatKRW(estimate.purchaseCostKRW)} />
          <KeyValueRow label="미화 환산" value={formatUSD(estimate.itemPriceUSD)} />
          <KeyValueRow label="예상 관세" value={formatKRW(estimate.estimatedDutyKRW)} />
          <KeyValueRow label="예상 부가세" value={formatKRW(estimate.estimatedVatKRW)} />
        </dl>
      </section>
      <hr className="hidden border-line lg:block" />
      <section className={`${SECTION_CLASS_NAME} gap-2.5 lg:gap-4`}>
        <h2 className="text-base font-bold lg:text-[15px]">예상 마진</h2>
        <dl className="flex flex-col gap-2.5 text-sm lg:gap-4">
          <KeyValueRow label="판매가" value={formatKRW(estimate.sellingPriceKRW)} />
          <KeyValueRow label="국제배송비" value={formatKRW(estimate.internationalShippingFeeKRW)} />
          <KeyValueRow
            label={`판매 수수료 (${formatPercent(estimate.salesFeeRatePercent)})`}
            value={formatKRW(estimate.salesFeeKRW)}
          />
          {estimate.isTaxPaidBySeller && (
            <KeyValueRow label="예상 관부가세" value={formatKRW(estimate.estimatedTaxKRW)} />
          )}
          <div className="flex items-center justify-between border-t border-line pt-2.5 lg:border-t-0 lg:pt-0">
            <dt className="text-content-secondary">예상 마진</dt>
            <dd className="text-[17px] font-bold text-brand lg:text-base">
              {formatKRW(estimate.estimatedMarginKRW)} ·{' '}
              {formatPercent(estimate.estimatedMarginRatePercent)}
            </dd>
          </div>
        </dl>
      </section>
      <p className="text-xs leading-normal text-content-tertiary lg:leading-[1.4]">
        {DISCLAIMER}
        {estimate.isCustomsExchangeRate && estimate.exchangeRateFetchedAt
          ? ` ${formatDateTime(estimate.exchangeRateFetchedAt)} 관세청 과세환율 기준`
          : ' 직접 입력한 환율 기준'}
      </p>
    </>
  );
}

type KeyValueRowProps = {
  label: string;
  value: string;
};

function KeyValueRow({ label, value }: KeyValueRowProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-content-secondary">{label}</dt>
      <dd className="font-medium text-content-primary">{value}</dd>
    </div>
  );
}

type BadgeProps = {
  toneClassName: string;
  className: string;
  children: ReactNode;
};

function Badge({ toneClassName, className, children }: BadgeProps) {
  return (
    <span
      className={`${toneClassName} ${className} shrink-0 rounded-full px-2 py-[3px] text-xs lg:px-2.5`}
    >
      {children}
    </span>
  );
}

type DutyEstimateErrorProps = {
  error: unknown;
};

function DutyEstimateError({ error }: DutyEstimateErrorProps) {
  const { message, isLoginRequired } = toDutyEstimateErrorModel(error);

  return (
    <section className={SECTION_CLASS_NAME}>
      <h2 className={SECTION_TITLE_CLASS_NAME}>계산 결과</h2>
      <ErrorMessage message={message} />
      {isLoginRequired && (
        <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
          로그인하러 가기
        </Link>
      )}
    </section>
  );
}

function DutyEstimateSkeleton() {
  return (
    <section aria-busy className={SECTION_CLASS_NAME}>
      <h2 className={SECTION_TITLE_CLASS_NAME}>계산 결과</h2>
      <div className="h-16 animate-pulse rounded-xl bg-subtle" />
      <div className="h-2 animate-pulse rounded bg-subtle" />
      <div className="h-32 animate-pulse rounded-[10px] bg-subtle" />
    </section>
  );
}

function toStatus(estimate: DutyEstimateModel) {
  if (estimate.isListClearance && !estimate.isCombinedTaxationRisk) {
    return {
      label: '목록통관 대상이에요',
      shortLabel: '목록통관 대상',
      description: null,
      toneClassName: 'bg-success-weak text-success',
      barClassName: 'bg-success',
    };
  }

  if (estimate.isListClearance) {
    return {
      label: '합산과세될 수 있어요',
      shortLabel: '합산과세 주의',
      description: '같은 날 구매한 다른 주문과 합치면 목록통관 기준 금액을 넘을 수 있어요.',
      toneClassName: 'bg-warning-weak text-warning',
      barClassName: 'bg-warning',
    };
  }

  return {
    label: '목록통관 대상이 아니에요',
    shortLabel: '과세 대상',
    description: null,
    toneClassName: 'bg-warning-weak text-warning',
    barClassName: 'bg-warning',
  };
}

function readForm(formData: FormData): DutyEstimateFormModel {
  return {
    itemPriceJpy: readNumber(formData, 'itemPriceJpy'),
    localShippingFeeJpy: readNumber(formData, 'localShippingFeeJpy'),
    sameDayOtherItemPriceJpy: readNumber(formData, 'sameDayOtherItemPriceJpy'),
    internationalShippingFeeKrw: readNumber(formData, 'internationalShippingFeeKrw'),
    dutyRatePercent: readNumber(formData, 'dutyRatePercent'),
    sellingPriceKrw: readNumber(formData, 'sellingPriceKrw'),
    salesFeeRatePercent: readNumber(formData, 'salesFeeRatePercent'),
    isTaxPaidBySeller: formData.get('isTaxPaidBySeller') === YES,
    ...(formData.get('hasManualExchangeRate') === YES && {
      jpyToKrwRate: readNumber(formData, 'jpyToKrwRate'),
      usdToKrwRate: readNumber(formData, 'usdToKrwRate'),
    }),
  };
}

function readNumber(formData: FormData, fieldName: string) {
  const value = formData.get(fieldName);

  return typeof value === 'string' ? Number(value) : 0;
}
