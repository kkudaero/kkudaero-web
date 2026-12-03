import type { Metadata } from 'next';

import { SellerPasswordForm } from '@/features/seller/components/SellerPasswordForm';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '비밀번호 변경';

export const metadata: Metadata = {
  title: TITLE,
};

export default function PasswordChangePage() {
  return (
    <>
      <PageHeader title={TITLE} description="현재 비밀번호를 확인한 뒤 새 비밀번호로 바꿔요" />
      <SellerPasswordForm />
    </>
  );
}
