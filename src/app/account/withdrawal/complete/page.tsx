import type { Metadata } from 'next';

import { SellerWithdrawalComplete } from '@/features/seller/components/SellerWithdrawalComplete';

export const metadata: Metadata = {
  title: '탈퇴 완료',
};

export default function WithdrawalCompletePage() {
  return <SellerWithdrawalComplete />;
}
