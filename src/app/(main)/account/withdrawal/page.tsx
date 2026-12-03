import type { Metadata } from 'next';
import { Suspense } from 'react';

import {
  SellerWithdrawal,
  SellerWithdrawalSkeleton,
} from '@/features/seller/components/SellerWithdrawal';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '회원 탈퇴';

export const metadata: Metadata = {
  title: TITLE,
};

export default function WithdrawalPage() {
  return (
    <>
      <PageHeader title={TITLE} description="탈퇴하기 전에 아래 내용을 꼭 확인해 주세요" />
      <Suspense fallback={<SellerWithdrawalSkeleton />}>
        <SellerWithdrawal />
      </Suspense>
    </>
  );
}
