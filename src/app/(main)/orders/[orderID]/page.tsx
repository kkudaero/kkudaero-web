import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { OrdersDetail } from '@/features/orders/components/OrdersDetail';

export const metadata: Metadata = {
  title: '주문 상세',
};

export default function OrderPage({ params }: PageProps<'/orders/[orderID]'>) {
  return (
    <Suspense>
      <OrderContent params={params} />
    </Suspense>
  );
}

async function OrderContent({ params }: Pick<PageProps<'/orders/[orderID]'>, 'params'>) {
  const orderID = Number((await params).orderID);

  if (!Number.isSafeInteger(orderID)) {
    notFound();
  }

  return <OrdersDetail orderID={orderID} />;
}
