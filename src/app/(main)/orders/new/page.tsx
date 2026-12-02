import type { Metadata } from 'next';

import { OrdersForm } from '@/features/orders/components/OrdersForm';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '주문 등록';

export const metadata: Metadata = {
  title: TITLE,
};

export default function OrderNewPage() {
  return (
    <>
      <PageHeader title={TITLE} description="주문을 옮겨 적으면 통관까지 따라가며 확인해요" />
      <OrdersForm orderID={null} />
    </>
  );
}
