'use client';

import { saveSellerProfile } from '../api/sellerActions';
import { useSellerEditForm } from '../hooks/useSellerEditForm';
import { SELLER_NAME_MAX_LENGTH } from '../model/sellerModel';
import type { SellerProfileModel } from '../model/sellerModel';
import { SellerEditField, SellerEditForm } from './SellerEditForm';

type SellerProfileCardProps = {
  profile: SellerProfileModel;
};

export function SellerProfileCard({ profile }: SellerProfileCardProps) {
  const form = useSellerEditForm(saveSellerProfile);

  return (
    <section
      aria-label="프로필"
      className="flex flex-col gap-3.5 rounded-[14px] border border-line bg-surface p-[18px] lg:rounded-2xl lg:p-6"
    >
      <div className="flex items-center gap-3.5 lg:gap-4">
        <span
          aria-hidden
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-weak text-lg font-bold text-brand lg:size-14 lg:text-[22px]"
        >
          {profile.initial}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-base font-bold wrap-break-word lg:text-lg">
            {profile.name ? `${profile.name} 님` : '이름을 입력해 주세요'}
          </p>
          <p className="truncate text-[13px] text-content-tertiary lg:text-sm">
            {profile.maskedEmail}
          </p>
        </div>
        {!form.isEditing && (
          <button
            type="button"
            aria-label="이름 수정"
            onClick={form.startEditing}
            className="shrink-0 rounded-[10px] border border-line bg-surface px-3.5 py-2 text-[13px] font-bold lg:px-4 lg:py-2.5 lg:text-sm"
          >
            수정
          </button>
        )}
      </div>
      {form.isEditing && (
        <SellerEditForm
          action={form.formAction}
          isPending={form.isPending}
          errorMessage={form.errorMessage}
          onCancel={form.cancelEditing}
        >
          <SellerEditField
            label="이름"
            name="name"
            defaultValue={form.toInitialValue('name', profile.name)}
            maxLength={SELLER_NAME_MAX_LENGTH}
          />
        </SellerEditForm>
      )}
      <div className="flex items-center justify-between rounded-[10px] bg-subtle px-3.5 py-3 text-sm">
        <span className="text-content-secondary">연결된 로그인</span>
        <span className="rounded-full bg-warning-weak px-2 py-[3px] text-xs font-medium text-warning">
          {profile.loginProviderLabel}
        </span>
      </div>
    </section>
  );
}
