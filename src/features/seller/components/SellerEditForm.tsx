import type { ReactNode } from 'react';

import { ErrorMessage } from '@/shared/ui/ErrorMessage';

type SellerEditFormProps = {
  action: (formData: FormData) => void;
  isPending: boolean;
  errorMessage: string | null;
  onCancel: () => void;
  children: ReactNode;
};

const BUTTON_CLASS_NAME =
  'flex-1 rounded-[10px] px-4 py-[11px] text-sm font-bold disabled:opacity-50';

export function SellerEditForm({
  action,
  isPending,
  errorMessage,
  onCancel,
  children,
}: SellerEditFormProps) {
  return (
    <form action={action} className="flex flex-col gap-3.5">
      {children}
      {errorMessage && <ErrorMessage message={errorMessage} />}
      <div className="flex gap-2">
        <button
          type="button"
          disabled={isPending}
          onClick={onCancel}
          className={`border border-line bg-surface ${BUTTON_CLASS_NAME}`}
        >
          취소
        </button>
        <button
          type="submit"
          disabled={isPending}
          className={`bg-brand text-on-brand ${BUTTON_CLASS_NAME}`}
        >
          {isPending ? '저장하는 중…' : '저장'}
        </button>
      </div>
    </form>
  );
}

type SellerEditFieldProps = {
  label: string;
  name: string;
  defaultValue: string;
  maxLength?: number;
  pattern?: string;
  hint?: string;
};

export function SellerEditField({
  label,
  name,
  defaultValue,
  maxLength,
  pattern,
  hint,
}: SellerEditFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] text-content-secondary">
      {label}
      <input
        name={name}
        defaultValue={defaultValue}
        maxLength={maxLength}
        pattern={pattern}
        title={hint}
        autoComplete="off"
        className="w-full rounded-[10px] border border-line px-3.5 py-[11px] text-[15px] text-content-primary focus:border-brand focus:outline-none"
      />
      {hint && <span className="text-content-tertiary">{hint}</span>}
    </label>
  );
}
