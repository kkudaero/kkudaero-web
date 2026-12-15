import type { Metadata } from 'next';
import { Suspense } from 'react';

import { SellerAccount, SellerAccountSkeleton } from '@/features/seller/components/SellerAccount';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '계정 설정';

export const metadata: Metadata = {
  title: TITLE,
};

export default function AccountPage() {
  return (
    <>
      <PageHeader title={TITLE} description="로그인 정보와 사업자 정보를 관리해요" />
      <Suspense fallback={<SellerAccountSkeleton />}>
        <SellerAccount />
      </Suspense>
    </>
  );
}
