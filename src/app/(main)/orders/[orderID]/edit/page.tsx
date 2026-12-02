import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { OrdersForm } from '@/features/orders/components/OrdersForm';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '주문 수정';

export const metadata: Metadata = {
  title: TITLE,
};

export default function OrderEditPage({ params }: PageProps<'/orders/[orderID]/edit'>) {
  return (
    <>
      <PageHeader title={TITLE} description="비운 선택 항목은 지워져요" />
      <Suspense>
        <OrderEditContent params={params} />
      </Suspense>
    </>
  );
}

async function OrderEditContent({ params }: Pick<PageProps<'/orders/[orderID]/edit'>, 'params'>) {
  const orderID = Number((await params).orderID);

  if (!Number.isSafeInteger(orderID)) {
    notFound();
  }

  return <OrdersForm orderID={orderID} />;
}
