import Image from 'next/image';
import { redirect } from 'next/navigation';

import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import { getAccessToken } from '@/shared/api/session';
import { LOGIN_PATH } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { fetchSellerOrders } from '../api/sellerApi';
import { toSellerWithdrawalNoticeModel } from '../model/sellerModel';
import type { SellerWithdrawalNoticeModel } from '../model/sellerModel';
import { SellerWithdrawalForm } from './SellerWithdrawalForm';

type SellerWithdrawalNoticeResult =
  | { status: 'loaded'; notice: SellerWithdrawalNoticeModel }
  | { status: 'loggedOut' }
  | { status: 'failed' };

const ALERT_ICON_SIZE = 20;
const CARD_CLASS_NAME = 'border-line bg-surface rounded-[14px] border lg:rounded-2xl';
const LAYOUT_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6';
const NOTICE_COLUMN_CLASS_NAME = 'flex min-w-0 flex-1 flex-col gap-4 lg:gap-5';
const FORM_COLUMN_CLASS_NAME = 'w-full shrink-0 lg:w-[360px]';
const DELETED_ITEMS = [
  '주문과 통관 조회 기록',
  '고객 정보 (수취인 이름·연락처·개인통관고유부호)',
  '시작 체크리스트 진행 상황',
  '알림 내역',
];

export async function SellerWithdrawal() {
  const result = await loadSellerWithdrawalNotice();

  if (result.status === 'loggedOut') {
    redirect(LOGIN_PATH);
  }

  return (
    <div className={LAYOUT_CLASS_NAME}>
      <div className={NOTICE_COLUMN_CLASS_NAME}>
        {result.status === 'failed' ? (
          <ErrorMessage message="진행 중인 통관을 불러오지 못했어요. 탈퇴 전에 주문 목록에서 확인해 주세요." />
        ) : (
          <CustomsWarning notice={result.notice} />
        )}
        <section className={`flex flex-col gap-3 p-[18px] lg:p-6 ${CARD_CLASS_NAME}`}>
          <h2 className="text-base font-bold lg:text-lg">탈퇴하면 삭제되는 정보</h2>
          <ul className="flex flex-col gap-3">
            {DELETED_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm lg:text-[15px]">
                <span
                  aria-hidden
                  className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-subtle text-[13px] font-bold text-content-secondary"
                >
                  ×
                </span>
                <span className="min-w-0 flex-1 wrap-break-word">{item}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-[10px] bg-subtle px-3 py-2.5 text-xs leading-normal text-content-tertiary">
            모두 바로 삭제되고 되돌릴 수 없어요.
          </p>
        </section>
      </div>
      <div className={`p-[18px] lg:p-5 ${FORM_COLUMN_CLASS_NAME} ${CARD_CLASS_NAME}`}>
        <SellerWithdrawalForm />
      </div>
    </div>
  );
}

export function SellerWithdrawalSkeleton() {
  return (
    <div aria-hidden className={LAYOUT_CLASS_NAME}>
      <div className={NOTICE_COLUMN_CLASS_NAME}>
        <div className="h-[230px] animate-pulse rounded-2xl bg-subtle" />
      </div>
      <div className={`h-[260px] animate-pulse rounded-2xl bg-subtle ${FORM_COLUMN_CLASS_NAME}`} />
    </div>
  );
}

type CustomsWarningProps = {
  notice: SellerWithdrawalNoticeModel;
};

function CustomsWarning({ notice }: CustomsWarningProps) {
  const totalCount = notice.inCustomsCount + notice.customsHeldCount;

  if (totalCount === 0) {
    return null;
  }

  return (
    <section className="flex items-start gap-3 rounded-[14px] bg-danger-weak p-4 lg:rounded-2xl lg:p-5">
      <Image
        src="/icons/alert-danger.svg"
        alt=""
        width={ALERT_ICON_SIZE}
        height={ALERT_ICON_SIZE}
        className="shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="text-[15px] font-bold text-danger">
          진행 중인 통관이 {totalCount}건{notice.hasMoreOrders ? ' 이상' : ''} 있어요
        </h2>
        <p className="text-sm leading-[1.55]">
          통관 진행 {notice.inCustomsCount}건, 보류 {notice.customsHeldCount}건이에요. 탈퇴하면
          상태가 바뀌어도 알림을 받을 수 없어요.
        </p>
      </div>
    </section>
  );
}

async function loadSellerWithdrawalNotice(): Promise<SellerWithdrawalNoticeResult> {
  if (!(await getAccessToken())) {
    return { status: 'loggedOut' };
  }

  try {
    return { status: 'loaded', notice: toSellerWithdrawalNoticeModel(await fetchSellerOrders()) };
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      return { status: 'loggedOut' };
    }

    return { status: 'failed' };
  }
}
