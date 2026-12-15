import Link from 'next/link';

import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import { getAccessToken } from '@/shared/api/session';
import { ACCOUNT_PATH, LOGIN_PATH } from '@/shared/lib/routes';

import { logoutSeller } from '../api/sellerActions';
import { fetchSellerMe } from '../api/sellerApi';
import { toSellerModel } from '../model/sellerModel';
import type { SellerModel } from '../model/sellerModel';

type SellerSessionResult =
  { status: 'loggedOut' } | { status: 'loggedIn'; seller: SellerModel } | { status: 'failed' };

export async function SellerHeaderMenu() {
  const result = await loadSellerSession();

  if (result.status === 'failed') {
    return (
      <p role="alert" className="text-[13px] text-danger">
        로그인 정보를 불러오지 못했어요.
      </p>
    );
  }

  if (result.status === 'loggedOut') {
    return (
      <Link href={LOGIN_PATH} className="text-sm font-bold text-brand">
        로그인
      </Link>
    );
  }

  return (
    <form action={logoutSeller} className="flex min-w-0 flex-col items-start gap-1 text-[13px]">
      <span className="max-w-full truncate text-content-secondary">
        {result.seller.accountLabel}
      </span>
      <div className="flex items-center gap-3">
        <Link href={ACCOUNT_PATH} className="font-bold text-content-primary">
          계정 설정
        </Link>
        <button type="submit" className="text-content-secondary">
          로그아웃
        </button>
      </div>
    </form>
  );
}

async function loadSellerSession(): Promise<SellerSessionResult> {
  if (!(await getAccessToken())) {
    return { status: 'loggedOut' };
  }

  try {
    return { status: 'loggedIn', seller: toSellerModel(await fetchSellerMe()) };
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      return { status: 'loggedOut' };
    }

    return { status: 'failed' };
  }
}
