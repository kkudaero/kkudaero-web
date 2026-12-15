'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import type { FormEvent } from 'react';

import { ACCOUNT_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { changeSellerPassword } from '../api/sellerActions';
import {
  CURRENT_PASSWORD_FIELD_NAME,
  INITIAL_SELLER_PASSWORD_FORM_STATE,
  NEW_PASSWORD_FIELD_NAME,
  PASSWORD_HINT,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_PATTERN,
} from '../model/sellerModel';

const NEW_PASSWORD_CONFIRM_FIELD_NAME = 'newPasswordConfirm';
const NEW_PASSWORD_MISMATCH_MESSAGE = '새 비밀번호와 똑같이 입력해 주세요.';
const LABEL_CLASS_NAME = 'flex flex-col gap-1.5 text-[13px] text-content-secondary';
const INPUT_CLASS_NAME =
  'rounded-[10px] border border-line px-3.5 py-[13px] text-[15px] text-content-primary focus:border-brand focus:outline-none';
const BUTTON_CLASS_NAME =
  'flex items-center justify-center rounded-[10px] px-4 py-[13px] text-[15px] font-bold';

export function SellerPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    changeSellerPassword,
    INITIAL_SELLER_PASSWORD_FORM_STATE,
  );

  return (
    <form
      action={formAction}
      onInput={checkNewPasswordConfirm}
      className="flex w-full flex-col gap-3.5 rounded-[14px] border border-line bg-surface p-[18px] lg:w-[480px] lg:rounded-2xl lg:p-6"
    >
      <label className={LABEL_CLASS_NAME}>
        현재 비밀번호
        <input
          type="password"
          name={CURRENT_PASSWORD_FIELD_NAME}
          autoComplete="current-password"
          required
          className={INPUT_CLASS_NAME}
        />
      </label>
      <label className={LABEL_CLASS_NAME}>
        새 비밀번호
        <input
          type="password"
          name={NEW_PASSWORD_FIELD_NAME}
          autoComplete="new-password"
          required
          minLength={PASSWORD_MIN_LENGTH}
          maxLength={PASSWORD_MAX_LENGTH}
          pattern={PASSWORD_PATTERN}
          title={PASSWORD_HINT}
          className={INPUT_CLASS_NAME}
        />
        <span className="text-content-tertiary">{PASSWORD_HINT}</span>
      </label>
      <label className={LABEL_CLASS_NAME}>
        새 비밀번호 확인
        <input
          type="password"
          name={NEW_PASSWORD_CONFIRM_FIELD_NAME}
          autoComplete="new-password"
          required
          className={INPUT_CLASS_NAME}
        />
      </label>
      <p className="rounded-[10px] bg-subtle px-3 py-2.5 text-xs leading-normal text-content-tertiary">
        비밀번호를 바꾸면 다른 기기에서는 다시 로그인해야 해요.
      </p>
      {state.errorMessage && <ErrorMessage message={state.errorMessage} />}
      {state.isChanged && (
        <p
          role="status"
          className="rounded-[10px] bg-success-weak px-3.5 py-3 text-sm text-success"
        >
          비밀번호를 바꿨어요.
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className={`bg-brand text-on-brand disabled:opacity-50 ${BUTTON_CLASS_NAME}`}
      >
        {isPending ? '바꾸는 중…' : '비밀번호 바꾸기'}
      </button>
      <Link href={ACCOUNT_PATH} className={`border border-line bg-surface ${BUTTON_CLASS_NAME}`}>
        취소
      </Link>
    </form>
  );
}

function checkNewPasswordConfirm(event: FormEvent<HTMLFormElement>) {
  const { elements } = event.currentTarget;
  const newPassword = elements.namedItem(NEW_PASSWORD_FIELD_NAME);
  const newPasswordConfirm = elements.namedItem(NEW_PASSWORD_CONFIRM_FIELD_NAME);

  if (
    !(newPassword instanceof HTMLInputElement) ||
    !(newPasswordConfirm instanceof HTMLInputElement)
  ) {
    return;
  }

  newPasswordConfirm.setCustomValidity(
    newPassword.value === newPasswordConfirm.value ? '' : NEW_PASSWORD_MISMATCH_MESSAGE,
  );
}
