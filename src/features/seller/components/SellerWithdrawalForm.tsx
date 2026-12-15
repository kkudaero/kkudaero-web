'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useActionState, useState } from 'react';

import { ACCOUNT_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { withdrawSeller } from '../api/sellerActions';
import { INITIAL_SELLER_WITHDRAWAL_FORM_STATE } from '../model/sellerModel';
import type { SellerWithdrawalFormStateModel } from '../model/sellerModel';

const CHECK_ICON_SIZE = 14;
const BUTTON_CLASS_NAME =
  'flex items-center justify-center rounded-[10px] px-4 py-[13px] text-[15px] font-bold';

export function SellerWithdrawalForm() {
  const [state, formAction, isPending] = useActionState(
    withdrawSeller,
    INITIAL_SELLER_WITHDRAWAL_FORM_STATE,
  );
  const [confirmedState, setConfirmedState] = useState<SellerWithdrawalFormStateModel | null>(null);
  const isConfirmed = confirmedState === state;

  return (
    <form action={formAction} className="flex flex-col gap-3.5">
      <label className="flex flex-col gap-1.5 text-[13px] text-content-secondary">
        현재 비밀번호
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="rounded-[10px] border border-line px-3.5 py-[13px] text-[15px] text-content-primary focus:border-brand focus:outline-none"
        />
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <input
          type="checkbox"
          checked={isConfirmed}
          onChange={(event) => setConfirmedState(event.target.checked ? state : null)}
          className="peer sr-only"
        />
        <span className="flex size-[22px] shrink-0 items-center justify-center rounded-md border-2 border-line peer-checked:border-danger peer-checked:bg-danger peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-danger">
          <Image
            src="/icons/check-on-brand.svg"
            alt=""
            width={CHECK_ICON_SIZE}
            height={CHECK_ICON_SIZE}
          />
        </span>
        <span className="min-w-0 flex-1">위 내용을 모두 확인했고, 탈퇴에 동의해요</span>
      </label>
      {state.errorMessage && <ErrorMessage message={state.errorMessage} />}
      <button
        type="submit"
        disabled={!isConfirmed || isPending}
        className={`bg-danger text-on-brand disabled:opacity-40 ${BUTTON_CLASS_NAME}`}
      >
        {isPending ? '탈퇴하는 중…' : '탈퇴하기'}
      </button>
      <Link href={ACCOUNT_PATH} className={`border border-line bg-surface ${BUTTON_CLASS_NAME}`}>
        취소
      </Link>
    </form>
  );
}
