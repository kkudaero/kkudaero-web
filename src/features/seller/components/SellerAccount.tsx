import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import { FEATURES } from '@/shared/lib/features';
import {
  LOGIN_PATH,
  NOTIFICATION_SETTINGS_PATH,
  PASSWORD_CHANGE_PATH,
  WITHDRAWAL_PATH,
} from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { logoutSeller } from '../api/sellerActions';
import { fetchSellerMe } from '../api/sellerApi';
import { toSellerAccountModel } from '../model/sellerModel';
import type { SellerAccountModel } from '../model/sellerModel';
import { SellerBusinessCard } from './SellerBusinessCard';
import { SellerProfileCard } from './SellerProfileCard';

type SellerAccountResult =
  | { status: 'loaded'; account: SellerAccountModel }
  | { status: 'loggedOut' }
  | { status: 'failed' };

const ALERT_ICON_SIZE = 18;
const LAYOUT_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6';
const INFO_COLUMN_CLASS_NAME = 'flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-5';
const MENU_COLUMN_CLASS_NAME = 'flex w-full shrink-0 flex-col gap-4 lg:w-[360px]';

export async function SellerAccount() {
  const result = await loadSellerAccount();

  if (result.status === 'loggedOut') {
    redirect(LOGIN_PATH);
  }

  return (
    <div className={LAYOUT_CLASS_NAME}>
      <div className={INFO_COLUMN_CLASS_NAME}>
        {result.status === 'failed' ? (
          <ErrorMessage message="계정 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요." />
        ) : (
          <>
            <SellerProfileCard profile={result.account.profile} />
            <SellerBusinessCard business={result.account.business} />
            {!result.account.business.fields.ecommerceBusinessCode && <EcommerceCodeNotice />}
          </>
        )}
      </div>
      <div className={MENU_COLUMN_CLASS_NAME}>
        <AccountMenuLink href={NOTIFICATION_SETTINGS_PATH} label="알림 설정" />
        {result.status === 'loaded' && result.account.hasPassword && (
          <AccountMenuLink href={PASSWORD_CHANGE_PATH} label="비밀번호 변경" />
        )}
        <form action={logoutSeller}>
          <button
            type="submit"
            className="w-full rounded-[10px] border border-line bg-surface px-4 py-3 text-[15px] font-bold lg:text-sm"
          >
            로그아웃
          </button>
        </form>
        <Link
          href={WITHDRAWAL_PATH}
          className="self-center text-[13px] font-medium text-content-tertiary"
        >
          회원 탈퇴
        </Link>
      </div>
    </div>
  );
}

export function SellerAccountSkeleton() {
  return (
    <div aria-hidden className={LAYOUT_CLASS_NAME}>
      <div className={INFO_COLUMN_CLASS_NAME}>
        <div className="h-[150px] animate-pulse rounded-2xl bg-subtle" />
        <div className="h-[300px] animate-pulse rounded-2xl bg-subtle" />
      </div>
      <div className={MENU_COLUMN_CLASS_NAME}>
        <div className="h-[120px] animate-pulse rounded-2xl bg-subtle" />
      </div>
    </div>
  );
}

type AccountMenuLinkProps = {
  href: string;
  label: string;
};

function AccountMenuLink({ href, label }: AccountMenuLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-[14px] border border-line bg-surface px-[18px] py-4 text-[15px] lg:rounded-2xl lg:px-5 lg:text-sm"
    >
      {label}
      <span aria-hidden className="text-base text-content-tertiary">
        ›
      </span>
    </Link>
  );
}

function EcommerceCodeNotice() {
  return (
    <div className="flex items-center gap-2.5 rounded-[14px] bg-danger-weak px-[18px] py-3.5 text-sm">
      <Image
        src="/icons/alert-danger.svg"
        alt=""
        width={ALERT_ICON_SIZE}
        height={ALERT_ICON_SIZE}
        className="shrink-0"
      />
      <p className="min-w-0 flex-1">
        전자상거래업자부호가 아직 없어요.{' '}
        <Link href={FEATURES.checklist.path} className="font-bold underline">
          {FEATURES.checklist.title}
        </Link>
        에서 발급 방법을 확인해 주세요.
      </p>
    </div>
  );
}

async function loadSellerAccount(): Promise<SellerAccountResult> {
  try {
    return { status: 'loaded', account: toSellerAccountModel(await fetchSellerMe()) };
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      return { status: 'loggedOut' };
    }

    return { status: 'failed' };
  }
}
