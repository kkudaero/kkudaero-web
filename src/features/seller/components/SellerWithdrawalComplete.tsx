import Image from 'next/image';
import Link from 'next/link';

import { SERVICE_NAME } from '@/shared/lib/features';
import { HOME_PATH, SIGNUP_PATH } from '@/shared/lib/routes';

const CHECK_ICON_SIZE = 32;
const BUTTON_CLASS_NAME =
  'items-center justify-center rounded-[10px] px-4 py-[13px] text-[15px] font-bold lg:px-7';

export function SellerWithdrawalComplete() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-surface px-6 py-10 lg:gap-5 lg:bg-canvas">
      <span className="flex size-16 items-center justify-center rounded-full bg-subtle lg:size-[72px]">
        <Image
          src="/icons/check.svg"
          alt=""
          width={CHECK_ICON_SIZE}
          height={CHECK_ICON_SIZE}
          className="size-7 lg:size-8"
        />
      </span>
      <div className="flex flex-col items-center gap-4 lg:gap-2.5">
        <h1 className="text-2xl leading-[1.3] font-bold lg:text-[28px]">탈퇴가 완료됐어요</h1>
        <p className="text-center text-[15px] leading-[1.6] text-content-secondary lg:text-base">
          <span className="block">그동안 {SERVICE_NAME}를 써 주셔서 고마워요.</span>
          <span className="block">주문과 고객 정보는 모두 삭제했어요.</span>
        </p>
      </div>
      <div className="flex w-full gap-2 pt-4 lg:w-auto lg:pt-3">
        <Link
          href={HOME_PATH}
          className={`flex flex-1 border border-line bg-surface lg:flex-none ${BUTTON_CLASS_NAME}`}
        >
          처음으로
        </Link>
        <Link
          href={SIGNUP_PATH}
          className={`hidden bg-brand text-on-brand lg:flex ${BUTTON_CLASS_NAME}`}
        >
          다시 가입하기
        </Link>
      </div>
    </main>
  );
}
