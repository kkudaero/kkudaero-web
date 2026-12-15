'use client';

import type { ReactNode } from 'react';

import { saveSellerBusiness } from '../api/sellerActions';
import { useSellerEditForm } from '../hooks/useSellerEditForm';
import {
  BUSINESS_NAME_MAX_LENGTH,
  BUSINESS_REGISTRATION_NUMBER_HINT,
  BUSINESS_REGISTRATION_NUMBER_PATTERN,
  ECOMMERCE_BUSINESS_CODE_MAX_LENGTH,
  MAIL_ORDER_SALES_NUMBER_MAX_LENGTH,
} from '../model/sellerModel';
import type { SellerBusinessModel } from '../model/sellerModel';
import { SellerEditField, SellerEditForm } from './SellerEditForm';

type SellerBusinessCardProps = {
  business: SellerBusinessModel;
};

const LABELS = {
  businessName: '상호',
  businessRegistrationNumber: '사업자등록번호',
  mailOrderSalesNumber: '통신판매업 신고번호',
  ecommerceBusinessCode: '전자상거래업자부호',
};

export function SellerBusinessCard({ business }: SellerBusinessCardProps) {
  const { fields } = business;
  const form = useSellerEditForm(saveSellerBusiness);

  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface px-[18px] py-4 lg:rounded-2xl lg:px-6 lg:py-5">
      <div className="flex min-h-9 items-center justify-between">
        <h2 className="text-base font-bold lg:text-lg">사업자 정보</h2>
        {!form.isEditing && (
          <button
            type="button"
            aria-label="사업자 정보 수정"
            onClick={form.startEditing}
            className="rounded-[10px] border border-line bg-surface px-3.5 py-2 text-[13px] font-bold"
          >
            수정
          </button>
        )}
      </div>
      {form.isEditing ? (
        <SellerEditForm
          action={form.formAction}
          isPending={form.isPending}
          errorMessage={form.errorMessage}
          onCancel={form.cancelEditing}
        >
          <SellerEditField
            label={LABELS.businessName}
            name="businessName"
            defaultValue={form.toInitialValue('businessName', fields.businessName)}
            maxLength={BUSINESS_NAME_MAX_LENGTH}
          />
          <SellerEditField
            label={LABELS.businessRegistrationNumber}
            name="businessRegistrationNumber"
            defaultValue={form.toInitialValue(
              'businessRegistrationNumber',
              fields.businessRegistrationNumber,
            )}
            pattern={BUSINESS_REGISTRATION_NUMBER_PATTERN}
            hint={BUSINESS_REGISTRATION_NUMBER_HINT}
          />
          <SellerEditField
            label={LABELS.mailOrderSalesNumber}
            name="mailOrderSalesNumber"
            defaultValue={form.toInitialValue('mailOrderSalesNumber', fields.mailOrderSalesNumber)}
            maxLength={MAIL_ORDER_SALES_NUMBER_MAX_LENGTH}
          />
          <SellerEditField
            label={LABELS.ecommerceBusinessCode}
            name="ecommerceBusinessCode"
            defaultValue={form.toInitialValue(
              'ecommerceBusinessCode',
              fields.ecommerceBusinessCode,
            )}
            maxLength={ECOMMERCE_BUSINESS_CODE_MAX_LENGTH}
            hint="아직 발급받지 않았으면 비워 두세요"
          />
        </SellerEditForm>
      ) : (
        <dl className="flex flex-col divide-y divide-line text-sm">
          <BusinessRow label={LABELS.businessName}>
            <BusinessValue value={fields.businessName} />
          </BusinessRow>
          <BusinessRow label={LABELS.businessRegistrationNumber}>
            <BusinessValue value={business.maskedBusinessRegistrationNumber} />
          </BusinessRow>
          <BusinessRow label={LABELS.mailOrderSalesNumber}>
            <BusinessValue value={business.maskedMailOrderSalesNumber} />
          </BusinessRow>
          <BusinessRow label={LABELS.ecommerceBusinessCode}>
            {fields.ecommerceBusinessCode || (
              <span className="flex items-center gap-1.5">
                미발급
                <span className="rounded-full bg-danger-weak px-2 py-[3px] text-xs text-danger">
                  발급 필요
                </span>
              </span>
            )}
          </BusinessRow>
        </dl>
      )}
    </section>
  );
}

type BusinessRowProps = {
  label: string;
  children: ReactNode;
};

function BusinessRow({ label, children }: BusinessRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 lg:py-[18px]">
      <dt className="shrink-0 text-content-secondary">{label}</dt>
      <dd className="min-w-0 text-right font-medium wrap-break-word">{children}</dd>
    </div>
  );
}

type BusinessValueProps = {
  value: string;
};

function BusinessValue({ value }: BusinessValueProps) {
  return value || <span className="text-content-tertiary">미입력</span>;
}
