import Link from 'next/link';

import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import { getAccessToken } from '@/shared/api/session';
import { LOGIN_PATH, PASSWORD_CHANGE_PATH, WITHDRAWAL_PATH } from '@/shared/lib/routes';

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
      <span className="max-w-full truncate text-content-secondary">{result.seller.email}</span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <button type="submit" className="font-bold text-content-primary">
          로그아웃
        </button>
        <Link href={PASSWORD_CHANGE_PATH} className="text-content-secondary">
          비밀번호 변경
        </Link>
        <Link href={WITHDRAWAL_PATH} className="text-content-tertiary">
          회원 탈퇴
        </Link>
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
