import type { Metadata } from 'next';

import { OrdersList } from '@/features/orders/components/OrdersList';
import { FEATURES } from '@/shared/lib/features';
import { PageHeader } from '@/shared/ui/PageHeader';

const FEATURE = FEATURES.orders;

export const metadata: Metadata = {
  title: FEATURE.title,
};

export default function OrdersPage() {
  return (
    <OrdersList header={<PageHeader title={FEATURE.title} description={FEATURE.description} />} />
  );
}
